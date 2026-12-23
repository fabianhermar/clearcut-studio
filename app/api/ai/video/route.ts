import * as Sentry from "@sentry/nextjs";
import { NextRequest } from "next/server";
import { resolveExecutedModelId } from "@/lib/billing/catalog";
import { enforceRateLimit } from "@/lib/rate-limit";
import {
  pollVideoJob,
  startVideoJob,
  type AdapterJsonResult,
  type VideoRequestBody,
} from "@/lib/ai-studio/server/video-adapters";
import { resolveAiExecutionAuth } from "@/lib/billing/managed-credits";

export const runtime = "nodejs";
export const maxDuration = 120;

/** Streams a finished video, or answers with the adapter's JSON. */
function respond(result: AdapterJsonResult, creditsRemaining?: number): Response {
  const succeeded = result.status < 400;
  if (result.media && succeeded) {
    const headers = new Headers(result.media.headers);
    headers.set("Cache-Control", "no-store");
    if (creditsRemaining !== undefined) {
      headers.set("X-Credits-Remaining", String(creditsRemaining));
    }
    return new Response(result.media.body, { headers });
  }
  return Response.json(
    creditsRemaining !== undefined && succeeded
      ? { ...result.payload, creditsRemaining }
      : result.payload,
    { status: result.status }
  );
}

export async function POST(req: NextRequest) {
  const limited = await enforceRateLimit(req, "ai-video", 60);
  if (limited) return limited;

  const startedAt = Date.now();
  let body: VideoRequestBody;
  try {
    body = (await req.json()) as VideoRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const auth = await resolveAiExecutionAuth({
    req,
    provider: body.provider,
    kind: "video",
    modelId: resolveExecutedModelId(body),
    quantity: 1,
    chargeCredits: body.action === "start",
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
    media_type: "video",
    video_action: body.action,
    ai_provider: body.provider,
    ai_model: resolveExecutedModelId(body),
    ...(body.resolution ? { resolution: body.resolution } : {}),
    ...(body.inputMode ? { input_mode: body.inputMode } : {}),
  };

  try {
    if (body.action === "start") {
      const result = await startVideoJob(body, apiKey);
      const durationMs = Date.now() - startedAt;

      if (result.status < 400) {
        Sentry.logger.info("AI video job started", {
          ...baseAttrs,
          http_status: result.status,
          duration_ms: durationMs,
        });
      } else {
        Sentry.logger.warn("AI video job start rejected", {
          ...baseAttrs,
          http_status: result.status,
          duration_ms: durationMs,
        });
      }

      if (result.status >= 400 && managedContext && managedContext.cost > 0) {
        await managedContext.refund(managedContext.cost, `http_${result.status}`);
      }

      return respond(result, managedContext?.remainingBalance);
    }
    if (body.action === "poll") {
      const result = await pollVideoJob(body, apiKey);
      const durationMs = Date.now() - startedAt;
      const jobStatus = typeof result.payload.status === "string" ? result.payload.status : undefined;

      // Only log terminal poll outcomes or errors to avoid high-volume polling noise
      if (result.status >= 400 || jobStatus === "failed") {
        Sentry.logger.warn("AI video job poll failed", {
          ...baseAttrs,
          ...(jobStatus ? { job_status: jobStatus } : {}),
          http_status: result.status,
          duration_ms: durationMs,
        });
      } else if (jobStatus === "completed" || jobStatus === "done" || Boolean(result.payload.done)) {
        Sentry.logger.info("AI video job completed", {
          ...baseAttrs,
          ...(jobStatus ? { job_status: jobStatus } : {}),
          http_status: result.status,
          duration_ms: durationMs,
        });
      }

      if (result.status >= 400 && managedContext && managedContext.cost > 0) {
        await managedContext.refund(managedContext.cost, `http_${result.status}`);
      }

      return respond(result, managedContext?.remainingBalance);
    }
    return Response.json({ error: "Invalid action." }, { status: 400 });
  } catch (err) {
    if (managedContext && managedContext.cost > 0) {
      await managedContext.refund(managedContext.cost, "exception");
    }
    Sentry.captureException(err);
    Sentry.logger.error("AI video request failed", {
      ...baseAttrs,
      error_type: err instanceof Error ? err.name : "UnknownError",
      duration_ms: Date.now() - startedAt,
    });
    return Response.json(
      { error: err instanceof Error ? err.message : "Video request error" },
      { status: 500 }
    );
  }
}
