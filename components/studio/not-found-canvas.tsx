"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Eraser,
  Minimize2,
  ShieldCheck,
  Sparkles,
  Home,
  Search,
} from "lucide-react";
import { ClearCutLogo } from "@/components/studio/clearcut-logo";

interface NotFoundCanvasProps {
  defaultLang?: string;
}

export function NotFoundCanvas({ defaultLang = "es" }: NotFoundCanvasProps) {
  const pathname = usePathname();
  const router = useRouter();
  // The 404 page is prerendered without knowing the URL, so detect the language after hydration
  const [isHydrated, setIsHydrated] = useState(false);
  useEffect(() => setIsHydrated(true), []);
  const detectedLang = !isHydrated
    ? defaultLang
    : pathname?.startsWith("/en")
    ? "en"
    : pathname?.startsWith("/es")
    ? "es"
    : defaultLang;
  const isEs = detectedLang === "es";

  const [coords, setCoords] = useState({ x: 404, y: 0, active: false });
  const [loupe, setLoupe] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setCoords({ x, y, active: true });
  };

  const handleLensMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(16, Math.min(84, ((e.clientY - rect.top) / rect.height) * 100));
    setLoupe({ x, y, active: true });
  };

  const quickTools = [
    {
      slug: "background-remover",
      icon: Eraser,
      code: "01",
      title: isEs ? "Eliminar Fondo IA" : "AI Background Remover",
      tag: "0 B LOCAL",
    },
    {
      slug: "image-optimizer",
      icon: Minimize2,
      code: "02",
      title: isEs ? "Optimizador AVIF/WebP" : "WASM Image Optimizer",
      tag: "WASM",
    },
    {
      slug: "exif-stripper",
      icon: ShieldCheck,
      code: "03",
      title: isEs ? "Limpiador EXIF" : "EXIF Sanitizer",
      tag: "PRIVACY",
    },
    {
      slug: "ai-image-streamer",
      icon: Sparkles,
      code: "07",
      title: "Latent",
      tag: "CLOUD AI",
    },
  ];

  return (
    <div className="min-h-screen bg-background studio-grid flex flex-col justify-between selection:bg-primary/20">
      {/* Top Minimal Architectural Bar */}
      <header className="w-full border-b border-border bg-[#f4f3ef]/85 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <Link
            href={`/${detectedLang}`}
            aria-label="ClearCut Studio"
            className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ClearCutLogo variant="full" theme="light" className="h-8 sm:h-9 w-auto" />
          </Link>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] animate-pulse" />
              <span>ERR // HTTP 404</span>
            </span>
            <Link
              href={`/${detectedLang}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0c0e12] hover:bg-primary text-white font-semibold font-accent transition-colors"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "Inicio" : "Home"}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Optical Viewfinder 404 Stage */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="w-full max-w-5xl space-y-6">
          {/* Interactive Darkroom Optical Frame */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
            className="relative rounded-3xl bg-[#0c0e12] text-white border border-[#242936] overflow-hidden shadow-[0_32px_90px_-32px_rgba(12,14,18,0.6)]"
          >
            {/* Precision Optical Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            {/* Dynamic Optical Glow following cursor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-96 h-96 rounded-full bg-primary/25 blur-3xl transition-all duration-300 ease-out"
              style={{
                left: coords.active ? `calc(${coords.x}% - 12rem)` : "calc(75% - 12rem)",
                top: coords.active ? `calc(${coords.y}% - 12rem)` : "calc(20% - 12rem)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#ff4d00]/15 blur-3xl"
            />

            {/* Viewfinder Corner Crop Marks */}
            <div aria-hidden="true" className="pointer-events-none absolute top-5 left-5 w-5 h-5 border-t-2 border-l-2 border-white/30" />
            <div aria-hidden="true" className="pointer-events-none absolute top-5 right-5 w-5 h-5 border-t-2 border-r-2 border-white/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 w-5 h-5 border-b-2 border-l-2 border-white/30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 w-5 h-5 border-b-2 border-r-2 border-white/30" />

            {/* Top Optical HUD Strip */}
            <div className="relative z-10 px-6 sm:px-10 pt-7 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-white/60">
              <div className="flex items-center gap-2.5">
                <Compass className="w-3.5 h-3.5 text-[#58ceff]" aria-hidden="true" />
                <span className="uppercase tracking-[0.18em]">
                  {isEs
                    ? "OPTICAL BENCH // FOTOGRAMA NO ENCONTRADO"
                    : "OPTICAL BENCH // FRAME NOT FOUND"}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span>
                  X:{String(coords.x).padStart(3, "0")} · Y:{String(coords.y).padStart(3, "0")}
                </span>
                <span className="text-[#ff6e30] font-semibold">404_MISSING_ROUTE</span>
              </div>
            </div>

            {/* Center Split Composition */}
            <div className="relative z-10 px-6 sm:px-10 py-10 sm:py-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Sculptural Checkerboard 404 Cutout */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div
                  onMouseMove={handleLensMove}
                  onMouseLeave={() => setLoupe((l) => ({ ...l, active: false }))}
                  className="relative w-full max-w-[320px] aspect-[4/3] rounded-2xl border border-white/15 checkerboard-dark flex flex-col items-center justify-center overflow-hidden p-6 cursor-crosshair"
                >
                  {/* Dynamic Crosshair Lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#58ceff]/60 to-transparent transition-[top] duration-150 ease-out"
                    style={{ top: loupe.active ? `${loupe.y}%` : "50%" }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-[#58ceff]/45 to-transparent transition-[left] duration-150 ease-out"
                    style={{ left: loupe.active ? `${loupe.x}%` : "50%" }}
                  />

                  {/* Separated 4 0 4 Optical Numerals */}
                  <span className="relative font-heading font-extrabold text-[76px] sm:text-[88px] leading-none tracking-[0.16em] pl-[0.16em] bg-gradient-to-b from-white via-white to-[#58ceff] bg-clip-text text-transparent select-none">
                    404
                  </span>

                  {/* Interactive / Auto-Inspecting Optical Loupe */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute z-20 flex items-center justify-center w-12 h-12 rounded-full bg-[#58ceff]/15 border border-[#58ceff]/80 backdrop-blur-[1.5px] shadow-[0_0_28px_rgba(88,206,255,0.45)] ${
                      loupe.active
                        ? "transition-all duration-100 ease-out -translate-x-1/2 -translate-y-1/2 scale-105"
                        : "left-1/2 top-1/2 animate-loupe-inspect"
                    }`}
                    style={
                      loupe.active
                        ? { left: `${loupe.x}%`, top: `${loupe.y}%` }
                        : undefined
                    }
                  >
                    <Search className="w-5 h-5 text-[#9adfff] drop-shadow" strokeWidth={2.2} />
                  </div>

                  <span className="relative z-10 mt-3 px-2.5 py-0.5 rounded-full bg-[#0c0e12]/90 border border-white/15 font-mono text-[10px] tracking-widest uppercase text-[#58ceff]">
                    {loupe.active
                      ? isEs
                        ? "INSPECCIONANDO CAPA..."
                        : "INSPECTING LAYER..."
                      : isEs
                      ? "TRANSPARENCIA VACÍA"
                      : "EMPTY ALPHA LAYER"}
                  </span>
                </div>

                {isHydrated && pathname && (
                  <div className="mt-3 max-w-full px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-white/55 truncate">
                    {pathname}
                  </div>
                )}
              </div>

              {/* Right: Editorial Copy + Primary Actions */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/35 font-mono text-[11px] text-[#9adfff]">
                    <span>{isEs ? "CAPA NO ENCONTRADA" : "LAYER NOT FOUND"}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading tracking-tight leading-[1.08] text-white">
                    {isEs
                      ? "Recortamos el fondo… pero esta página no existe."
                      : "We removed the background… but this page isn't here."}
                  </h1>
                  <p className="text-sm sm:text-base text-white/70 font-accent leading-relaxed max-w-xl mx-auto lg:mx-0">
                    {isEs
                      ? "El enlace puede haber cambiado, expirado o tener un error tipográfico. Vuelve al estudio principal o abre directamente una de nuestras herramientas locales."
                      : "The link may have moved, expired, or been mistyped. Head back to the main studio or jump straight into one of our local tools."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <Link
                    href={`/${detectedLang}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold font-accent transition-all shadow-[0_12px_30px_-10px_rgba(30,64,255,0.65)]"
                  >
                    <span>{isEs ? "Volver a ClearCut Studio" : "Back to ClearCut Studio"}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => router.back()}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-semibold font-accent transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{isEs ? "Página anterior" : "Go back"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Launch Studio Instruments Dock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {quickTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.slug}
                  href={`/${detectedLang}/?tool=${tool.slug}`}
                  className="group rounded-2xl bg-card hover:bg-card-hover border border-border hover:border-primary/40 p-4 flex items-center gap-3.5 transition-all shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0c0e12] group-hover:bg-primary text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-primary">
                        {tool.code} // {tool.tag}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    </div>
                    <div className="text-sm font-bold font-heading text-foreground truncate">
                      {tool.title}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      {/* Subtle Footer Telemetry */}
      <footer className="py-5 px-4 text-center font-mono text-[11px] text-muted-foreground">
        CLEARCUT STUDIO // LOCAL-FIRST WEB SUITE · 0 BYTES UPLOADED
      </footer>
    </div>
  );
}
