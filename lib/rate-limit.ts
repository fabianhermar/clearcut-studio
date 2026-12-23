import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Per-client limits for the AI routes. On Cloudflare they are enforced by the rate limiting
 * bindings in wrangler.jsonc, shared by every isolate of a location; the sliding window kept in
 * memory covers local runs and adds a first cheap check.
 */
const WINDOW_MS = 60_000;
const MAX_TRACKED_KEYS = 5_000;

const hits = new Map<string, number[]>();

function getClientIp(req: Request): string | null {
  // Set by Cloudflare itself; the other headers can arrive as sent by the client
  const cloudflareIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cloudflareIp) return cloudflareIp;
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
}

function tooManyRequests(retryAfterSec: number): Response {
  return Response.json(
    { ok: false, error: "Too many requests. Please wait a moment.", code: "RATE_LIMITED" },
    { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
  );
}

interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

/** Binding names follow the route scope: "ai-video" is RATE_LIMIT_VIDEO in wrangler.jsonc. */
function getBinding(scope: string): RateLimitBinding | undefined {
  try {
    const env = getCloudflareContext().env as unknown as Record<string, RateLimitBinding>;
    return env[`RATE_LIMIT_${scope.replace(/^ai-/, "").toUpperCase()}`];
  } catch {
    return undefined; // Not running on Cloudflare
  }
}

/** Returns a 429 response when the client exceeded `limit` requests per minute, otherwise null. */
export async function enforceRateLimit(
  req: Request,
  scope: string,
  limit: number,
  now = Date.now()
): Promise<Response | null> {
  const ip = getClientIp(req);
  if (!ip) return null;

  const key = `${scope}:${ip}`;
  const recent = (hits.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= limit) {
    hits.set(key, recent);
    const retryAfterSec = Math.max(1, Math.ceil((recent[0] + WINDOW_MS - now) / 1000));
    return tooManyRequests(retryAfterSec);
  }

  recent.push(now);
  // Re-insert so Map order tracks recency, then evict the least recently used keys
  hits.delete(key);
  hits.set(key, recent);
  while (hits.size > MAX_TRACKED_KEYS) {
    const oldest = hits.keys().next().value;
    if (oldest === undefined) break;
    hits.delete(oldest);
  }

  const outcome = await getBinding(scope)?.limit({ key: ip });
  return outcome && !outcome.success ? tooManyRequests(WINDOW_MS / 1000) : null;
}
