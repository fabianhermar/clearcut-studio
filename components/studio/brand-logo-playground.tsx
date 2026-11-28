"use client";

import React, { useState, useRef } from "react";
import {
  ClearCutLogo,
  type ClearCutLogoTheme,
  type ClearCutLogoVariant,
} from "@/components/studio/clearcut-logo";
import {
  Download,
  Copy,
  Check,
  Grid3X3,
  Maximize2,
  Image as ImageIcon,
  FileCode2,
} from "lucide-react";

type SurfacePreset = "paper" | "white" | "darkroom" | "checker" | "cobalt";

const SURFACE_CLASSES: Record<SurfacePreset, string> = {
  paper: "bg-[#f4f3ef] studio-grid",
  white: "bg-white",
  darkroom: "bg-darkroom darkroom-grid",
  checker: "checkerboard",
  cobalt: "bg-[#1e40ff]",
};

const DOWNLOAD_ASSETS = [
  {
    id: "full-light",
    file: "/logos/clearcut-logo.svg",
    filename: "clearcut-logo.svg",
    variant: "full" as ClearCutLogoVariant,
    theme: "light" as ClearCutLogoTheme,
    surface: "bg-card border-border",
    titleEs: "Principal · Fondo Claro",
    titleEn: "Primary · Light Surface",
    spec: "460 × 128 · Full Color SVG",
  },
  {
    id: "full-dark",
    file: "/logos/clearcut-logo-dark.svg",
    filename: "clearcut-logo-dark.svg",
    variant: "full" as ClearCutLogoVariant,
    theme: "dark" as ClearCutLogoTheme,
    surface: "bg-darkroom border-white/10",
    titleEs: "Principal · Darkroom",
    titleEn: "Primary · Darkroom",
    spec: "460 × 128 · Darkroom SVG",
    dark: true,
  },
  {
    id: "icon",
    file: "/logos/clearcut-icon.svg",
    filename: "clearcut-icon.svg",
    variant: "icon" as ClearCutLogoVariant,
    theme: "light" as ClearCutLogoTheme,
    surface: "bg-card border-border",
    titleEs: "Isotipo · App & Favicon",
    titleEn: "Isotype · App & Favicon",
    spec: "128 × 128 · Standalone SVG",
  },
  {
    id: "mono-dark",
    file: "/logos/clearcut-logo-mono-dark.svg",
    filename: "clearcut-logo-mono-dark.svg",
    variant: "full" as ClearCutLogoVariant,
    theme: "mono-dark" as ClearCutLogoTheme,
    surface: "bg-card border-border",
    titleEs: "Monocromático Obsidian",
    titleEn: "Monochrome Obsidian",
    spec: "460 × 128 · 1-Ink #0C0E12",
  },
  {
    id: "mono-light",
    file: "/logos/clearcut-logo-mono-light.svg",
    filename: "clearcut-logo-mono-light.svg",
    variant: "full" as ClearCutLogoVariant,
    theme: "mono-light" as ClearCutLogoTheme,
    surface: "bg-darkroom border-white/10",
    titleEs: "Monocromático Blanco",
    titleEn: "Monochrome White",
    spec: "460 × 128 · 1-Ink #FFFFFF",
    dark: true,
  },
];

