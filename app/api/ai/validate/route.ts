import * as Sentry from "@sentry/nextjs";
import { NextRequest } from "next/server";
import { enforceRateLimit } from "@/lib/rate-limit";
import { assertSafeExternalUrl } from "@/lib/ai-studio/server-providers";
import type { AiProviderId } from "@/lib/ai-studio/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const limited = await enforceRateLimit(req, "ai-validate", 30);
  if (limited) return limited;

  const startedAt = Date.now();
  const apiKey = (req.headers.get("x-api-key") || "").trim();
  if (!apiKey) {
    return Response.json({ ok: false, error: "API key is empty." }, { status: 400 });
  }

  let provider: AiProviderId = "gemini";
  let customBaseUrl = "";
  try {
    const body = (await req.json()) as { provider: AiProviderId; customBaseUrl?: string };
    provider = body.provider;
    customBaseUrl = (body.customBaseUrl || "").trim();
  } catch {
    return Response.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  try {
    let res: Response;

    switch (provider) {
      case "gemini":
        res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1", {
          headers: { "x-goog-api-key": apiKey },
          signal: AbortSignal.timeout(10_000),
        });
        break;
      case "openai":
        res = await fetch("https://api.openai.com/v1/models", {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal: AbortSignal.timeout(10_000),
        });
        break;
      case "xai":
        res = await fetch("https://api.x.ai/v1/models", {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal: AbortSignal.timeout(10_000),
        });
        break;
      case "stability":
        res = await fetch("https://api.stability.ai/v1/user/account", {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal: AbortSignal.timeout(10_000),
        });
        break;
      case "elevenlabs":
        res = await fetch("https://api.elevenlabs.io/v1/user", {
          headers: { "xi-api-key": apiKey },
          signal: AbortSignal.timeout(10_000),
        });
        break;
      case "bfl":
        // BFL has no free list endpoint; check key format & auth response
        if (apiKey.length < 12) {
          return Response.json({ ok: false, error: "Key looks too short for BFL." }, { status: 400 });
        }
        Sentry.logger.info("AI provider key validated", {
          ai_provider: provider,
          validation_result: "format_valid",
          duration_ms: Date.now() - startedAt,
        });
        return Response.json({ ok: true, note: "Key format valid (verified on first render)." });
      case "fal":
        if (apiKey.length < 10) {
          return Response.json({ ok: false, error: "Key looks too short for Fal.ai." }, { status: 400 });
        }
        Sentry.logger.info("AI provider key validated", {
          ai_provider: provider,
          validation_result: "format_valid",
          duration_ms: Date.now() - startedAt,
        });
        return Response.json({ ok: true, note: "Key format valid (verified on first render)." });
      case "custom": {
        if (!customBaseUrl) {
          return Response.json({ ok: false, error: "Custom Base URL is required." }, { status: 400 });
        }
        const clean = customBaseUrl.replace(/\/+$/, "");
        const checkUrl = clean.endsWith("/models") ? clean : `${clean}/models`;
        try {
          assertSafeExternalUrl(checkUrl);
        } catch (urlErr) {
          Sentry.logger.warn("Blocked unsafe custom provider URL", {
            ai_provider: provider,
            validation_result: "blocked_url",
            duration_ms: Date.now() - startedAt,
          });
          return Response.json(
            { ok: false, error: urlErr instanceof Error ? urlErr.message : "Invalid Custom Base URL." },
            { status: 400 }
          );
        }
        res = await fetch(checkUrl, {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal: AbortSignal.timeout(10_000),
        });
        break;
      }
      default:
        return Response.json({ ok: false, error: "Unknown provider." }, { status: 400 });
    }

    const durationMs = Date.now() - startedAt;
    if (res.ok) {
      Sentry.logger.info("AI provider key validated", {
        ai_provider: provider,
        validation_result: "valid",
        http_status: res.status,
        duration_ms: durationMs,
      });
      return Response.json({ ok: true });
    }

    Sentry.logger.warn("AI provider key validation rejected", {
      ai_provider: provider,
      validation_result: "rejected",
      http_status: res.status,
      duration_ms: durationMs,
    });
    return Response.json(
      { ok: false, error: `HTTP ${res.status} (${res.statusText})` },
      { status: 200 }
    );
  } catch (err) {
    Sentry.logger.error("AI provider key validation failed", {
      ai_provider: provider,
      validation_result: "network_error",
      error_type: err instanceof Error ? err.name : "UnknownError",
      duration_ms: Date.now() - startedAt,
    });
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "Network error" },
      { status: 200 }
    );
  }
}
