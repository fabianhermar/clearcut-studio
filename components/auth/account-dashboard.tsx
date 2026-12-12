"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Coins,
  KeyRound,
  LogOut,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  ExternalLink,
  Receipt,
} from "lucide-react";
import { useAuth } from "./auth-provider";

interface AccountDashboardProps {
  lang: string;
}

interface BillingSubscription {
  plan_code: string;
  status: string;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  billing_provider: string;
}

interface LedgerEntry {
  id: number;
  delta: number;
  reason: string;
  model_id: string | null;
  created_at: string;
}

interface BillingBalanceResponse {
  balance: number;
  subscription: BillingSubscription | null;
  ledger: LedgerEntry[];
  billingEnabled: boolean;
}

function formatLedgerReason(reason: string, isEs: boolean): string {
  const mapEs: Record<string, string> = {
    pack_purchase: "Compra de pack de créditos",
    subscription_grant: "Recarga mensual ClearCut Pro",
    generation_debit: "Generación en Prompt Studio",
    generation_refund: "Reembolso automático",
    promo_grant: "Créditos promocionales",
    manual_adjustment: "Ajuste de cuenta",
  };
  const mapEn: Record<string, string> = {
    pack_purchase: "Credit pack purchase",
    subscription_grant: "ClearCut Pro monthly refill",
    generation_debit: "Prompt Studio generation",
    generation_refund: "Automatic refund",
    promo_grant: "Promotional credits",
    manual_adjustment: "Account adjustment",
  };
  return (isEs ? mapEs : mapEn)[reason] || reason;
}

