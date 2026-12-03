import * as Sentry from "@sentry/nextjs";
import { NextRequest } from "next/server";
import {
  generateAudioClip,
  type AudioRequestBody,
} from "@/lib/ai-studio/server/audio-adapters";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const startedAt = Date.now();
  const apiKey = (req.headers.get("x-api-key") || "").trim();
  if (!apiKey) {
    return Response.json({ error: "Missing x-api-key header." }, { status: 401 });
  }

  let body: AudioRequestBody;
  try {
    body = (await req.json()) as AudioRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const baseAttrs = {
    media_type: "audio",
    ai_provider: body.provider,
    ai_model: body.customModel || body.model,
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

    return Response.json(result.payload, { status: result.status });
  } catch (err) {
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
