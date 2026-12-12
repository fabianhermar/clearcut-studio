import type { OAuthProvider } from "@/components/auth/types";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";

/**
 * Returns true when public Supabase Auth credentials are configured.
 * ClearCut Studio stays 100% functional for local tools & BYOK even when unset.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

/**
 * Maps ClearCut UI OAuth provider identifiers to Supabase Auth provider IDs.
 * Note: Microsoft accounts use the "azure" provider in Supabase Auth.
 */
export const SUPABASE_OAUTH_PROVIDER_MAP = {
  google: "google",
  microsoft: "azure",
  github: "github",
} as const satisfies Record<OAuthProvider, "google" | "azure" | "github">;

export function getSafeRedirectPath(
  next: string | null | undefined,
  fallback = "/es"
): string {
  if (!next) return fallback;
  const trimmed = next.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }
  return trimmed;
}