export function AccountDashboard({ lang }: AccountDashboardProps) {
  const isEs = lang === "es";
  const router = useRouter();
  const searchParams = useSearchParams();
  const billingSuccess = searchParams.get("billing") === "success";
  const { user, isLoading, isConfigured, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [openingPortal, setOpeningPortal] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);
  const [billingData, setBillingData] = useState<BillingBalanceResponse | null>(
    null
  );
  const [loadingBilling, setLoadingBilling] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoadingBilling(true);

    fetch("/api/billing/balance")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: BillingBalanceResponse | null) => {
        if (active && data) {
          setBillingData(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingBilling(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.push(`/${lang}`);
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  const handleOpenPortal = async () => {
    setPortalError(null);
    setOpeningPortal(true);
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const data = (await res.json()) as { portalUrl?: string; error?: string };
      if (!res.ok || !data.portalUrl) {
        setPortalError(
          data.error ||
            (isEs
              ? "No se pudo abrir el portal de facturación."
              : "Could not open billing portal.")
        );
        return;
      }
      window.open(data.portalUrl, "_blank", "noopener,noreferrer");
    } catch {
      setPortalError(
        isEs
          ? "Error de conexión al abrir el portal."
          : "Network error opening billing portal."
      );
    } finally {
      setOpeningPortal(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 text-sm text-muted-foreground font-accent">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>{isEs ? "Cargando tu cuenta..." : "Loading your account..."}</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-2xl bg-card border border-border p-8 text-center space-y-5 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center mx-auto">
            <UserIcon className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold font-heading text-foreground">
              {isEs ? "Inicia sesión para ver tu cuenta" : "Sign in to view your account"}
            </h1>
            <p className="text-sm text-muted-foreground font-accent leading-relaxed">
              {!isConfigured
                ? isEs
                  ? "Supabase Auth está listo en el código; solo falta configurar NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en tus variables de entorno."
                  : "Supabase Auth is wired in code; add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment variables to activate live sessions."
                : isEs
                ? "Gestiona tu perfil, créditos de Prompt Studio y suscripción desde un solo lugar."
                : "Manage your profile, Prompt Studio credits, and subscription from one place."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href={`/${lang}/login`}
              className="px-5 py-2.5 rounded-full bg-[#0c0e12] hover:bg-primary text-white text-sm font-semibold font-accent transition-all tactile-button"
            >
              {isEs ? "Iniciar sesión" : "Sign in"}
            </Link>
            <Link
              href={`/${lang}/register`}
              className="px-5 py-2.5 rounded-full bg-card hover:bg-muted border border-border text-foreground text-sm font-semibold font-accent transition-colors"
            >
              {isEs ? "Crear cuenta" : "Create account"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayName =
    (user.user_metadata?.full_name as string | undefined) ||
    (user.user_metadata?.name as string | undefined) ||
    user.email?.split("@")[0] ||
    "ClearCut User";

  const providers =
    (user.app_metadata?.providers as string[] | undefined) ||
    (user.app_metadata?.provider ? [String(user.app_metadata.provider)] : ["email"]);

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  const balance = billingData?.balance ?? 0;
  const sub = billingData?.subscription ?? null;
  const hasActiveSub = sub?.status === "active" || sub?.status === "trialing";
  const ledger = billingData?.ledger ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {billingSuccess && (
        <div
          role="status"
          className="rounded-2xl border border-success/35 bg-success/10 px-5 py-3.5 flex items-center gap-3 text-sm text-success font-accent"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>
            {isEs
              ? "¡Pago recibido! Tus créditos se acreditarán automáticamente en unos segundos."
              : "Payment received! Your credits will be added to your wallet in a few seconds."}
          </span>
        </div>
      )}

      {/* Profile Header */}
      <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-2xs">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0c0e12] text-white font-heading font-bold text-lg flex items-center justify-center shrink-0">
            {initials || "CC"}
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-mono uppercase tracking-widest text-primary font-semibold">
              {isEs ? "CUENTA CLEARCUT STUDIO" : "CLEARCUT STUDIO ACCOUNT"}
            </div>
            <h1 className="text-2xl font-bold font-heading text-foreground truncate">
              {displayName}
            </h1>
            <p className="text-sm text-muted-foreground font-accent truncate">
              {user.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={signingOut}
          onClick={handleSignOut}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-border bg-background hover:bg-muted text-foreground text-xs sm:text-sm font-semibold font-accent transition-colors cursor-pointer disabled:opacity-60"
        >
          {signingOut ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <LogOut className="w-4 h-4" />
          )}
          <span>{isEs ? "Cerrar sesión" : "Sign out"}</span>
        </button>
      </div>

      {/* Wallet + Plan + Providers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Credits Card */}
        <div className="rounded-2xl bg-[#0c0e12] text-white border border-[#242936] p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-white/60">
                {isEs ? "Billetera de créditos" : "Credit Wallet"}
              </span>
              {process.env.NEXT_PUBLIC_CREDITS_PURCHASE_ENABLED !== "true" && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[9px] font-mono font-bold uppercase tracking-wider">
                  Experimental
                </span>
              )}
            </div>
            <Coins className="w-4 h-4 text-[#58ceff]" />
          </div>
          <div>
            <div className="text-3xl font-bold font-heading flex items-baseline gap-2">
              {loadingBilling ? (
                <Loader2 className="w-6 h-6 animate-spin text-[#58ceff]" />
              ) : (
                <>
                  <span>{balance.toLocaleString()}</span>
                  <span className="text-xs font-mono text-white/55 font-normal">
                    {isEs ? "créditos" : "credits"}
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-white/65 font-accent mt-1.5">
              {isEs
                ? "Saldo unificado para todos los modelos Cloud AI de Prompt Studio."
                : "Unified balance across all Prompt Studio Cloud AI models."}
            </p>
          </div>
          <Link
            href={`/${lang}/pricing#prompt-studio-plans`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#58ceff] hover:underline font-accent"
          >
            <span>{isEs ? "Comprar créditos o suscribirse" : "Buy credits or subscribe"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Plan Card */}
        <div className="rounded-2xl bg-card border border-border p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
              {isEs ? "Plan actual" : "Current Plan"}
            </span>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="text-xl font-bold font-heading text-foreground">
              {hasActiveSub
                ? "ClearCut Pro"
                : isEs
                ? "Estudio Libre + BYOK"
                : "Free Studio + BYOK"}
            </div>
            <p className="text-xs text-muted-foreground font-accent mt-1 leading-relaxed">
              {hasActiveSub && sub?.current_period_end
                ? isEs
                  ? `Próxima renovación: ${new Date(sub.current_period_end).toLocaleDateString("es-MX")}`
                  : `Next renewal: ${new Date(sub.current_period_end).toLocaleDateString("en-US")}`
                : isEs
                ? "Todas las herramientas locales (0 B) y Prompt Studio con tus propias API keys son gratis."
                : "All local tools (0 B) and Prompt Studio with your own API keys are free."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {hasActiveSub ? (
              <button
                type="button"
                disabled={openingPortal}
                onClick={handleOpenPortal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline font-accent cursor-pointer"
              >
                {openingPortal ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ExternalLink className="w-3.5 h-3.5" />
                )}
                <span>
                  {isEs ? "Administrar suscripción" : "Manage subscription"}
                </span>
              </button>
            ) : (
              <Link
                href={`/${lang}/?tool=ai-image-streamer`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline font-accent"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>{isEs ? "Abrir Prompt Studio" : "Open Prompt Studio"}</span>
              </Link>
            )}
          </div>
          {portalError && (
            <p className="text-xs text-destructive font-accent">{portalError}</p>
          )}
        </div>

        {/* Linked Providers Card */}
        <div className="rounded-2xl bg-card border border-border p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
              {isEs ? "Accesos vinculados" : "Linked Sign-In"}
            </span>
            <ShieldCheck className="w-4 h-4 text-success" />
          </div>
          <div className="flex flex-wrap gap-2">
            {providers.map((provider) => (
              <span
                key={provider}
                className="px-3 py-1 rounded-full bg-muted border border-border text-xs font-mono font-semibold text-foreground capitalize"
              >
                {provider === "azure" ? "Microsoft" : provider}
              </span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground font-accent">
            {isEs
              ? "Sesión protegida mediante cookies HttpOnly con Supabase Auth."
              : "Session protected via HttpOnly cookies with Supabase Auth."}
          </p>
        </div>
      </div>

      {/* Recent Credit Ledger */}
      <div className="rounded-2xl bg-card border border-border p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="w-4 h-4 text-primary" />
            <h2 className="text-base font-bold font-heading text-foreground">
              {isEs ? "Historial reciente de créditos" : "Recent credit activity"}
            </h2>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground">
            {isEs ? "Libro mayor verificable" : "Verifiable ledger"}
          </span>
        </div>

        {ledger.length === 0 ? (
          <p className="text-xs sm:text-sm text-muted-foreground font-accent py-4 text-center">
            {isEs
              ? "Aún no tienes movimientos de créditos. Puedes seguir usando las herramientas locales o BYOK gratis, o recargar créditos cuando quieras."
              : "No credit activity yet. Keep using local tools or BYOK for free, or top up credits whenever you need."}
          </p>
        ) : (
          <div className="divide-y divide-border">
            {ledger.map((item) => (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm font-accent"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-foreground truncate">
                    {formatLedgerReason(item.reason, isEs)}
                    {item.model_id ? ` · ${item.model_id}` : ""}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground">
                    {new Date(item.created_at).toLocaleString(
                      isEs ? "es-MX" : "en-US"
                    )}
                  </div>
                </div>
                <span
                  className={`font-mono font-bold shrink-0 ${
                    item.delta > 0 ? "text-success" : "text-foreground"
                  }`}
                >
                  {item.delta > 0 ? `+${item.delta}` : item.delta}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
