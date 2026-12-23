import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));

import {
  getSafeRedirectPath,
  SUPABASE_OAUTH_PROVIDER_MAP,
} from "@/lib/supabase/config";
import { getPasswordStrength } from "@/components/auth/types";
import { middleware } from "@/middleware";

describe("Supabase auth config & security helpers", () => {
  it("maps UI OAuth providers to Supabase Auth provider IDs", () => {
    expect(SUPABASE_OAUTH_PROVIDER_MAP.google).toBe("google");
    expect(SUPABASE_OAUTH_PROVIDER_MAP.microsoft).toBe("azure");
    expect(SUPABASE_OAUTH_PROVIDER_MAP.github).toBe("github");
  });

  it("prevents open-redirect URLs in getSafeRedirectPath", () => {
    expect(getSafeRedirectPath("/es/account", "/en")).toBe("/es/account");
    expect(getSafeRedirectPath("https://evil.example/phish", "/es")).toBe("/es");
    expect(getSafeRedirectPath("//evil.example/phish", "/es")).toBe("/es");
    expect(getSafeRedirectPath("", "/en")).toBe("/en");
    expect(getSafeRedirectPath(null, "/en")).toBe("/en");
  });

  it("evaluates password strength levels accurately", () => {
    expect(getPasswordStrength("")).toBe(0);
    expect(getPasswordStrength("abc")).toBe(1);
    expect(getPasswordStrength("abcdefgh")).toBe(1);
    expect(getPasswordStrength("Abcdefgh")).toBe(2);
    expect(getPasswordStrength("Abcdefgh1!")).toBe(3);
    expect(getPasswordStrength("Abcdefghijkl1!")).toBe(4);
  });

  it("does not locale-redirect /auth/callback in middleware", () => {
    const request = new NextRequest("https://ccut.app/auth/callback?code=abc");
    const response = middleware(request);
    expect(response).toBeUndefined();
  });
});
