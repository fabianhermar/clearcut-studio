import { securityHeaders } from "../security-headers.mjs";

/**
 * OpenNext does not apply next.config headers to every response (the redirects of the middleware
 * go out without them, unlike with `next start`), so the Worker adds whatever is missing.
 */
export function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const { key, value } of securityHeaders()) {
    if (!headers.has(key)) headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
