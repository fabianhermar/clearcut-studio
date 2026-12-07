import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { assertSafeExternalUrl } from "@/lib/ai-studio/server-providers";
import { POST as validatePost } from "@/app/api/ai/validate/route";
import { POST as streamPost } from "@/app/api/ai/stream/route";
import { POST as videoPost } from "@/app/api/ai/video/route";
import { POST as audioPost } from "@/app/api/ai/audio/route";

describe("API Security & SSRF Protection", () => {
  describe("assertSafeExternalUrl (SSRF guard)", () => {
    it("blocks loopback, private networks, cloud metadata, and non-HTTPS schemes", () => {
      const blockedUrls = [
        "http://api.openai.com/v1/models",
        "https://localhost/v1/models",
        "https://localhost:3000/api",
        "https://127.0.0.1/v1/models",
        "https://127.0.0.1:8080/admin",
        "https://[::1]/v1/models",
        "https://0.0.0.0/v1/models",
        "https://10.0.0.1/internal",
        "https://192.168.1.1/router",
        "https://172.16.0.1/private",
        "https://169.254.169.254/latest/meta-data/",
        "file:///etc/passwd",
        "ftp://example.com/file",
        "javascript:alert(1)",
        "not-a-valid-url",
      ];

      for (const probe of blockedUrls) {
        expect(() => assertSafeExternalUrl(probe), `Should have blocked SSRF probe: ${probe}`).toThrow();
      }
    });

    it("permits legitimate public HTTPS provider endpoints", () => {
      const allowedUrls = [
        "https://api.openai.com/v1/models",
        "https://generativelanguage.googleapis.com/v1beta/models",
        "https://api.x.ai/v1/models",
      ];

      for (const url of allowedUrls) {
        expect(() => assertSafeExternalUrl(url)).not.toThrow();
      }
    });
  });

  describe("API route input validation & auth rejection", () => {
    it("rejects /api/ai/validate with missing key, malformed JSON, unknown provider, or SSRF base URL", async () => {
      const noKeyReq = new NextRequest("https://ccut.app/api/ai/validate", {
        method: "POST",
        body: JSON.stringify({ provider: "gemini" }),
      });
      const noKeyRes = await validatePost(noKeyReq);
      expect(noKeyRes.status).toBe(400);

      const badJsonReq = new NextRequest("https://ccut.app/api/ai/validate", {
        method: "POST",
        headers: { "x-api-key": "test-dummy-key-123456" },
        body: "{bad-json",
      });
      const badJsonRes = await validatePost(badJsonReq);
      expect(badJsonRes.status).toBe(400);

      const unknownProviderReq = new NextRequest("https://ccut.app/api/ai/validate", {
        method: "POST",
        headers: { "x-api-key": "test-dummy-key-123456" },
        body: JSON.stringify({ provider: "evil-provider" }),
      });
      const unknownProviderRes = await validatePost(unknownProviderReq);
      expect(unknownProviderRes.status).toBe(400);

      const ssrfReq = new NextRequest("https://ccut.app/api/ai/validate", {
        method: "POST",
        headers: { "x-api-key": "test-dummy-key-123456" },
        body: JSON.stringify({
          provider: "custom",
          customBaseUrl: "http://169.254.169.254/latest/meta-data",
        }),
      });
      const ssrfRes = await validatePost(ssrfReq);
      expect(ssrfRes.status).toBeGreaterThanOrEqual(400);
      const ssrfJson = await ssrfRes.json();
      expect(ssrfJson.ok).toBe(false);
    });

    it("rejects /api/ai/stream without API key, with invalid JSON, or with empty prompt", async () => {
      const noKeyRes = await streamPost(
        new NextRequest("https://ccut.app/api/ai/stream", {
          method: "POST",
          body: JSON.stringify({ provider: "gemini", model: "gemini", prompt: "hi" }),
        })
      );
      expect(noKeyRes.status).toBe(401);

      const badJsonRes = await streamPost(
        new NextRequest("https://ccut.app/api/ai/stream", {
          method: "POST",
          headers: { "x-api-key": "test-key" },
          body: "not-json",
        })
      );
      expect(badJsonRes.status).toBe(400);

      const emptyPromptRes = await streamPost(
        new NextRequest("https://ccut.app/api/ai/stream", {
          method: "POST",
          headers: { "x-api-key": "test-key" },
          body: JSON.stringify({ provider: "gemini", model: "gemini", prompt: "   " }),
        })
      );
      expect(emptyPromptRes.status).toBe(400);
    });

    it("rejects /api/ai/video and /api/ai/audio without API key", async () => {
      const videoRes = await videoPost(
        new NextRequest("https://ccut.app/api/ai/video", {
          method: "POST",
          body: JSON.stringify({ provider: "gemini", prompt: "test" }),
        })
      );
      expect(videoRes.status).toBeGreaterThanOrEqual(400);

      const audioRes = await audioPost(
        new NextRequest("https://ccut.app/api/ai/audio", {
          method: "POST",
          body: JSON.stringify({ provider: "elevenlabs", text: "test" }),
        })
      );
      expect(audioRes.status).toBeGreaterThanOrEqual(400);
    });
  });
});
