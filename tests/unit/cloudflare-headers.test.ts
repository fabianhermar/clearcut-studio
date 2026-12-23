import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { publicAssetCache, securityHeaders } from "@/security-headers.mjs";
import { withSecurityHeaders } from "@/lib/worker-security-headers";

const root = path.resolve(import.meta.dirname, "../..");

/** Parses the `_headers` format of Cloudflare: a path, then indented "Name: value" lines. */
function parseHeadersFile(source: string): Map<string, Record<string, string>> {
  const rules = new Map<string, Record<string, string>>();
  let current: Record<string, string> = {};
  for (const line of source.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith("#")) continue;
    if (!line.startsWith(" ")) {
      current = {};
      rules.set(line.trim(), current);
      continue;
    }
    const separator = line.indexOf(":");
    current[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
  }
  return rules;
}

const source = readFileSync(path.join(root, "public/_headers"), "utf8");
const rules = parseHeadersFile(source);

describe("public/_headers (static files served by Cloudflare)", () => {
  it("sends every security header of the pages", () => {
    const expected = Object.fromEntries(securityHeaders().map(({ key, value }) => [key, value]));
    expect(rules.get("/*")).toEqual(expected);
  });

  it("caches public folders like next.config.mjs does", () => {
    expect(rules.get("/logos/*")).toEqual({ "Cache-Control": publicAssetCache });
    expect(rules.get("/sw.js")).toEqual({ "Cache-Control": "public, max-age=0, must-revalidate" });
  });

  it("stays within Cloudflare's line length limit", () => {
    expect(Math.max(...source.split(/\r?\n/).map((line) => line.length))).toBeLessThan(2000);
  });
});

describe("withSecurityHeaders (Worker responses)", () => {
  it("protects redirects and keeps their cookies and existing headers", () => {
    const headers = new Headers({ Location: "/es", "X-Frame-Options": "SAMEORIGIN" });
    headers.append("Set-Cookie", "a=1");
    headers.append("Set-Cookie", "b=2");

    const response = withSecurityHeaders(new Response(null, { status: 307, headers }));

    expect(response.status).toBe(307);
    expect(response.headers.get("Location")).toBe("/es");
    expect(response.headers.getSetCookie()).toEqual(["a=1", "b=2"]);
    expect(response.headers.get("Strict-Transport-Security")).toContain("max-age=");
    expect(response.headers.get("X-Frame-Options")).toBe("SAMEORIGIN");
  });
});
