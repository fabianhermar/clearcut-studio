"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { useAuth } from "./auth-provider";
import type { AuthDictionary } from "./types";

interface ForgotPasswordValues {
  email: string;
}

interface ForgotPasswordFormProps {
  lang: string;
  authDict: AuthDictionary;
  onRequestReset?: (email: string) => Promise<void> | void;
}

export function ForgotPasswordForm({
  lang,
  authDict,
  onRequestReset,
}: ForgotPasswordFormProps) {
  const { isConfigured, requestPasswordReset } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        email: z.string().trim().email(authDict.validation.emailInvalid),
      }),
    [authDict.validation.emailInvalid]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    setErrorMessage(null);
    if (onRequestReset) {
      await onRequestReset(values.email);
      setSubmitted(true);
      return;
    }
    if (isConfigured) {
      const { error } = await requestPasswordReset(values.email, lang);
      if (error) {
        setErrorMessage(error);
        return;
      }
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="space-y-5 text-center py-2">
        <div className="w-12 h-12 rounded-2xl bg-success/10 border border-success/25 text-success flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-xl font-bold font-heading text-foreground">
            {authDict.forgot.sentTitle}
          </h1>
          <p className="text-sm text-muted-foreground font-accent leading-relaxed">
            {authDict.forgot.sentDesc}
          </p>
        </div>
        <Link
          href={`/${lang}/login`}
          className="inline-flex items-center justify-center gap-2 w-full h-11 px-4 rounded-xl bg-[#0c0e12] hover:bg-primary text-white text-sm font-semibold font-accent transition-all tactile-button"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{authDict.forgot.backToLogin}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
          {authDict.forgot.badge}
        </span>
        <h1 className="text-2xl font-bold font-heading tracking-tight text-foreground">
          {authDict.forgot.title}
        </h1>
        <p className="text-sm text-muted-foreground font-accent leading-relaxed">
          {authDict.forgot.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="forgot-email"
            className="block text-xs font-semibold text-foreground font-accent"
          >
            {authDict.forgot.emailLabel}
          </label>
          <div className="relative">
            <Mail
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="forgot-email"
              type="email"
              autoComplete="email"
              placeholder={authDict.forgot.emailPlaceholder}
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

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive font-accent"
          >
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 px-4 rounded-xl bg-[#0c0e12] hover:bg-primary text-white text-sm font-semibold font-accent flex items-center justify-center gap-2 transition-all tactile-button cursor-pointer disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{authDict.forgot.submitting}</span>
            </>
          ) : (
            <>
              <span>{authDict.forgot.submit}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <div className="pt-1 text-center">
        <Link
          href={`/${lang}/login`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground font-accent transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{authDict.forgot.backToLogin}</span>
        </Link>
      </div>
    </div>
  );
}
