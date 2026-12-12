"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Loader2, Mail, Lock, ArrowRight } from "lucide-react";
import { OAuthButtons } from "./oauth-buttons";
import { useAuth } from "./auth-provider";
import type { AuthDictionary, OAuthProvider } from "./types";

export interface LoginFormValues {
  email: string;
  password: string;
}

interface LoginFormProps {
  lang: string;
  authDict: AuthDictionary;
  onSubmitCredentials?: (values: LoginFormValues) => Promise<void> | void;
  onSelectOAuth?: (provider: OAuthProvider) => Promise<void> | void;
  onSwitchToRegister?: () => void;
  compact?: boolean;
}

export function LoginForm({
  lang,
  authDict,
  onSubmitCredentials,
  onSelectOAuth,
  onSwitchToRegister,
  compact = false,
}: LoginFormProps) {
  const router = useRouter();
  const { isConfigured, signInWithOAuth, signInWithPassword } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        email: z.string().trim().email(authDict.validation.emailInvalid),
        password: z.string().min(8, authDict.validation.passwordMin),
      }),
    [authDict.validation.emailInvalid, authDict.validation.passwordMin]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (onSubmitCredentials) {
      try {
        await onSubmitCredentials(values);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Authentication failed."
        );
      }
      return;
    }

    if (!isConfigured) {
      setStatusMessage(authDict.login.previewNotice);
      return;
    }

    const { error } = await signInWithPassword(values.email, values.password);
    if (error) {
      setErrorMessage(error);
      return;
    }

    router.push(`/${lang}/account`);
    router.refresh();
  };

  const handleOAuth = async (provider: OAuthProvider) => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (onSelectOAuth) {
      await onSelectOAuth(provider);
      return;
    }

    const { error } = await signInWithOAuth(provider, lang, `/${lang}/account`);
    if (error && error !== "SUPABASE_NOT_CONFIGURED") {
      setErrorMessage(error);
    }
  };

  return (
    <div className="space-y-5">
      {!compact && (
        <div className="space-y-1.5">
          <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
            {authDict.login.badge}
          </span>
          <h1 className="text-2xl sm:text-[26px] font-bold font-heading tracking-tight text-foreground">
            {authDict.login.title}
          </h1>
          <p className="text-sm text-muted-foreground font-accent leading-relaxed">
            {authDict.login.subtitle}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="block text-xs font-semibold text-foreground font-accent"
          >
            {authDict.login.emailLabel}
          </label>
          <div className="relative">
            <Mail
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder={authDict.login.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-background/60 border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground/70 transition-all font-accent"
              {...register("email")}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-destructive font-accent">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-foreground font-accent"
            >
              {authDict.login.passwordLabel}
            </label>
            <Link
              href={`/${lang}/forgot-password`}
              className="text-xs font-semibold text-primary hover:underline font-accent"
            >
              {authDict.login.forgotPassword}
            </Link>
          </div>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={authDict.login.passwordPlaceholder}
              aria-invalid={Boolean(errors.password)}
              className="w-full h-11 pl-10 pr-11 rounded-xl bg-background/60 border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground/70 transition-all font-accent"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-destructive font-accent">
              {errors.password.message}
            </p>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive font-accent"
          >
            {errorMessage}
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="rounded-xl border border-success/30 bg-success/10 px-3.5 py-2.5 text-xs text-success font-accent"
          >
            {statusMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 px-4 rounded-xl bg-[#0c0e12] hover:bg-primary text-white text-sm font-semibold font-accent flex items-center justify-center gap-2 transition-all tactile-button cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{authDict.login.submitting}</span>
            </>
          ) : (
            <>
              <span>{authDict.login.submit}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <OAuthButtons
        authDict={authDict}
        onSelectProvider={isConfigured || onSelectOAuth ? handleOAuth : undefined}
        disabled={isSubmitting}
        compact={compact}
      />

      <p className="text-center text-xs text-muted-foreground font-accent pt-1">
        {authDict.login.noAccount}{" "}
        {onSwitchToRegister ? (
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="font-semibold text-primary hover:underline cursor-pointer"
          >
            {authDict.login.createOne}
          </button>
        ) : (
          <Link
            href={`/${lang}/register`}
            className="font-semibold text-primary hover:underline"
          >
            {authDict.login.createOne}
          </Link>
        )}
      </p>
    </div>
  );
}
