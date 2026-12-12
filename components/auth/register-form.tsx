"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Loader2, Mail, Lock, User, ArrowRight } from "lucide-react";
import { OAuthButtons } from "./oauth-buttons";
import { useAuth } from "./auth-provider";
import {
  getPasswordStrength,
  type AuthDictionary,
  type OAuthProvider,
} from "./types";

export interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

interface RegisterFormProps {
  lang: string;
  authDict: AuthDictionary;
  onSubmitRegistration?: (values: RegisterFormValues) => Promise<void> | void;
  onSelectOAuth?: (provider: OAuthProvider) => Promise<void> | void;
  onSwitchToLogin?: () => void;
  compact?: boolean;
}

export function RegisterForm({
  lang,
  authDict,
  onSubmitRegistration,
  onSelectOAuth,
  onSwitchToLogin,
  compact = false,
}: RegisterFormProps) {
  const router = useRouter();
  const { isConfigured, signInWithOAuth, signUpWithPassword } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z
        .object({
          name: z.string().trim().min(2, authDict.validation.nameMin),
          email: z.string().trim().email(authDict.validation.emailInvalid),
          password: z.string().min(8, authDict.validation.passwordMin),
          confirmPassword: z.string(),
          acceptTerms: z.boolean().refine((val) => val === true, {
            message: authDict.validation.acceptTerms,
          }),
        })
        .refine((data) => data.password === data.confirmPassword, {
          path: ["confirmPassword"],
          message: authDict.validation.passwordMismatch,
        }),
    [authDict.validation]
  );

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const passwordValue = watch("password");
  const strength = getPasswordStrength(passwordValue);

  const strengthLabel =
    strength === 1
      ? authDict.register.strength.weak
      : strength === 2
      ? authDict.register.strength.fair
      : strength === 3
      ? authDict.register.strength.good
      : strength === 4
      ? authDict.register.strength.strong
      : "";

  const strengthBarColor =
    strength <= 1
      ? "bg-destructive"
      : strength === 2
      ? "bg-warning"
      : strength === 3
      ? "bg-primary"
      : "bg-success";

  const onSubmit = async (values: RegisterFormValues) => {
    setErrorMessage(null);
    setStatusMessage(null);

    if (onSubmitRegistration) {
      try {
        await onSubmitRegistration(values);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Registration failed."
        );
      }
      return;
    }

    if (!isConfigured) {
      setStatusMessage(authDict.register.previewNotice);
      return;
    }

    const { error, needsEmailConfirmation } = await signUpWithPassword({
      name: values.name,
      email: values.email,
      password: values.password,
      lang,
    });

    if (error) {
      setErrorMessage(error);
      return;
    }

    if (needsEmailConfirmation) {
      setStatusMessage(
        lang === "es"
          ? "Cuenta creada. Revisa tu correo electrónico para confirmar tu cuenta antes de iniciar sesión."
          : "Account created. Check your email inbox to confirm your account before signing in."
      );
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
            {authDict.register.badge}
          </span>
          <h1 className="text-2xl sm:text-[26px] font-bold font-heading tracking-tight text-foreground">
            {authDict.register.title}
          </h1>
          <p className="text-sm text-muted-foreground font-accent leading-relaxed">
            {authDict.register.subtitle}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
        {/* Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-name"
            className="block text-xs font-semibold text-foreground font-accent"
          >
            {authDict.register.nameLabel}
          </label>
          <div className="relative">
            <User
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              placeholder={authDict.register.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-background/60 border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground/70 transition-all font-accent"
              {...register("name")}
            />
          </div>
          {errors.name && (
            <p className="text-xs text-destructive font-accent">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-email"
            className="block text-xs font-semibold text-foreground font-accent"
          >
            {authDict.register.emailLabel}
          </label>
          <div className="relative">
            <Mail
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder={authDict.register.emailPlaceholder}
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

        {/* Password + Strength Meter */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-password"
            className="block text-xs font-semibold text-foreground font-accent"
          >
            {authDict.register.passwordLabel}
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={authDict.register.passwordPlaceholder}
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

          {passwordValue.length > 0 && (
            <div className="space-y-1 pt-0.5">
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1 rounded-full transition-colors ${
                      strength >= step ? strengthBarColor : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>{authDict.register.strength.label}</span>
                <span className="font-semibold text-foreground">
                  {strengthLabel}
                </span>
              </div>
            </div>
          )}

          {errors.password && (
            <p className="text-xs text-destructive font-accent">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-confirm-password"
            className="block text-xs font-semibold text-foreground font-accent"
          >
            {authDict.register.confirmPasswordLabel}
          </label>
          <div className="relative">
            <Lock
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="register-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder={authDict.register.confirmPasswordPlaceholder}
              aria-invalid={Boolean(errors.confirmPassword)}
              className="w-full h-11 pl-10 pr-11 rounded-xl bg-background/60 border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm text-foreground placeholder:text-muted-foreground/70 transition-all font-accent"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((v) => !v)}
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-destructive font-accent">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Terms Checkbox */}
        <div className="space-y-1 pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-input accent-primary cursor-pointer"
              {...register("acceptTerms")}
            />
            <span className="text-xs text-muted-foreground font-accent leading-relaxed">
              {authDict.register.acceptTermsPrefix}{" "}
              <Link
                href={`/${lang}/terms`}
                className="font-semibold text-foreground hover:text-primary underline underline-offset-2"
              >
                {authDict.register.termsLink}
              </Link>{" "}
              {authDict.register.and}{" "}
              <Link
                href={`/${lang}/privacy`}
                className="font-semibold text-foreground hover:text-primary underline underline-offset-2"
              >
                {authDict.register.privacyLink}
              </Link>
              .
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="text-xs text-destructive font-accent">
              {errors.acceptTerms.message}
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
              <span>{authDict.register.submitting}</span>
            </>
          ) : (
            <>
              <span>{authDict.register.submit}</span>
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
        {authDict.register.hasAccount}{" "}
        {onSwitchToLogin ? (
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="font-semibold text-primary hover:underline cursor-pointer"
          >
            {authDict.register.signIn}
          </button>
        ) : (
          <Link
            href={`/${lang}/login`}
            className="font-semibold text-primary hover:underline"
          >
            {authDict.register.signIn}
          </Link>
        )}
      </p>
    </div>
  );
}
