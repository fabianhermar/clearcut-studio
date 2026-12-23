"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  SUPABASE_OAUTH_PROVIDER_MAP,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import type { OAuthProvider } from "./types";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isConfigured: boolean;
  signInWithOAuth: (
    provider: OAuthProvider,
    lang: string,
    nextPath?: string
  ) => Promise<{ error: string | null }>;
  signInWithPassword: (
    email: string,
    password: string
  ) => Promise<{ error: string | null }>;
  signUpWithPassword: (params: {
    name: string;
    email: string;
    password: string;
    lang: string;
  }) => Promise<{ error: string | null; needsEmailConfirmation: boolean }>;
  requestPasswordReset: (
    email: string,
    lang: string
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(configured);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    // Fires INITIAL_SESSION on subscribe, read from local storage without a network request.
    // This only drives the UI: every API route verifies the user on the server.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isMounted) {
        const next = session?.user ?? null;
        // Supabase re-emits the session on every tab focus: keep the reference if nothing changed
        setUser((prev) =>
          prev && next && prev.id === next.id && prev.updated_at === next.updated_at ? prev : next
        );
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signInWithOAuth = useCallback(
    async (
      provider: OAuthProvider,
      lang: string,
      nextPath?: string
    ): Promise<{ error: string | null }> => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        return { error: "SUPABASE_NOT_CONFIGURED" };
      }

      const supabaseProvider = SUPABASE_OAUTH_PROVIDER_MAP[provider];
      const targetNext = nextPath || `/${lang}/account`;
      const redirectTo = `${window.location.origin}/auth/callback?lang=${encodeURIComponent(
        lang
      )}&next=${encodeURIComponent(targetNext)}`;

      const { error } = await supabase.auth.signInWithOAuth({
        provider: supabaseProvider,
        options: {
          redirectTo,
          scopes: provider === "microsoft" ? "email profile openid" : undefined,
        },
      });

      return { error: error ? error.message : null };
    },
    []
  );

  const signInWithPassword = useCallback(
    async (email: string, password: string): Promise<{ error: string | null }> => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        return { error: "SUPABASE_NOT_CONFIGURED" };
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      return { error: error ? error.message : null };
    },
    []
  );

  const signUpWithPassword = useCallback(
    async ({
      name,
      email,
      password,
      lang,
    }: {
      name: string;
      email: string;
      password: string;
      lang: string;
    }): Promise<{ error: string | null; needsEmailConfirmation: boolean }> => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        return { error: "SUPABASE_NOT_CONFIGURED", needsEmailConfirmation: false };
      }

      const emailRedirectTo = `${window.location.origin}/auth/callback?lang=${encodeURIComponent(
        lang
      )}&next=${encodeURIComponent(`/${lang}/account`)}`;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo,
          data: {
            full_name: name,
            preferred_locale: lang,
          },
        },
      });

      if (error) {
        return { error: error.message, needsEmailConfirmation: false };
      }

      return {
        error: null,
        needsEmailConfirmation: !data.session,
      };
    },
    []
  );

  const requestPasswordReset = useCallback(
    async (email: string, lang: string): Promise<{ error: string | null }> => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        return { error: "SUPABASE_NOT_CONFIGURED" };
      }

      const redirectTo = `${window.location.origin}/auth/callback?lang=${encodeURIComponent(
        lang
      )}&next=${encodeURIComponent(`/${lang}/account`)}`;

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
      });

      return { error: error ? error.message : null };
    },
    []
  );

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isConfigured: configured,
      signInWithOAuth,
      signInWithPassword,
      signUpWithPassword,
      requestPasswordReset,
      signOut,
    }),
    [
      user,
      isLoading,
      configured,
      signInWithOAuth,
      signInWithPassword,
      signUpWithPassword,
      requestPasswordReset,
      signOut,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    return {
      user: null,
      isLoading: false,
      isConfigured: isSupabaseConfigured(),
      signInWithOAuth: async () => ({ error: "SUPABASE_NOT_CONFIGURED" }),
      signInWithPassword: async () => ({ error: "SUPABASE_NOT_CONFIGURED" }),
      signUpWithPassword: async () => ({
        error: "SUPABASE_NOT_CONFIGURED",
        needsEmailConfirmation: false,
      }),
      requestPasswordReset: async () => ({ error: "SUPABASE_NOT_CONFIGURED" }),
      signOut: async () => {},
    };
  }
  return ctx;
}
