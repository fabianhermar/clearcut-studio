import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { AI_MODELS, getEditCapableModels } from "@/lib/ai-studio/providers";
import { assertProviderPollUrl, pollVideoJob } from "@/lib/ai-studio/server-providers";
import { resolveExecutedModelId } from "@/lib/billing/catalog";
import { enforceRateLimit } from "@/lib/rate-limit";

describe("provider poll URL allowlist", () => {
  it("accepts the status URLs each provider really returns", () => {
    const valid = [
      ["gemini", "https://generativelanguage.googleapis.com/v1beta/interactions/abc-123"],
      ["gemini", "https://generativelanguage.googleapis.com/v1beta/models/veo-3.1/operations/op1"],
      ["openai", "https://api.openai.com/v1/videos/video_123"],
      ["xai", "https://api.x.ai/v1/videos/req-1"],
      ["bfl", "https://api.bfl.ai/v1/get_result?id=1"],
      ["bfl", "https://api.us1.bfl.ai/v1/get_result?id=1"],
      ["fal", "https://queue.fal.run/fal-ai/kling-video/requests/1/status"],
      ["fal", "https://queue.fal.run/fal-ai/kling-video/requests/1"],
      ["custom", "https://my-own-gateway.example.com/videos/1"],
    ] as const;
    for (const [provider, url] of valid) {
      expect(() => assertProviderPollUrl(provider, url), url).not.toThrow();
    }
  });

  it("rejects foreign hosts, look-alikes, other paths and smuggled keys", () => {
    const invalid = [
      ["openai", "https://attacker.example.com/v1/videos/1"],
      ["openai", "https://api.openai.com.attacker.com/v1/videos/1"],
      ["openai", "https://api.openai.com@attacker.com/v1/videos/1"],
      ["openai", "https://api.openai.com:8443/v1/videos/1"],
      ["openai", "https://api.openai.com/v1/files/1"],
      ["bfl", "https://evil-bfl.ai/v1/get_result?id=1"],
      ["gemini", "https://generativelanguage.googleapis.com/v1beta/files/x:download?alt=media&key=k"],
      ["gemini", "https://generativelanguage.googleapis.com/v1beta/interactions/x?key=k"],
      ["stability", "https://attacker.example.com/1"],
      ["elevenlabs", "https://api.elevenlabs.io/v1/user"],
    ] as const;
    for (const [provider, url] of invalid) {
      expect(() => assertProviderPollUrl(provider, url), url).toThrow();
    }
  });

  describe("pollVideoJob", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("never sends the API key to a foreign poll URL", async () => {
      const fetchSpy = vi.fn();
      vi.stubGlobal("fetch", fetchSpy);
      const result = await pollVideoJob(
        {
          action: "poll",
          provider: "openai",
          model: "sora",
          pollUrl: "https://attacker.example.com/v1/videos/1",
        },
        "server-secret"
      );
      expect(result.status).toBe(400);
      expect(fetchSpy).not.toHaveBeenCalled();
    });
  });
});

describe("credit pricing inputs", () => {
  it("ignores customModel for every provider except custom", () => {
    const body = { model: "expensive-pro", customModel: "cheap-mini" };
    expect(resolveExecutedModelId({ ...body, provider: "openai" })).toBe("expensive-pro");
    expect(resolveExecutedModelId({ ...body, provider: "custom" })).toBe("cheap-mini");
    expect(resolveExecutedModelId({ provider: "custom", model: "base", customModel: " " })).toBe(
      "base"
    );
  });

  it("keeps edit models billable as images, the kind /api/ai/stream charges", () => {
    expect(AI_MODELS.length).toBeGreaterThan(0);
    for (const model of getEditCapableModels()) {
      expect(model.kinds, model.id).toContain("image");
    }
  });
});

describe("enforceRateLimit", () => {
  it("cannot be bypassed on Cloudflare by forging forwarding headers", async () => {
    const from = (forged: string) =>
      new Request("https://ccut.app/api", {
        headers: { "cf-connecting-ip": "3.3.3.3", "x-real-ip": forged, "x-forwarded-for": forged },
      });
    expect(await enforceRateLimit(from("4.4.4.4"), "cf", 1, 0)).toBeNull();
    expect((await enforceRateLimit(from("5.5.5.5"), "cf", 1, 1))?.status).toBe(429);
  });

  const request = (ip?: string) =>
    new Request("https://ccut.app/api", { headers: ip ? { "x-forwarded-for": ip } : {} });

  it("blocks only the client that exceeds the limit and recovers after a minute", async () => {
    const now = 1_000_000;
    expect(await enforceRateLimit(request("1.1.1.1"), "t", 2, now)).toBeNull();
    expect(await enforceRateLimit(request("1.1.1.1"), "t", 2, now + 1)).toBeNull();
    const blocked = await enforceRateLimit(request("1.1.1.1"), "t", 2, now + 2);
    expect(blocked?.status).toBe(429);
    expect(blocked?.headers.get("Retry-After")).toBe("60");
    expect(await enforceRateLimit(request("2.2.2.2"), "t", 2, now + 2)).toBeNull();
    expect(await enforceRateLimit(request("1.1.1.1"), "t", 2, now + 60_001)).toBeNull();
  });
});
