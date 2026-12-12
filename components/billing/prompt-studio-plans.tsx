"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Coins,
  FlaskConical,
  Image as ImageIcon,
  Film,
  Music,
  KeyRound,
  Loader2,
  Sparkles,
  Sun,
  Layers,
  Zap,
  ArrowUpRight,
  Infinity as InfinityIcon,
} from "lucide-react";
import {
  BILLING_PRODUCTS,
  estimateModelCreditCost,
  type BillingProductCode,
} from "@/lib/billing/catalog";
import { useAuth } from "@/components/auth/auth-provider";

interface PromptStudioPlansProps {
  lang: string;
}

type BenchmarkCategory = "image" | "video" | "audio";
type MatrixResolution = "1K" | "2K" | "4K" | "8K";

interface ModelBenchmark {
  id: string;
  name: string;
  providerLabel: string;
  kind: BenchmarkCategory;
  specEs: string;
  specEn: string;
  unitEs: string;
  unitEn: string;
  supportedResolutions?: MatrixResolution[];
  featuredInCard?: boolean;
}

const MODEL_BENCHMARKS: ModelBenchmark[] = [
  // Image Models
  {
    id: "gemini-nano-banana-3",
    name: "Nano Banana 3",
    providerLabel: "Google",
    kind: "image",
    specEs: "Hasta 8K · Insignia",
    specEn: "Up to 8K · Flagship",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K", "2K", "4K", "8K"],
    featuredInCard: true,
  },
  {
    id: "gpt-image-2.6-flare",
    name: "GPT Image 2.6 Flare",
    providerLabel: "OpenAI",
    kind: "image",
    specEs: "Hasta 2K · Edición rápida",
    specEn: "Up to 2K · Fast edits",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K", "2K"],
    featuredInCard: true,
  },
  {
    id: "gpt-image-2.6-sunburst",
    name: "GPT Image 2.6 Sunburst",
    providerLabel: "OpenAI",
    kind: "image",
    specEs: "Hasta 4K · Máximo detalle",
    specEn: "Up to 4K · Peak detail",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K", "2K", "4K"],
  },
  {
    id: "fal-ai/bytedance/seedream/v5.5",
    name: "Seedream 5.5",
    providerLabel: "ByteDance",
    kind: "image",
    specEs: "Hasta 4K · Multi-ref",
    specEn: "Up to 4K · Multi-ref",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K", "2K", "4K"],
    featuredInCard: true,
  },
  {
    id: "flux-2-max",
    name: "FLUX.2 [max]",
    providerLabel: "Black Forest Labs",
    kind: "image",
    specEs: "Hasta 4K · Fotorrealismo",
    specEn: "Up to 4K · Photorealism",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K", "2K", "4K"],
  },
  {
    id: "grok-imagine-image-2.0",
    name: "Grok Imagine 2.0",
    providerLabel: "xAI",
    kind: "image",
    specEs: "Hasta 2K · Cinemático",
    specEn: "Up to 2K · Cinematic",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K", "2K"],
  },
  {
    id: "gemini-3.1-flash-lite-image",
    name: "Nano Banana 2 Lite",
    providerLabel: "Google",
    kind: "image",
    specEs: "1K · Lotes ultra rápidos",
    specEn: "1K · Ultra-fast batches",
    unitEs: "imgs",
    unitEn: "imgs",
    supportedResolutions: ["1K"],
    featuredInCard: true,
  },
  // Video Models
  {
    id: "veo-3.1-fast-generate-001",
    name: "Veo 3.1 Fast",
    providerLabel: "Google",
    kind: "video",
    specEs: "1080p · Audio nativo",
    specEn: "1080p · Native audio",
    unitEs: "clips",
    unitEn: "clips",
    featuredInCard: true,
  },
  {
    id: "veo-3.1-generate-001",
    name: "Veo 3.1 Pro",
    providerLabel: "Google",
    kind: "video",
    specEs: "4K · 4–8s + Audio",
    specEn: "4K · 4–8s + Audio",
    unitEs: "clips",
    unitEn: "clips",
  },
  {
    id: "gemini-omni-1.2-flash",
    name: "Gemini Omni 1.2 Flash",
    providerLabel: "Google",
    kind: "video",
    specEs: "4K · 3–15s + Audio",
    specEn: "4K · 3–15s + Audio",
    unitEs: "clips",
    unitEn: "clips",
  },
  // Audio Models
  {
    id: "eleven_multilingual_v2",
    name: "ElevenLabs v2 / Gemini TTS",
    providerLabel: "ElevenLabs · Google",
    kind: "audio",
    specEs: "Locución HD & SFX",
    specEn: "HD Voice & SFX",
    unitEs: "clips",
    unitEn: "clips",
  },
  {
    id: "lyria-3.5",
    name: "Google Lyria 3.5",
    providerLabel: "Google",
    kind: "audio",
    specEs: "Música 44.1kHz Estéreo",
    specEn: "44.1kHz Stereo Music",
    unitEs: "pistas",
    unitEn: "tracks",
    featuredInCard: true,
  },
];

