import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

const limit = vi.fn(async () => ({ success: false }));
vi.mock("@opennextjs/cloudflare", () => ({
  getCloudflareContext: () => ({ env: { RATE_LIMIT_VIDEO: { limit } } }),
}));

describe("enforceRateLimit on Cloudflare", () => {
  it("rejects when the binding of the scope says the client is over its limit", async () => {
    const { enforceRateLimit } = await import("@/lib/rate-limit");
    const request = new Request("https://ccut.app/api", { headers: { "cf-connecting-ip": "7.7.7.7" } });

    expect((await enforceRateLimit(request, "ai-video", 60))?.status).toBe(429);
    expect(limit).toHaveBeenCalledWith({ key: "7.7.7.7" });
    expect(await enforceRateLimit(request, "ai-audio", 60)).toBeNull();
  });
});

describe("rate limit configuration", () => {
  it("declares in wrangler.jsonc a binding with the same limit for every AI route", () => {
    const root = path.resolve(import.meta.dirname, "../..");
    const wrangler = readFileSync(path.join(root, "wrangler.jsonc"), "utf8");
    const routes = readdirSync(path.join(root, "app/api/ai"));
    expect(routes.length).toBeGreaterThan(0);

    for (const route of routes) {
      const source = readFileSync(path.join(root, "app/api/ai", route, "route.ts"), "utf8");
      const [, scope, limit] = source.match(/enforceRateLimit\(req, "ai-([a-z]+)", (\d+)\)/) ?? [];
      expect(scope, route).toBeDefined();
      expect(wrangler, route).toMatch(
        new RegExp(`"RATE_LIMIT_${scope.toUpperCase()}"[^\\n]*"limit": ${limit},`)
      );
    }
  });
});