export function BrandLogoPlayground({ lang = "es" }: { lang?: string }) {
  const isEs = lang === "es";
  const [variant, setVariant] = useState<ClearCutLogoVariant>("full");
  const [theme, setTheme] = useState<ClearCutLogoTheme>("light");
  const [surface, setSurface] = useState<SurfacePreset>("paper");
  const [showGrid, setShowGrid] = useState(true);
  const [heightPx, setHeightPx] = useState(72);
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const isDarkSurface = surface === "darkroom" || surface === "cobalt";

  const handleSurfaceChange = (next: SurfacePreset) => {
    setSurface(next);
    if (next === "darkroom" || next === "cobalt") {
      if (theme === "light") setTheme("dark");
      if (theme === "mono-dark") setTheme("mono-light");
    } else {
      if (theme === "dark") setTheme("light");
      if (theme === "mono-light") setTheme("mono-dark");
    }
  };

  const getSerializedSvg = (): string | null => {
    const svgEl = stageRef.current?.querySelector("svg");
    if (!svgEl) return null;
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.removeAttribute("class");
    clone.removeAttribute("style");
    const serializer = new XMLSerializer();
    return serializer.serializeToString(clone);
  };

  const handleCopySvg = async () => {
    const markup = getSerializedSvg();
    if (!markup) return;
    try {
      await navigator.clipboard.writeText(markup);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 1800);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDownloadCurrentSvg = () => {
    const markup = getSerializedSvg();
    if (!markup) return;
    const blob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `clearcut-${variant}-${theme}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng4x = async () => {
    const markup = getSerializedSvg();
    if (!markup) return;
    setExportingPng(true);
    try {
      const dims =
        variant === "icon"
          ? { w: 512, h: 512 }
          : variant === "stacked"
          ? { w: 1120, h: 848 }
          : { w: 1840, h: 512 };
      const img = new Image();
      const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("SVG render error"));
        img.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = dims.w;
      canvas.height = dims.h;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, dims.w, dims.h);
        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `clearcut-${variant}-${theme}-4x.png`;
        a.click();
      }
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Interactive Enterprise Brand Lab */}
      <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-soft">
        {/* Control Bar */}
        <div className="p-4 sm:p-5 border-b border-border bg-muted/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {/* Variant Pills */}
            <div className="inline-flex items-center p-1 rounded-xl bg-card border border-border">
              {(
                [
                  { id: "full", es: "Horizontal", en: "Horizontal" },
                  { id: "icon", es: "Isotipo", en: "Isotype" },
                  { id: "stacked", es: "Apilado", en: "Stacked" },
                ] as const
              ).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariant(v.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    variant === v.id
                      ? "bg-foreground text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isEs ? v.es : v.en}
                </button>
              ))}
            </div>

            {/* Theme Pills */}
            <div className="inline-flex items-center p-1 rounded-xl bg-card border border-border">
              {(
                [
                  { id: "light", es: "Claro", en: "Light" },
                  { id: "dark", es: "Darkroom", en: "Darkroom" },
                  { id: "mono-dark", es: "Mono Dark", en: "Mono Dark" },
                  { id: "mono-light", es: "Mono Light", en: "Mono Light" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    theme === t.id
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isEs ? t.es : t.en}
                </button>
              ))}
            </div>
          </div>

          {/* Surface & Clearspace Toggles */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "paper", color: "#f4f3ef", label: "Paper" },
                  { id: "white", color: "#ffffff", label: "White" },
                  { id: "darkroom", color: "#0c0e12", label: "Darkroom" },
                  { id: "cobalt", color: "#1e40ff", label: "Cobalt" },
                  { id: "checker", color: "transparent", label: "Alpha" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSurfaceChange(s.id)}
                  title={s.label}
                  aria-label={`Surface ${s.label}`}
                  className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                    s.id === "checker" ? "checkerboard" : ""
                  } ${
                    surface === s.id
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-card scale-110 border-primary"
                      : "border-border hover:scale-105"
                  }`}
                  style={s.id !== "checker" ? { backgroundColor: s.color } : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGrid((g) => !g)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition-colors cursor-pointer ${
                showGrid
                  ? "bg-foreground text-white border-foreground"
                  : "bg-card text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "Retícula 1x" : "1x Clearspace"}</span>
            </button>
          </div>
        </div>

        {/* Live Optical Viewport */}
        <div
          className={`relative min-h-[300px] sm:min-h-[340px] flex items-center justify-center p-8 sm:p-14 transition-colors duration-200 overflow-hidden ${SURFACE_CLASSES[surface]}`}
        >
          {/* Corner Telemetry */}
          <div
            className={`absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest ${
              isDarkSurface ? "text-white/45" : "text-foreground/45"
            }`}
          >
            {`LIVE VIEWPORT // ${variant.toUpperCase()} · ${theme.toUpperCase()}`}
          </div>
          <div
            className={`absolute top-4 right-4 font-mono text-[10px] uppercase tracking-widest tabular-nums ${
              isDarkSurface ? "text-white/45" : "text-foreground/45"
            }`}
          >
            {`H: ${heightPx}px · VECTOR <PATH>`}
          </div>

          {/* Logo Container with Optional Clearspace Construction Guides */}
          <div className="relative inline-flex items-center justify-center max-w-full">
            {showGrid && (
              <>
                {/* Outer 1x Clearspace Box */}
                <div
                  className={`absolute -inset-6 sm:-inset-8 border border-dashed pointer-events-none ${
                    isDarkSurface ? "border-sky-400/45" : "border-primary/45"
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute -top-5 left-0 font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                      isDarkSurface
                        ? "bg-sky-400/15 text-sky-300"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    1x SAFE ZONE
                  </span>
                </div>
                {/* Tight Bounding Box */}
                <div
                  className={`absolute inset-0 border pointer-events-none ${
                    isDarkSurface ? "border-white/20" : "border-foreground/20"
                  }`}
                  aria-hidden="true"
                />
                {/* Crosshair Centerlines */}
                <div
                  className={`absolute left-1/2 -top-10 -bottom-10 w-px pointer-events-none ${
                    isDarkSurface ? "bg-sky-400/20" : "bg-primary/20"
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`absolute top-1/2 -left-10 -right-10 h-px pointer-events-none ${
                    isDarkSurface ? "bg-sky-400/20" : "bg-primary/20"
                  }`}
                  aria-hidden="true"
                />
              </>
            )}

            <div ref={stageRef} className="brand-lab-stage max-w-full flex items-center justify-center">
              <ClearCutLogo
                variant={variant}
                theme={theme}
                className="w-auto max-w-full transition-all duration-150"
                // Controlled optical scale via inline style
              />
              <style>{`
                .brand-lab-stage svg { height: ${
                  variant === "stacked" ? Math.round(heightPx * 1.45) : heightPx
                }px; max-width: 100%; }
              `}</style>
            </div>
          </div>
          {/* Apply height reliably via wrapper class */}
          <div className="sr-only" />
        </div>

        {/* Bottom Export & Scale Bar */}
        <div className="p-4 sm:p-5 border-t border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-xs">
            <Maximize2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
            <label htmlFor="brand-scale-slider" className="font-mono text-[11px] text-muted-foreground shrink-0">
              {isEs ? "Escala" : "Scale"}
            </label>
            <input
              id="brand-scale-slider"
              type="range"
              min={32}
              max={112}
              step={4}
              value={heightPx}
              onChange={(e) => setHeightPx(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <span className="font-mono text-[11px] font-semibold text-foreground tabular-nums w-11 text-right">
              {heightPx}px
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySvg}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-muted/50 hover:bg-muted text-xs font-mono font-semibold text-foreground transition-colors cursor-pointer"
            >
              {copiedSvg ? (
                <>
                  <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                  <span className="text-success">{isEs ? "SVG copiado" : "SVG copied"}</span>
                </>
              ) : (
                <>
                  <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEs ? "Copiar código SVG" : "Copy SVG code"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadCurrentSvg}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-foreground hover:bg-foreground/90 text-white text-xs font-mono font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "Descargar SVG" : "Download SVG"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng4x}
              disabled={exportingPng}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-mono font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{exportingPng ? "..." : "PNG 4×"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Complete Official Asset Matrix */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOWNLOAD_ASSETS.map((asset) => (
          <div
            key={asset.id}
            className={`p-6 rounded-2xl border flex flex-col justify-between gap-6 min-h-[185px] ${asset.surface}`}
          >
            <div className="flex-1 flex items-center justify-center py-2">
              <ClearCutLogo
                variant={asset.variant}
                theme={asset.theme}
                className={asset.variant === "icon" ? "h-16 w-16" : "h-11 w-auto max-w-full"}
              />
            </div>
            <div
              className={`pt-4 border-t flex items-center justify-between gap-2 ${
                asset.dark ? "border-white/10" : "border-border/70"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-xs font-heading font-bold truncate ${
                    asset.dark ? "text-white" : "text-foreground"
                  }`}
                >
                  {isEs ? asset.titleEs : asset.titleEn}
                </p>
                <p
                  className={`font-mono text-[10px] truncate mt-0.5 ${
                    asset.dark ? "text-slate-400" : "text-muted-foreground"
                  }`}
                >
                  {asset.spec}
                </p>
              </div>
              <a
                href={asset.file}
                download={asset.filename}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold transition-colors shrink-0 ${
                  asset.dark
                    ? "bg-white/10 hover:bg-white hover:text-darkroom text-white"
                    : "bg-muted hover:bg-foreground hover:text-white text-foreground"
                }`}
              >
                <Download className="w-3 h-3" aria-hidden="true" />
                <span>SVG</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