const PACK_VISUAL_META: Record<
  "pack_starter" | "pack_creator" | "pack_studio",
  {
    code: string;
    icon: typeof Sun;
    unitPrice: string;
  }
> = {
  pack_starter: {
    code: "PACK 01",
    icon: Sun,
    unitPrice: "$0.010 / cr",
  },
  pack_creator: {
    code: "PACK 02",
    icon: Layers,
    unitPrice: "$0.0083 / cr",
  },
  pack_studio: {
    code: "PACK 03",
    icon: Zap,
    unitPrice: "$0.0073 / cr",
  },
};

export function PromptStudioPlans({ lang }: PromptStudioPlansProps) {
  const isEs = lang === "es";
  const router = useRouter();
  const { user } = useAuth();
  const [loadingCode, setLoadingCode] = useState<BillingProductCode | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<BenchmarkCategory>("image");
  const [selectedResolution, setSelectedResolution] = useState<MatrixResolution>("1K");

  const purchasesEnabled =
    process.env.NEXT_PUBLIC_CREDITS_PURCHASE_ENABLED === "true";

  const packs = BILLING_PRODUCTS.filter(
    (p): p is (typeof BILLING_PRODUCTS)[number] & {
      code: "pack_starter" | "pack_creator" | "pack_studio";
    } => p.type === "pack"
  );
  const subscription = BILLING_PRODUCTS.find((p) => p.type === "subscription");

  const cardBenchmarks = MODEL_BENCHMARKS.filter((m) => m.featuredInCard);
  const matrixBenchmarks = MODEL_BENCHMARKS.filter(
    (m) => m.kind === activeCategory
  );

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
      {/* Section Header */}
      <div className="grid lg:grid-cols-12 gap-6 items-end mb-7">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              {isEs
                ? "02 // LATENT · CLOUD AI OPCIONAL"
                : "02 // LATENT · OPTIONAL CLOUD AI"}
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
              ? "Todas las herramientas locales y Latent con tu propia API key siguen siendo 100% gratis. Si prefieres acceso en 1 clic a modelos de imagen 8K, video 4K y audio, elige un pack sin vencimiento o Latent Pass."
              : "All local tools and Latent with your own API key remain 100% free. If you prefer 1-click access to 8K image, 4K video, and audio models, pick a never-expiring pack or Latent Pass."}
          </p>
        </div>
      </div>

      {/* Experimental Notice Banner */}
      {!purchasesEnabled && (
        <div
          role="status"
          className="mb-7 rounded-2xl border border-amber-600/30 bg-amber-500/10 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-foreground font-accent"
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
                ? "Estamos terminando de activar los proveedores gestionados en la nube para garantizar disponibilidad al 100% antes de abrir cobros. Mientras tanto, puedes usar todas las herramientas locales y Latent con tu propia API key (BYOK) completamente gratis."
                : "We are finishing activation of managed cloud providers to guarantee 100% availability before opening purchases. Meanwhile, all local tools and Latent with your own API key (BYOK) are completely free."}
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

      {/* Latent Pass — Flagship Darkroom Subscription Plate */}
      {subscription && (
        <div className="mb-7 rounded-3xl bg-[#0c0e12] text-white border border-[#242936] overflow-hidden relative shadow-[0_28px_70px_-30px_rgba(12,14,18,0.55)]">
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-primary via-[#58ceff] to-[#ff4d00]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/25 blur-3xl"
          />

          <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-7 items-center">
            {/* Left: Identity + Exact Per-Model Yield Breakdown */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 font-mono text-[10px] font-bold uppercase tracking-widest text-[#9adfff]">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>{isEs ? "PASS // SUSCRIPCIÓN MENSUAL" : "PASS // MONTHLY SUBSCRIPTION"}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] font-bold text-emerald-300">
                  {isEs ? "-30% POR CRÉDITO" : "SAVE 30% / CREDIT"}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight text-white">
                  {isEs ? subscription.es.name : subscription.en.name}
                </h3>
                <p className="text-sm sm:text-base text-white/70 font-accent leading-relaxed max-w-xl">
                  {isEs ? subscription.es.description : subscription.en.description}
                </p>
              </div>

              {/* Exact Model Yield Grid inside Latent Pass */}
              <div className="rounded-2xl bg-[#14171f]/90 border border-[#242936] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/50 pb-2 border-b border-white/10">
                  <span>
                    {isEs
                      ? "Rendimiento aprox. con 2,000 créditos / mes"
                      : "Approx. output with 2,000 credits / mo"}
                  </span>
                  <span className="text-[#58ceff]">100% FLEXIBLE</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-2">
                  {cardBenchmarks.map((model) => {
                    const unitCost = estimateModelCreditCost(model.kind, model.id, 1);
                    const approxCount = Math.floor(subscription.credits / unitCost);
                    return (
                      <div
                        key={model.id}
                        className="flex items-center justify-between gap-2 text-xs font-accent"
                      >
                        <span className="text-white/75 truncate">
                          {model.name}
                        </span>
                        <span className="font-mono font-bold text-white whitespace-nowrap shrink-0">
                          ~{approxCount.toLocaleString()}{" "}
                          <span className="text-[10px] font-normal text-white/50">
                            {isEs ? model.unitEs : model.unitEn}
                          </span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-2 pt-0.5">
                {(isEs ? subscription.es.highlights : subscription.en.highlights).map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-white/80 font-accent"
                    >
                      <Check className="w-4 h-4 text-[#58ceff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Right: Elevated Pricing Console Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#14171f] border border-[#242936] p-6 space-y-5">
                <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-white/55">
                      {isEs ? "Recarga mensual" : "Monthly refill"}
                    </div>
                    <div className="text-2xl font-bold font-heading text-[#58ceff] mt-0.5">
                      2,000{" "}
                      <span className="text-xs font-mono text-white/60 font-normal">
                        {isEs ? "créditos / mes" : "credits / mo"}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl sm:text-4xl font-bold font-heading text-white">
                      ${subscription.priceUsd}
                    </div>
                    <div className="text-[11px] font-mono text-white/50">
                      USD / {isEs ? "mes" : "mo"} · $0.007/cr
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!purchasesEnabled || loadingCode !== null}
                  onClick={() => startCheckout(subscription.code)}
                  className="w-full py-3.5 px-5 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-sm font-accent flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed shadow-[0_10px_28px_-10px_rgba(30,64,255,0.6)]"
                >
                  {loadingCode === subscription.code ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : !purchasesEnabled ? (
                    <>
                      <FlaskConical className="w-4 h-4" />
                      <span>
                        {isEs
                          ? "Próximamente (Experimental)"
                          : "Coming soon (Experimental)"}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        {isEs ? subscription.es.cta : subscription.en.cta}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] font-mono text-white/50 text-center leading-relaxed">
                  {!purchasesEnabled
                    ? isEs
                      ? "Compras pausadas temporalmente durante la fase experimental"
                      : "Purchases temporarily paused during experimental preview"
                    : isEs
                    ? "Checkout seguro con impuestos incluidos vía Polar · Cancela en 1 clic"
                    : "Secure tax-handled checkout via Polar · Cancel in 1 click"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* One-Time Credit Packs: Lumen · Prism · Spectrum */}
      <div className="grid md:grid-cols-3 gap-5">
        {packs.map((pack) => {
          const copy = isEs ? pack.es : pack.en;
          const meta = PACK_VISUAL_META[pack.code];
          const Icon = meta.icon;
          const isLoading = loadingCode === pack.code;

          return (
            <div
              key={pack.code}
              className={`rounded-3xl bg-card flex flex-col justify-between overflow-hidden relative transition-all ${
                pack.popular
                  ? "border-2 border-primary shadow-[0_24px_60px_-28px_rgba(30,64,255,0.24)]"
                  : "border border-border shadow-2xs hover:border-foreground/25"
              }`}
            >
              {/* Top Calibrated Bar */}
              <div
                aria-hidden="true"
                className={`h-1.5 w-full ${
                  pack.popular ? "bg-primary" : "bg-muted"
                }`}
              />

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {/* Pack Code + Badge Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          pack.popular
                            ? "bg-primary text-white"
                            : "bg-[#0c0e12] text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-bold tracking-wider text-muted-foreground">
                        {meta.code}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        pack.popular
                          ? "bg-primary/12 text-primary border border-primary/25"
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {copy.badge}
                    </span>
                  </div>

                  {/* Name & Price Block */}
                  <div className="flex items-end justify-between gap-3 pb-4 border-b border-border">
                    <div>
                      <h3 className="text-2xl font-bold font-heading text-foreground tracking-tight">
                        {copy.name}
                      </h3>
                      <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-primary">
                        <Coins className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {pack.credits.toLocaleString()}{" "}
                          {isEs ? "créditos" : "credits"}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-3xl font-bold font-heading text-foreground leading-none">
                        ${pack.priceUsd}
                        <span className="text-xs font-mono font-normal text-muted-foreground ml-1">
                          USD
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground mt-1">
                        {meta.unitPrice}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground font-accent leading-relaxed">
                    {copy.description}
                  </p>

                  {/* ArtCraft-style Per-Model Estimated Output List */}
                  <div className="rounded-2xl bg-background/80 border border-border p-3.5 space-y-2">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground pb-1.5 border-b border-border/80 flex items-center justify-between">
                      <span>
                        {isEs ? "Aprox. qué puedes generar" : "Approx. what you can generate"}
                      </span>
                      <span className="text-primary">
                        {pack.credits.toLocaleString()} CR
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {cardBenchmarks.map((model) => {
                        const unitCost = estimateModelCreditCost(model.kind, model.id, 1);
                        const approxCount = Math.floor(pack.credits / unitCost);
                        return (
                          <div
                            key={model.id}
                            className="flex items-center justify-between gap-2 text-xs font-accent"
                          >
                            <span className="text-muted-foreground truncate">
                              {model.name}
                            </span>
                            <span className="font-mono font-bold text-foreground whitespace-nowrap shrink-0">
                              ~{approxCount.toLocaleString()}{" "}
                              <span className="text-[10px] font-normal text-muted-foreground">
                                {isEs ? model.unitEs : model.unitEn}
                              </span>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact Feature Checkmarks */}
                  <ul className="space-y-1.5 pt-0.5">
                    {copy.highlights.slice(1).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-foreground/90 font-accent"
                      >
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="space-y-2">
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

                  <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                    <InfinityIcon className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {isEs
                        ? "Pago único · Sin suscripción · Sin vencimiento"
                        : "One-time · No subscription · Never expires"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Per-Model Output Comparison Matrix */}
      <div className="mt-7 rounded-3xl bg-card border border-border overflow-hidden shadow-2xs">
        <div className="px-6 py-5 border-b border-border bg-muted/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
              {isEs
                ? "CALCULADORA DE RENDIMIENTO POR MODELO · 1 CR = $0.01 USD"
                : "PER-MODEL OUTPUT MATRIX · 1 CR = $0.01 USD"}
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-heading text-foreground">
              {isEs
                ? "¿Cuánto rinden tus créditos en cada modelo de Latent?"
                : "How far do your credits go across each Latent model?"}
            </h3>
          </div>

          {/* Media Category Filter Tabs + Image Resolution Selector */}
          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {activeCategory === "image" && (
              <div
                role="group"
                aria-label={isEs ? "Resolución de imagen" : "Image resolution"}
                className="inline-flex items-center p-1 rounded-full bg-background border border-border font-mono text-xs"
              >
                {(["1K", "2K", "4K", "8K"] as const).map((res) => {
                  const active = selectedResolution === res;
                  return (
                    <button
                      key={res}
                      type="button"
                      onClick={() => setSelectedResolution(res)}
                      className={`px-2.5 py-1.5 rounded-full font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-primary text-white"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {res}
                    </button>
                  );
                })}
              </div>
            )}

            <div
              role="tablist"
              aria-label={isEs ? "Categoría de modelos" : "Model category"}
              className="inline-flex p-1 rounded-full bg-background border border-border font-mono text-xs"
            >
            {(
              [
                { id: "image", icon: ImageIcon, labelEs: "Imágenes", labelEn: "Images" },
                { id: "video", icon: Film, labelEs: "Video", labelEn: "Video" },
                { id: "audio", icon: Music, labelEs: "Audio", labelEn: "Audio" },
              ] as const
            ).map((tab) => {
              const TabIcon = tab.icon;
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0c0e12] text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEs ? tab.labelEs : tab.labelEn}</span>
                </button>
              );
            })}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/20 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="py-3.5 px-6 font-semibold">
                  {isEs ? "Modelo" : "Model"}
                </th>
                <th className="py-3.5 px-4 font-semibold text-right">
                  {isEs ? "Costo" : "Cost"}
                </th>
                <th className="py-3.5 px-4 font-semibold text-right">
                  Lumen <span className="text-[10px] opacity-70">(500)</span>
                </th>
                <th className="py-3.5 px-4 font-semibold text-right text-primary">
                  Prism <span className="text-[10px] opacity-80">(1,800)</span>
                </th>
                <th className="py-3.5 px-4 font-semibold text-right">
                  Latent Pass <span className="text-[10px] opacity-70">(2,000/m)</span>
                </th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  Spectrum <span className="text-[10px] opacity-70">(4,800)</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-accent">
              {matrixBenchmarks.map((model) => {
                const isImage = model.kind === "image";
                const supportsSelectedRes =
                  !isImage ||
                  !model.supportedResolutions ||
                  model.supportedResolutions.includes(selectedResolution);
                const activeRes = isImage ? selectedResolution : "1K";
                const cost = estimateModelCreditCost(
                  model.kind,
                  model.id,
                  1,
                  activeRes
                );
                const unit = isEs ? model.unitEs : model.unitEn;
                const maxRes =
                  model.supportedResolutions?.[
                    model.supportedResolutions.length - 1
                  ];

                return (
                  <tr
                    key={model.id}
                    className={`transition-colors ${
                      supportsSelectedRes
                        ? "hover:bg-muted/20"
                        : "opacity-55 bg-muted/10"
                    }`}
                  >
                    <td className="py-3.5 px-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-foreground">
                          {model.name}
                        </span>
                        {isImage && model.supportedResolutions && (
                          <span className="inline-flex items-center gap-1">
                            {model.supportedResolutions.map((r) => (
                              <span
                                key={r}
                                className={`px-1.5 py-0.5 rounded font-mono text-[9px] font-bold ${
                                  r === selectedResolution
                                    ? "bg-primary/15 text-primary border border-primary/30"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {r}
                              </span>
                            ))}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                        {model.providerLabel} · {isEs ? model.specEs : model.specEn}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-primary whitespace-nowrap">
                      {supportsSelectedRes ? (
                        `${cost} cr`
                      ) : (
                        <span className="text-muted-foreground font-normal">
                          {isEs ? `Máx ${maxRes}` : `Max ${maxRes}`}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-foreground whitespace-nowrap">
                      {supportsSelectedRes
                        ? `~${Math.floor(500 / cost).toLocaleString()} ${unit}`
                        : "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-bold text-foreground bg-primary/[0.03] whitespace-nowrap">
                      {supportsSelectedRes
                        ? `~${Math.floor(1800 / cost).toLocaleString()} ${unit}`
                        : "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-foreground whitespace-nowrap">
                      {supportsSelectedRes
                        ? `~${Math.floor(2000 / cost).toLocaleString()} ${unit}`
                        : "—"}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono text-xs font-semibold text-foreground whitespace-nowrap">
                      {supportsSelectedRes
                        ? `~${Math.floor(4800 / cost).toLocaleString()} ${unit}`
                        : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 bg-muted/25 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted-foreground">
          <span>
            {isEs
              ? "* Puedes combinar libremente modelos de imagen, video y audio con el mismo saldo."
              : "* Mix and match image, video, and audio models freely from the same balance."}
          </span>
          <span className="text-emerald-700 font-semibold">
            {isEs
              ? "Reembolso automático si un proveedor falla"
              : "Automatic refund on any provider error"}
          </span>
        </div>
      </div>

      {/* BYOK Always Free Reassurance Bar */}
      <div className="mt-4 rounded-2xl bg-card/80 border border-border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-muted-foreground font-accent">
        <div className="flex items-start sm:items-center gap-2.5">
          <KeyRound className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            {isEs
              ? "¿Ya tienes tus propias API keys (Gemini, OpenAI, Fal, FLUX, xAI)? Latent en modo BYOK es 100% gratis con 0% de comisión."
              : "Already have your own API keys (Gemini, OpenAI, Fal, FLUX, xAI)? Latent in BYOK mode is 100% free with 0% markup."}
          </span>
        </div>
        <Link
          href={`/${lang}/?tool=latent`}
          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
        >
          <span>{isEs ? "Abrir Latent (BYOK)" : "Open Latent (BYOK)"}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
