import * as Sentry from "@sentry/nextjs";
import { NextRequest } from "next/server";
import { resolveExecutedModelId } from "@/lib/billing/catalog";
import { enforceRateLimit } from "@/lib/rate-limit";
import { generateSingleImage } from "@/lib/ai-studio/server-providers";
import { resolveAiExecutionAuth } from "@/lib/billing/managed-credits";
import type { AiProviderId, AspectRatioPreset, ResolutionTier } from "@/lib/ai-studio/types";

export const runtime = "nodejs";
export const maxDuration = 120;

interface StreamRequestBody {
  provider: AiProviderId;
  model: string;
  prompt: string;
  negativePrompt?: string;
  aspectRatio?: AspectRatioPreset;
  resolution?: ResolutionTier;
  count?: number;
  seed?: number;
  referenceImages?: string[];
  maskImage?: string;
  customBaseUrl?: string;
  customModel?: string;
}

export async function POST(req: NextRequest) {
  const limited = await enforceRateLimit(req, "ai-stream", 20);
  if (limited) return limited;

  let body: StreamRequestBody;
  try {
    body = (await req.json()) as StreamRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!body.prompt?.trim()) {
    return Response.json({ error: "Prompt is required." }, { status: 400 });
  }

  const count = Math.max(1, Math.min(8, Number(body.count || 1)));
  const resolution: ResolutionTier = body.resolution || "1K";
  const auth = await resolveAiExecutionAuth({
    req,
    provider: body.provider,
    kind: "image",
    modelId: resolveExecutedModelId(body),
    quantity: count,
    resolution,
  });

  if (!auth.ok) {
    return Response.json(
      {
        error: auth.error,
        code: auth.code,
        ...(auth.balance !== undefined ? { balance: auth.balance } : {}),
        ...(auth.required !== undefined ? { required: auth.required } : {}),
      },
      { status: auth.status }
    );
  }

  const apiKey = auth.context.apiKey;
  const managedContext = auth.context.mode === "credits" ? auth.context : null;
  const aspectRatio: AspectRatioPreset = body.aspectRatio || "1:1";
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const sendEvent = (event: string, payload: unknown) => {
        try {
          controller.enqueue(
            encoder.encode(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`)
          );
        } catch {
          // Stream closed by client
        }
      };

      const batchStartedAt = Date.now();
      sendEvent("batch_start", {
        count,
        provider: body.provider,
        model: body.model,
        startedAt: batchStartedAt,
      });

      // Concurrency cap of 4 so batches of 6 or 8 stream rapidly without hitting instant burst rate limits
      const concurrency = Math.min(4, count);
      let nextSlot = 0;
      let succeededCount = 0;
      let failedCount = 0;
      let totalBytes = 0;

      const runWorker = async () => {
        while (nextSlot < count) {
          if (req.signal.aborted) break;
          const slotIndex = nextSlot++;
          const slotStartedAt = Date.now();
          sendEvent("slot_start", { slotIndex, startedAt: slotStartedAt });

          try {
            const result = await generateSingleImage({
              provider: body.provider,
              apiKey,
              model: body.model,
              prompt: body.prompt,
              negativePrompt: body.negativePrompt,
              aspectRatio,
              resolution,
              seed: body.seed,
              referenceImages: body.referenceImages,
              maskImage: body.maskImage,
              customBaseUrl: body.customBaseUrl,
              customModel: body.customModel,
              slotIndex,
              signal: req.signal,
            });

            if (req.signal.aborted) break;
            succeededCount += 1;
            totalBytes += result.sizeBytes || 0;
            sendEvent("item", {
              slotIndex,
              dataUrl: result.dataUrl,
              mimeType: result.mimeType,
              width: result.width,
              height: result.height,
              sizeBytes: result.sizeBytes,
              latencyMs: Date.now() - slotStartedAt,
            });
          } catch (err) {
            if (req.signal.aborted) break;
            failedCount += 1;
            sendEvent("slot_error", {
              slotIndex,
              error: err instanceof Error ? err.message : "Image generation failed",
              latencyMs: Date.now() - slotStartedAt,
            });
          }
        }
      };

      await Promise.all(Array.from({ length: concurrency }, () => runWorker()));

      const batchAttrs = {
        media_type: "image",
        ai_provider: body.provider,
        ai_model: resolveExecutedModelId(body),
        aspect_ratio: aspectRatio,
        resolution,
        requested_count: count,
        succeeded_count: succeededCount,
        failed_count: failedCount,
        total_bytes: totalBytes,
        has_reference_images: Boolean(body.referenceImages?.length),
        duration_ms: Date.now() - batchStartedAt,
      };

      if (req.signal.aborted) {
        Sentry.logger.warn("AI image batch aborted", batchAttrs);
      } else if (failedCount > 0 && succeededCount === 0) {
        Sentry.logger.error("AI image batch failed", batchAttrs);
      } else if (failedCount > 0) {
        Sentry.logger.warn("AI image batch completed with partial failures", batchAttrs);
      } else {
        Sentry.logger.info("AI image batch completed", batchAttrs);
      }

      // Refund proportional credits for any failed or aborted slots
      if (managedContext) {
        const unfulfilled = Math.max(0, count - succeededCount);
        let finalBalance = managedContext.remainingBalance;
        let refunded = 0;

        if (unfulfilled > 0) {
          refunded = Math.round((managedContext.cost * unfulfilled) / count);
          const updated = await managedContext.refund(
            refunded,
            req.signal.aborted ? "client_aborted" : "partial_or_full_failure"
          );
          if (typeof updated === "number") {
            finalBalance = updated;
          }
        }

        sendEvent("credits_updated", {
          charged: managedContext.cost - refunded,
          refunded,
          remainingBalance: finalBalance,
        });
      }

      sendEvent("done", { completedAt: Date.now() });
      try {
        controller.close();
      } catch {
        // Already closed
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
