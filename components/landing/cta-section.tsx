"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Lock, Terminal } from "lucide-react";

function PrivacySandboxPlaceholder({ isEs }: { isEs: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full aspect-square min-h-[330px] sm:min-h-[450px] rounded-2xl overflow-hidden bg-[#080a0f] border border-white/10 darkroom-grid flex flex-col items-center justify-center gap-3"
    >
      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center">
        <Lock className="w-5 h-5 text-emerald-400/80" />
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
        {isEs ? "INICIALIZANDO SANDBOX..." : "INITIALIZING SANDBOX..."}
      </span>
    </div>
  );
}

const LazyPrivacySandboxAnimation = dynamic(
  () =>
    import("@/components/landing/privacy-sandbox-animation").then(
      (mod) => mod.PrivacySandboxAnimation
    ),
  {
    ssr: false,
    loading: () => <PrivacySandboxPlaceholder isEs={true} />,
  }
);

function DeferredPrivacySandbox({
  lang,
  ariaLabel,
}: {
  lang: string;
  ariaLabel: string;
}) {
  const isEs = lang === "es";
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "260px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={hostRef} className="w-full">
      {shouldLoad ? (
        <LazyPrivacySandboxAnimation lang={lang} ariaLabel={ariaLabel} />
      ) : (
        <PrivacySandboxPlaceholder isEs={isEs} />
      )}
    </div>
  );
}

interface CtaSectionProps {
  onStartApp: () => void;
  onStartOptimizer?: () => void;
  dict?: any;
  lang?: string;
}

export function CtaSection({ onStartApp, onStartOptimizer, dict, lang }: CtaSectionProps) {
  const isEs = lang === "es" || (!lang && dict?.header?.features !== "Features");
  const t = dict?.cta;

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-darkroom text-darkroom-foreground darkroom-grid border-t border-white/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-white/15 bg-[#12151c] p-8 sm:p-14 lg:p-16 relative overflow-hidden">
          {/* Optical viewfinder corner markers */}
          <span className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/25" aria-hidden="true" />
          <span className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/25" aria-hidden="true" />
          <span className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/25" aria-hidden="true" />
          <span className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/25" aria-hidden="true" />

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4">
                <span>{isEs ? "ESTUDIO LISTO // SESIÓN LOCAL" : "STUDIO READY // LOCAL SESSION"}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-5 font-heading tracking-tight leading-[1.06]">
                {t?.title ||
                  (isEs
                    ? "Tu estudio local está listo para trabajar"
                    : "Your local studio is ready to work")}
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {t?.subtitle ||
                  t?.desc ||
                  (isEs
                    ? "Accede a toda la suite de imagen, diseño, privacidad e IA — y a las nuevas disciplinas en integración — directo en tu navegador, sin registros ni marcas de agua."
                    : "Access the complete suite for images, design, privacy, and AI — plus upcoming disciplines in Studio Lab — right in your browser with zero signups or watermarks.")}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
              <button
                type="button"
                onClick={onStartApp}
                className="w-full sm:w-auto lg:w-full max-w-xs inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-primary hover:bg-primary-hover text-white font-semibold rounded-full transition-all shadow-[0_14px_30px_-10px_rgba(30,64,255,0.85)] cursor-pointer text-sm sm:text-base"
              >
                <span>{t?.button || (isEs ? "Abrir Eliminador de Fondos" : "Open Background Remover")}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              {onStartOptimizer && (
                <button
                  type="button"
                  onClick={onStartOptimizer}
                  className="w-full sm:w-auto lg:w-full max-w-xs inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 font-semibold rounded-full transition-colors cursor-pointer text-sm sm:text-base"
                >
                  <span>{isEs ? "Abrir Optimizador AVIF/WebP" : "Open AVIF/WebP Optimizer"}</span>
                </button>
              )}
              <div className="w-full max-w-xs pt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>{t?.freeNote || (isEs ? "Sin registro · Sin marcas de agua" : "No signup · No watermarks")}</span>
                <span className="text-emerald-400">READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface AboutSectionProps {
  dict?: any;
  lang?: string;
}

export function AboutSection({ dict, lang = "es" }: AboutSectionProps) {
  const isEs = lang === "es";
  const t = dict?.about;

  return (
    <section
      id="about"
      className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-card border-b border-border overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Privacy Manifesto & DevTools Trace */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 min-w-0">
            <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-emerald-700 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {t?.badge || (isEs ? "06 // PRIVACIDAD VERIFICABLE" : "06 // VERIFIABLE PRIVACY")}
              </span>
            </div>

            <h2 className="text-[1.85rem] sm:text-5xl font-bold text-foreground font-heading tracking-tight leading-[1.08] break-words">
              {t?.title || (isEs ? "Tus archivos nunca salen de tu equipo" : "Your files never leave your device")}
            </h2>

            <p className="text-muted-foreground text-sm sm:text-lg leading-relaxed">
              {t?.p1 ||
                (isEs
                  ? "A diferencia de las plataformas en la nube que suben tus fotos, capturas o documentos a servidores de terceros, ClearCut Studio descarga los motores WebAssembly en tu caché local y ejecuta toda la suite dentro de tu navegador."
                  : "Unlike cloud platforms that transmit your raw photos, captures, or documents to third-party servers, ClearCut Studio loads WebAssembly engines into local browser storage and runs the entire suite on your device.")}
            </p>

            {/* DevTools Network Inspector Readout */}
            <div className="rounded-2xl bg-darkroom text-darkroom-foreground border border-white/10 p-3.5 sm:p-5 font-mono text-[10px] sm:text-[11px] space-y-2.5 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-2.5 border-b border-white/10 text-slate-400">
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">DevTools → Network Inspector</span>
                </span>
                <span className="text-emerald-400 font-semibold shrink-0">0 B UPLOADED</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="text-slate-300 break-all sm:break-normal">POST /api/upload-file</span>
                <span className="text-emerald-400 shrink-0">DISABLED // NONE</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="text-slate-300 break-all sm:break-normal">WORKER onnx-wasm-thread</span>
                <span className="text-slate-400 shrink-0">LOCAL MEMORY RAM</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <span className="text-slate-300 break-all sm:break-normal">CANVAS 2d-pixel-buffer</span>
                <span className="text-slate-400 shrink-0">CLIENT SANDBOX</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={`/${lang}/privacy`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors underline underline-offset-4"
              >
                <Lock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  {isEs ? "Leer arquitectura de privacidad y datos" : "Read privacy & data architecture"}
                </span>
              </Link>
            </div>
          </div>

          {/* Right: Obsidian Framed Live Sandbox Plate */}
          <div className="lg:col-span-6 min-w-0">
            <div className="rounded-2xl sm:rounded-3xl bg-darkroom p-2.5 sm:p-4 border border-border shadow-[0_28px_80px_-32px_rgba(12,14,18,0.45)] overflow-hidden">
              <DeferredPrivacySandbox
                lang={lang}
                ariaLabel={
                  t?.imageAlt ||
                  (isEs
                    ? "Arquitectura local y segura en tu navegador"
                    : "Local browser-based secure processing architecture")
                }
              />
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1.5 sm:px-2 pt-3 font-mono text-[10px] sm:text-[11px] text-slate-400">
                <span>LOCAL-FIRST // SANDBOXED RUNTIME</span>
                <span className="text-emerald-400 font-semibold">VERIFIABLE ZERO-UPLOAD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
