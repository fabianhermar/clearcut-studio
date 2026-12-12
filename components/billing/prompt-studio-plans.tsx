"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Coins,
  FlaskConical,
  KeyRound,
  Loader2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import {
  BILLING_PRODUCTS,
  type BillingProductCode,
} from "@/lib/billing/catalog";
import { useAuth } from "@/components/auth/auth-provider";

interface PromptStudioPlansProps {
  lang: string;
}

export function PromptStudioPlans({ lang }: PromptStudioPlansProps) {
  const isEs = lang === "es";
  const router = useRouter();
  const { user } = useAuth();
  const [loadingCode, setLoadingCode] = useState<BillingProductCode | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const purchasesEnabled =
    process.env.NEXT_PUBLIC_CREDITS_PURCHASE_ENABLED === "true";

  const packs = BILLING_PRODUCTS.filter((p) => p.type === "pack");
  const subscription = BILLING_PRODUCTS.find((p) => p.type === "subscription");

  const startCheckout = async (productCode: BillingProductCode) => {
    if (!purchasesEnabled) return;
    setErrorMessage(null);

    if (!user) {
      router.push(`/${lang}/login`);
      return;
    }

    setLoadingCode(productCode);
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productCode, lang }),
      });
      const data = (await response.json()) as {
        checkoutUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.checkoutUrl) {
        setErrorMessage(
          data.error ||
            (isEs
              ? "No se pudo iniciar el checkout en este momento."
              : "Could not start checkout right now.")
        );
        return;
      }

      window.location.href = data.checkoutUrl;
    } catch {
      setErrorMessage(
        isEs
          ? "Error de conexión al iniciar el checkout."
          : "Network error while starting checkout."
      );
    } finally {
      setLoadingCode(null);
    }
  };

  return (
    <div id="prompt-studio-plans" className="mb-20 scroll-mt-24">
      <div className="grid lg:grid-cols-12 gap-6 items-end mb-6">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              {isEs
                ? "02 // PROMPT STUDIO · CLOUD AI OPCIONAL"
                : "02 // PROMPT STUDIO · OPTIONAL CLOUD AI"}
            </span>
            {!purchasesEnabled && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-600/30 text-amber-800 font-mono text-[10px] font-bold uppercase tracking-wider">
                <FlaskConical className="w-3 h-3" aria-hidden="true" />
                {isEs ? "Experimental · Próximamente" : "Experimental · Coming Soon"}
              </span>
            )}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-foreground tracking-tight leading-[1.08]">
            {isEs
              ? "BYOK gratis, o créditos unificados sin configurar API keys."
              : "Free BYOK, or unified credits with zero API key setup."}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base text-muted-foreground font-accent leading-relaxed">
            {isEs
              ? "Todas las herramientas locales y Prompt Studio con tu propia API key siguen siendo 100% gratis. Si prefieres usar modelos de imagen, video y audio en 1 clic, elige un pack sin vencimiento o ClearCut Pro."
              : "All local tools and Prompt Studio with your own API key remain 100% free. If you prefer 1-click access to image, video, and audio models, pick a never-expiring credit pack or ClearCut Pro."}
          </p>
        </div>
      </div>

      {!purchasesEnabled && (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-amber-600/30 bg-amber-500/10 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-foreground font-accent"
        >
          <FlaskConical
            className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <div className="font-semibold text-foreground">
              {isEs
                ? "Sistema de créditos en fase experimental — Compras pausadas temporalmente"
                : "Credit system in experimental preview — Purchases temporarily paused"}
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {isEs
                ? "Estamos terminando de activar los proveedores gestionados en la nube para garantizar disponibilidad al 100% antes de abrir cobros. Mientras tanto, puedes usar todas las herramientas locales y Prompt Studio con tu propia API key (BYOK) completamente gratis."
                : "We are finishing activation of managed cloud providers to guarantee 100% availability before opening purchases. Meanwhile, all local tools and Prompt Studio with your own API key (BYOK) are completely free."}
            </p>
          </div>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-warning/35 bg-warning/10 px-4 py-3 text-xs sm:text-sm text-foreground font-accent"
        >
          {errorMessage}
        </div>
      )}

      {/* ClearCut Pro Monthly Subscription Banner */}
      {subscription && (
        <div className="mb-6 rounded-3xl bg-[#0c0e12] text-white border border-[#242936] p-7 sm:p-9 grid lg:grid-cols-12 gap-6 items-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/25 blur-3xl"
          />
          <div className="lg:col-span-8 space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] uppercase tracking-widest text-[#58ceff]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? subscription.es.badge : subscription.en.badge}</span>
            </div>
            <div className="flex flex-wrap items-baseline gap-3">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading">
                {isEs ? subscription.es.name : subscription.en.name}
              </h3>
              <span className="text-2xl font-bold font-heading text-[#58ceff]">
                ${subscription.priceUsd}
                <span className="text-xs font-mono text-white/60">
                  {isEs ? " USD/mes" : " USD/mo"}
                </span>
              </span>
            </div>
            <p className="text-sm text-white/70 font-accent max-w-2xl">
              {isEs ? subscription.es.description : subscription.en.description}
            </p>
            <ul className="grid sm:grid-cols-3 gap-2.5 pt-2">
              {(isEs ? subscription.es.highlights : subscription.en.highlights).map(
                (item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-white/85 font-accent"
                  >
                    <Check className="w-4 h-4 text-[#58ceff] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5 relative z-10">
            <button
              type="button"
              disabled={!purchasesEnabled || loadingCode !== null}
              onClick={() => startCheckout(subscription.code)}
              className="w-full py-3.5 px-5 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-sm font-accent flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
            >
              {loadingCode === subscription.code ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : !purchasesEnabled ? (
                <>
                  <FlaskConical className="w-4 h-4" />
                  <span>{isEs ? "Próximamente (Experimental)" : "Coming soon (Experimental)"}</span>
                </>
              ) : (
                <>
                  <span>{isEs ? subscription.es.cta : subscription.en.cta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>
            <span className="text-[11px] font-mono text-white/50 text-center">
              {!purchasesEnabled
                ? isEs
                  ? "Compras deshabilitadas temporalmente durante la fase experimental"
                  : "Purchases temporarily disabled during experimental preview"
                : isEs
                ? "Checkout seguro con impuestos incluidos vía Polar"
                : "Secure tax-handled checkout via Polar"}
            </span>
          </div>
        </div>
      )}

      {/* One-Time Credit Packs Grid */}
      <div className="grid md:grid-cols-3 gap-5">
        {packs.map((pack) => {
          const copy = isEs ? pack.es : pack.en;
          const isLoading = loadingCode === pack.code;
          return (
            <div
              key={pack.code}
              className={`rounded-3xl bg-card p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-all ${
                pack.popular
                  ? "border-2 border-primary shadow-[0_20px_50px_-28px_rgba(30,64,255,0.22)]"
                  : "border-border"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    <Coins className="w-3 h-3" aria-hidden="true" />
                    {copy.badge}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-border">
                  <h3 className="text-xl font-bold font-heading text-foreground">
                    {copy.name}
                  </h3>
                  <div className="text-right">
                    <span className="text-2xl font-bold font-heading text-foreground">
                      ${pack.priceUsd}
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground ml-1">
                      USD
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground font-accent leading-relaxed">
                  {copy.description}
                </p>

                <ul className="space-y-2">
                  {copy.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-foreground/90 font-accent"
                    >
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={!purchasesEnabled || loadingCode !== null}
                onClick={() => startCheckout(pack.code)}
                className={`w-full py-3 px-4 rounded-full text-sm font-semibold font-accent flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
                  pack.popular
                    ? "bg-[#0c0e12] hover:bg-primary text-white tactile-button"
                    : "bg-muted hover:bg-foreground hover:text-white text-foreground border border-border"
                }`}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : !purchasesEnabled ? (
                  <>
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>{isEs ? "Próximamente" : "Coming soon"}</span>
                  </>
                ) : (
                  <>
                    <span>{copy.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* BYOK Always Free Reassurance */}
      <div className="mt-5 rounded-2xl bg-card/70 border border-border px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground font-accent">
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <span>
            {isEs
              ? "¿Ya tienes tus propias API keys (Gemini, OpenAI, Fal, FLUX, xAI)? Prompt Studio en modo BYOK sigue siendo 100% gratis con 0% de comisión."
              : "Already have your own API keys (Gemini, OpenAI, Fal, FLUX, xAI)? Prompt Studio in BYOK mode remains 100% free with 0% markup."}
          </span>
        </div>
      </div>
    </div>
  );
}
