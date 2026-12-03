import * as Sentry from "@sentry/nextjs";
import { NextRequest } from "next/server";
import {
  pollVideoJob,
  startVideoJob,
  type VideoRequestBody,
} from "@/lib/ai-studio/server/video-adapters";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  const startedAt = Date.now();
  const apiKey = (req.headers.get("x-api-key") || "").trim();
  if (!apiKey) {
    return Response.json({ error: "Missing x-api-key header." }, { status: 401 });
  }

  let body: VideoRequestBody;
  try {
    body = (await req.json()) as VideoRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const baseAttrs = {
    media_type: "video",
    video_action: body.action,
    ai_provider: body.provider,
    ai_model: body.customModel || body.model,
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

      return Response.json(result.payload, { status: result.status });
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

      return Response.json(result.payload, { status: result.status });
    }
    return Response.json({ error: "Invalid action." }, { status: 400 });
  } catch (err) {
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
