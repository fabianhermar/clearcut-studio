/**
 * Best-effort sliding-window rate limiter kept in the memory of each server instance.
 * It stops a single client from hammering one instance; a global limit needs the
 * hosting firewall (e.g. Cloudflare rate limiting rules) or a shared store.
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

/** Returns a 429 response when the client exceeded `limit` requests per minute, otherwise null. */
export function enforceRateLimit(
  req: Request,
  scope: string,
  limit: number,
  now = Date.now()
): Response | null {
  const ip = getClientIp(req);
  if (!ip) return null;

  const key = `${scope}:${ip}`;
  const recent = (hits.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= limit) {
    hits.set(key, recent);
    const retryAfterSec = Math.max(1, Math.ceil((recent[0] + WINDOW_MS - now) / 1000));
    return Response.json(
      { ok: false, error: "Too many requests. Please wait a moment.", code: "RATE_LIMITED" },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
    );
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
  return null;
}
