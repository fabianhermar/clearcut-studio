"use client";

import { useEffect, useState, useCallback } from "react";
import {
  WifiOff,
  Wifi,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
  Radio,
} from "lucide-react";
import { ClearCutLogo } from "@/components/studio/clearcut-logo";

type ConnectionState = "checking" | "offline" | "reconnecting";

export default function OfflinePage() {
  const [state, setState] = useState<ConnectionState>("checking");
  const [isCheckingRetry, setIsCheckingRetry] = useState(false);
  const [stillOfflineMsg, setStillOfflineMsg] = useState(false);
  const [isEn, setIsEn] = useState(false);
  const [isDevPreview, setIsDevPreview] = useState(false);

  const redirectHome = useCallback(() => {
    window.location.replace("/");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setIsEn(navigator.language?.toLowerCase().startsWith("en") ?? false);

    const previewAllowed =
      process.env.NODE_ENV === "development" &&
      new URLSearchParams(window.location.search).get("preview") === "1";

    if (previewAllowed) {
      setIsDevPreview(true);
      setState("offline");
      return;
    }

    // Never allow visiting /offline directly while online
    if (navigator.onLine) {
      redirectHome();
      return;
    }

    setState("offline");

    const handleOnline = () => {
      setState("reconnecting");
      window.setTimeout(() => {
        redirectHome();
      }, 650);
    };

    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [redirectHome]);

  const handleRetry = async () => {
    if (isCheckingRetry) return;
    setIsCheckingRetry(true);
    setStillOfflineMsg(false);

    try {
      if (navigator.onLine && !isDevPreview) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 3500);
        const res = await fetch("/favicon/site.webmanifest", {
          method: "HEAD",
          cache: "no-store",
          signal: controller.signal,
        });
        window.clearTimeout(timeout);
        if (res.ok) {
          setState("reconnecting");
          window.setTimeout(() => redirectHome(), 500);
          return;
        }
      }
      setStillOfflineMsg(true);
    } catch {
      setStillOfflineMsg(true);
    } finally {
      setIsCheckingRetry(false);
    }
  };

  // Avoid flashing the offline UI while checking or redirecting online users
  if (state === "checking") {
    return <div className="min-h-screen bg-[#f4f3ef]" aria-hidden="true" />;
  }

  const reconnecting = state === "reconnecting";

  return (
    <div className="min-h-screen bg-[#f4f3ef] studio-grid flex flex-col justify-between">
      {/* Minimal Studio Top Bar */}
      <header className="w-full border-b border-border bg-[#f4f3ef]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <ClearCutLogo variant="full" theme="light" className="h-8 w-auto" />

          <div className="flex items-center gap-2">
            {isDevPreview && (
              <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-mono text-[10px] font-semibold uppercase tracking-wider">
                DEV PREVIEW
              </span>
            )}
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[11px] font-semibold tracking-wider uppercase ${
                reconnecting
                  ? "bg-emerald-500/12 border-emerald-600/25 text-emerald-900"
                  : "bg-[#ff4d00]/10 border-[#ff4d00]/30 text-[#b83700]"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  reconnecting
                    ? "bg-emerald-500 animate-ping"
                    : "bg-[#ff4d00] animate-pulse"
                }`}
              />
              <span>
                {reconnecting
                  ? isEn
                    ? "NET // RESTORED"
                    : "RED // RESTAURADA"
                  : isEn
                  ? "NET // OFFLINE"
                  : "RED // SIN CONEXIÓN"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Architectural Card */}
      <section className="flex-1 flex items-center justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-2xl bg-card border border-border rounded-3xl overflow-hidden shadow-medium">
          {/* Darkroom Header Band */}
          <div className="bg-[#0c0e12] text-white px-6 sm:px-9 py-7 sm:py-9 relative overflow-hidden">
            {/* Subtle optical corner grid accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 88% 20%, #1e40ff 0%, transparent 48%), radial-gradient(circle at 12% 95%, #ff4d00 0%, transparent 40%)",
              }}
            />

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                <span>CLEARCUT STUDIO // OFFLINE FALLBACK</span>
                <span className="text-[#ff7a45] hidden sm:inline">
                  {reconnecting ? "STATUS_200_ONLINE" : "ERR_INTERNET_DISCONNECTED"}
                </span>
              </div>

              <div className="flex items-start gap-4 sm:gap-5">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center shrink-0 transition-colors ${
                    reconnecting
                      ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-400"
                      : "bg-[#161a24] border-[#262c3b] text-[#ff4d00]"
                  }`}
                >
                  {reconnecting ? (
                    <Wifi className="w-7 h-7" strokeWidth={1.75} />
                  ) : (
                    <WifiOff className="w-7 h-7" strokeWidth={1.75} />
                  )}
                </div>

                <div className="space-y-1.5 min-w-0">
                  <h1 className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-white">
                    {reconnecting
                      ? isEn
                        ? "Connection restored"
                        : "Conexión restaurada"
                      : isEn
                      ? "You’re currently offline"
                      : "Estás sin conexión"}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-accent">
                    {reconnecting
                      ? isEn
                        ? "Your network is back. Taking you straight back to ClearCut Studio…"
                        : "Tu red volvió. Redirigiéndote automáticamente a ClearCut Studio…"
                      : isEn
                      ? "We couldn’t load this page because your device doesn’t have an active internet connection right now."
                      : "No pudimos cargar esta página porque tu dispositivo no tiene acceso a internet en este momento."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-9 space-y-6 bg-card">
            {/* Two-column studio capabilities strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-border bg-[#faf9f5] p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/12 border border-emerald-600/20 text-emerald-800 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    {isEn ? "Local-first engine" : "Motor 100% local"}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed font-accent">
                    {isEn
                      ? "If you already had a ClearCut Studio tab open, local WASM and ONNX tools keep working on your device."
                      : "Si ya tenías una pestaña de ClearCut abierta, las herramientas locales (WASM/ONNX) siguen funcionando."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-[#faf9f5] p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Radio className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
                    {isEn ? "Auto-reconnect" : "Reconexión automática"}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed font-accent">
                    {isEn
                      ? "Leave this tab open — we’ll detect your connection and reload the studio as soon as you’re back online."
                      : "Deja esta pestaña abierta: detectaremos el regreso de tu red y volveremos al estudio automáticamente."}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                disabled={isCheckingRetry || reconnecting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0c0e12] hover:bg-primary disabled:opacity-60 text-white text-sm font-semibold font-accent transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isCheckingRetry || reconnecting ? "animate-spin" : ""}`}
                />
                <span>
                  {reconnecting
                    ? isEn
                      ? "Returning to studio…"
                      : "Volviendo al estudio…"
                    : isCheckingRetry
                    ? isEn
                      ? "Checking connection…"
                      : "Comprobando conexión…"
                    : isEn
                    ? "Retry connection"
                    : "Reintentar conexión"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => window.history.back()}
                disabled={reconnecting}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-background hover:bg-muted border border-border text-foreground text-sm font-semibold font-accent transition-colors cursor-pointer disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isEn ? "Go back" : "Volver atrás"}</span>
              </button>
            </div>

            {/* Live feedback footer inside card */}
            {stillOfflineMsg && !reconnecting && (
              <div
                role="status"
                className="rounded-xl border border-[#ff4d00]/25 bg-[#ff4d00]/6 px-4 py-2.5 text-xs font-mono text-[#b83700] flex items-center justify-between gap-2"
              >
                <span>
                  {isEn
                    ? "Still no network detected. Waiting for signal…"
                    : "Aún no se detecta conexión. Esperando señal de red…"}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-5 px-4 text-center">
        <p className="text-[11px] font-mono text-muted-foreground tracking-wide">
          CLEARCUT STUDIO · LOCAL-FIRST IMAGE &amp; MEDIA WORKSPACE
        </p>
      </footer>
    </div>
  );
}
