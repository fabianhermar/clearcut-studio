import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));

import { proxy } from "@/proxy";

describe("proxy locale detection", () => {
  it("redirects GET / to default locale when Accept-Language header is missing", () => {
    const request = new NextRequest("https://clearcut.studio/");
    const response = proxy(request);

    expect(response).toBeDefined();
    expect(response?.status).toBe(307);
    expect(response?.headers.get("location")).toBe("https://clearcut.studio/en");
  });

  it("redirects GET / to default locale when Accept-Language is empty or wildcard", () => {
    for (const headerValue of ["", "   ", "*", " * ", "*;q=0.8"]) {
      const request = new NextRequest("https://clearcut.studio/", {
        headers: { "accept-language": headerValue },
      });
      const response = proxy(request);

      expect(response).toBeDefined();
      expect(response?.status).toBe(307);
      expect(response?.headers.get("location")).toBe("https://clearcut.studio/en");
    }
  });

  it("falls back to default locale when Accept-Language only contains invalid tags", () => {
    const request = new NextRequest("https://clearcut.studio/", {
      headers: { "accept-language": "invalid_tag, 12345, ***, en_US!" },
    });
    const response = proxy(request);

    expect(response).toBeDefined();
    expect(response?.status).toBe(307);
    expect(response?.headers.get("location")).toBe("https://clearcut.studio/en");
  });

  it("filters out invalid tags and wildcards while matching valid locales", () => {
    const request = new NextRequest("https://clearcut.studio/", {
      headers: { "accept-language": "invalid_tag, es-MX;q=0.9, *;q=0.5" },
    });
    const response = proxy(request);

    expect(response).toBeDefined();
    expect(response?.status).toBe(307);
    expect(response?.headers.get("location")).toBe("https://clearcut.studio/es");
  });

  it("matches valid Spanish Accept-Language header", () => {
    const request = new NextRequest("https://clearcut.studio/", {
      headers: { "accept-language": "es-ES,es;q=0.9,en;q=0.8" },
    });
    const response = proxy(request);

    expect(response).toBeDefined();
    expect(response?.status).toBe(307);
    expect(response?.headers.get("location")).toBe("https://clearcut.studio/es");
  });

  it("respects valid NEXT_LOCALE cookie even without Accept-Language", () => {
    const request = new NextRequest("https://clearcut.studio/", {
      headers: { cookie: "NEXT_LOCALE=es" },
    });
    const response = proxy(request);

    expect(response).toBeDefined();
    expect(response?.status).toBe(307);
    expect(response?.headers.get("location")).toBe("https://clearcut.studio/es");
  });
});
