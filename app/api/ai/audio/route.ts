import * as Sentry from "@sentry/nextjs";
import { NextRequest } from "next/server";
import { resolveExecutedModelId } from "@/lib/billing/catalog";
import { enforceRateLimit } from "@/lib/rate-limit";
import {
  generateAudioClip,
  type AudioRequestBody,
} from "@/lib/ai-studio/server/audio-adapters";
import { resolveAiExecutionAuth } from "@/lib/billing/managed-credits";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const limited = await enforceRateLimit(req, "ai-audio", 20);
  if (limited) return limited;

  const startedAt = Date.now();
  let body: AudioRequestBody;
  try {
    body = (await req.json()) as AudioRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const auth = await resolveAiExecutionAuth({
    req,
    provider: body.provider,
    kind: "audio",
    modelId: resolveExecutedModelId(body),
    quantity: 1,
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

  const baseAttrs = {
    media_type: "audio",
    ai_provider: body.provider,
    ai_model: resolveExecutedModelId(body),
    ...(body.durationSec !== undefined ? { requested_duration_sec: body.durationSec } : {}),
  };

  try {
    const result = await generateAudioClip(body, apiKey);
    const durationMs = Date.now() - startedAt;

    if (result.status < 400) {
      Sentry.logger.info("AI audio generation completed", {
        ...baseAttrs,
        http_status: result.status,
        duration_ms: durationMs,
      });
    } else {
      Sentry.logger.warn("AI audio generation rejected", {
        ...baseAttrs,
        http_status: result.status,
        duration_ms: durationMs,
      });
    }

    if (result.status >= 400 && managedContext) {
      await managedContext.refund(managedContext.cost, `http_${result.status}`);
    }

    return Response.json(
      managedContext && result.status < 400
        ? {
            ...result.payload,
            creditsRemaining: managedContext.remainingBalance,
          }
        : result.payload,
      { status: result.status }
    );
  } catch (err) {
    if (managedContext) {
      await managedContext.refund(managedContext.cost, "exception");
    }
    Sentry.captureException(err);
    Sentry.logger.error("AI audio generation failed", {
      ...baseAttrs,
      error_type: err instanceof Error ? err.name : "UnknownError",
      duration_ms: Date.now() - startedAt,
    });
    return Response.json(
      { error: err instanceof Error ? err.message : "Audio generation failed" },
      { status: 500 }
    );
  }
}
