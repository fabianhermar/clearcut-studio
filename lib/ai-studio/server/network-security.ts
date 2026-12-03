/**
 * Shared server-side HTTP security & binary/data-URL utilities for BYOK AI routes.
 */

/**
 * Validates that an external URL is safe HTTPS and does not target internal/private networks (SSRF defense).
 */
export function assertSafeExternalUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("Invalid URL format");
  }

  if (parsed.protocol !== "https:") {
    throw new Error("Only HTTPS URLs are permitted");
  }

  const host = parsed.hostname.toLowerCase();
  const blockedHosts = new Set([
    "localhost",
    "127.0.0.1",
    "0.0.0.0",
    "::1",
    "[::1]",
    "metadata.google.internal",
    "169.254.169.254",
  ]);
  if (blockedHosts.has(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Blocked internal hostname");
  }

  // Block RFC1918 & link-local IPv4 ranges
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      throw new Error("Blocked private IP range");
    }
  }

  return parsed;
}

export async function fetchRemoteMediaAsDataUrl(
  remoteUrl: string,
  extraHeaders?: Record<string, string>,
  fallbackMime: string = "image/png"
): Promise<{ dataUrl: string; mimeType: string; sizeBytes: number }> {
  const safe = assertSafeExternalUrl(remoteUrl);
  const res = await fetch(safe.toString(), {
    headers: extraHeaders,
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) {
    throw new Error(`Media download failed (${res.status})`);
  }
  const mimeType =
    (res.headers.get("content-type") || fallbackMime).split(";")[0].trim() || fallbackMime;
  const arrayBuf = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  const base64 = buffer.toString("base64");
  return {
    dataUrl: `data:${mimeType};base64,${base64}`,
    mimeType,
    sizeBytes: buffer.byteLength,
  };
}

export function stripDataUrlPrefix(dataUrl: string): { mimeType: string; base64: string } {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (match) {
    return { mimeType: match[1], base64: match[2] };
  }
  return { mimeType: "image/png", base64: dataUrl };
}

export function dataUrlToBuffer(dataUrl: string): { buffer: Buffer; mimeType: string } {
  const { mimeType, base64 } = stripDataUrlPrefix(dataUrl);
  return { buffer: Buffer.from(base64, "base64"), mimeType };
}

/**
 * Extracts a concise human-readable error message from upstream AI provider HTTP errors.
 */
export async function parseUpstreamError(res: Response): Promise<string> {
  const text = await res.text().catch(() => "");
  try {
    const json = JSON.parse(text);
    const msg =
      json?.error?.message ||
      json?.message ||
      json?.detail ||
      (Array.isArray(json?.errors) ? json.errors.join(", ") : "");
    if (msg) return `${res.status}: ${msg}`;
  } catch {
    // Plain text
  }
  return `${res.status}: ${text.slice(0, 260) || res.statusText || "Upstream provider error"}`;
}
