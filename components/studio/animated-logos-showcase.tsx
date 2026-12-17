"use client";

import React, { useState } from "react";
import Link from "next/link";
import JSZip from "jszip";
import {
  Download,
  RotateCcw,
  Sparkles,
  ArrowRight,
  FolderArchive,
  Play,
} from "lucide-react";

type AnimatedBrandId = "studio" | "photo" | "docs" | "media" | "design" | "dev";

interface AnimatedBrandMeta {
  id: AnimatedBrandId;
  code: string;
  short: string;
  full: string;
  folder: string;
  filePrefix: string;
  motionEs: string;
  motionEn: string;
}

const ANIMATED_BRANDS: AnimatedBrandMeta[] = [
  {
    id: "studio",
    code: "00",
    short: "Studio",
    full: "ClearCut Studio",
    folder: "CCut Studio",
    filePrefix: "clearcut-logo",
    motionEs: "Brocha recorriendo el arco C en tiempo real + 7 estrellitas + caligrafía vectorial.",
    motionEn: "Paintbrush sweeping the C arc in real time + 7 sparkles + vector calligraphy.",
  },
  {
    id: "photo",
    code: "01",
    short: "Photo",
    full: "ClearCut Photo",
    folder: "CCut Photo",
    filePrefix: "clearcut-photo",
    motionEs: "Enfoque óptico del lente + flash de obturador + estela de luz larga exposición.",
    motionEn: "Optical lens focus lock + shutter flash + long-exposure light trail.",
  },
  {
    id: "docs",
    code: "02",
    short: "Docs",
    full: "ClearCut Docs",
    folder: "CCut Docs",
    filePrefix: "clearcut-docs",
    motionEs: "Despliegue de hoja doblada + barrido de escáner esmeralda + escritura de líneas.",
    motionEn: "Folded sheet reveal + emerald optical scanner sweep + live line typesetting.",
  },
  {
    id: "media",
    code: "03",
    short: "Media",
    full: "ClearCut Media",
    folder: "CCut Media",
    filePrefix: "clearcut-media",
    motionEs: "Perforaciones de cinta en secuencia + pulso del botón Play + onda cinética.",
    motionEn: "Sequential film sprocket lights + energetic Play pulse + kinetic timeline wave.",
  },
  {
    id: "design",
    code: "04",
    short: "Design",
    full: "ClearCut Design",
    folder: "CCut Design",
    filePrefix: "clearcut-design",
    motionEs: "Plumilla Bézier trazando la curva violeta hasta acoplar su cabezal al arco.",
    motionEn: "Bézier pen nib drawing the violet curve until its dark collar locks onto the bevel.",
  },
  {
    id: "dev",
    code: "05",
    short: "Dev",
    full: "ClearCut Dev",
    folder: "CCut Dev",
    filePrefix: "clearcut-dev",
    motionEs: "Arranque de terminal + escritura en vivo de </> + flujo de compilación cian.",
    motionEn: "Terminal chip boot + live </> typing + cyan compilation stream.",
  },
];

const ANIMATED_VARIANTS = [
  {
    id: "full-light",
    suffix: "-animated.svg",
    isIcon: false,
    dark: false,
    surface: "bg-card border-border",
    titleEs: "Principal · Fondo Claro",
    titleEn: "Primary · Light Surface",
    spec: "460 × 128 · Animated SVG",
  },
  {
    id: "full-dark",
    suffix: "-animated-dark.svg",
    isIcon: false,
    dark: true,
    surface: "bg-darkroom border-white/10",
    titleEs: "Principal · Darkroom",
    titleEn: "Primary · Darkroom",
    spec: "460 × 128 · Darkroom SVG",
  },
  {
    id: "icon-color",
    suffix: "-icon-animated.svg",
    isIcon: true,
    dark: false,
    surface: "bg-card border-border",
    titleEs: "Isotipo · Sin Texto",
    titleEn: "Isotype · Mark Only",
    spec: "128 × 128 · Standalone SVG",
  },
  {
    id: "mono-dark",
    suffix: "-animated-mono-dark.svg",
    isIcon: false,
    dark: false,
    surface: "bg-white border-border",
    titleEs: "Monocromático Negro",
    titleEn: "Monochrome Black",
    spec: "460 × 128 · 1-Ink #0C0E12",
  },
  {
    id: "mono-light",
    suffix: "-animated-mono-light.svg",
    isIcon: false,
    dark: true,
    surface: "bg-darkroom border-white/10",
    titleEs: "Monocromático Blanco",
    titleEn: "Monochrome White",
    spec: "460 × 128 · 1-Ink #FFFFFF",
  },
  {
    id: "icon-mono-dark",
    suffix: "-icon-animated-mono-dark.svg",
    isIcon: true,
    dark: false,
    surface: "bg-white border-border",
    titleEs: "Isotipo · Monocromático",
    titleEn: "Isotype · Monochrome",
    spec: "128 × 128 · 1-Ink SVG",
  },
] as const;

function buildAnimatedUrl(brand: AnimatedBrandMeta, suffix: string) {
  return `/logos/animated-logos/${encodeURIComponent(brand.folder)}/${brand.filePrefix}${suffix}`;
}

async function downloadAnimatedZip(brands: AnimatedBrandMeta[], zipFilename: string) {
  const zip = new JSZip();
  for (const brand of brands) {
    const folder = zip.folder(brand.folder);
    if (!folder) continue;
    await Promise.all(
      ANIMATED_VARIANTS.map(async (v) => {
        const url = buildAnimatedUrl(brand, v.suffix);
        const res = await fetch(url);
        if (!res.ok) return;
        const text = await res.text();
        folder.file(`${brand.filePrefix}${v.suffix}`, text);
      })
    );
  }
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = zipFilename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Compact Motion Identity teaser card rendered inside /[lang]/brand
 */
export function AnimatedLogosTeaser({ lang = "es" }: { lang?: string }) {
  const isEs = lang === "es";
  const [replayKey, setReplayKey] = useState(1);
  const [zipping, setZipping] = useState(false);

  const handleDownloadAll = async () => {
    setZipping(true);
    try {
      await downloadAnimatedZip(ANIMATED_BRANDS, "clearcut-animated-logos-pack.zip");
    } finally {
      setZipping(false);
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-soft">
      <div className="grid lg:grid-cols-12 items-stretch">
        {/* Left: Live Animated ClearCut Studio Preview */}
        <div className="lg:col-span-6 p-8 sm:p-10 bg-[#f4f3ef] studio-grid border-b lg:border-b-0 lg:border-r border-border flex flex-col items-center justify-center relative min-h-[230px]">
          <span className="absolute top-4 left-5 font-mono text-[10px] font-bold uppercase tracking-widest text-foreground/45">
            MOTION SVG // ZERO-JS
          </span>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="absolute top-3.5 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card/90 hover:bg-foreground hover:text-white border border-border text-[11px] font-mono font-semibold text-foreground transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>{isEs ? "Repetir" : "Replay"}</span>
          </button>

          <img
            key={replayKey}
            src={`/logos/animated-logos/CCut%20Studio/clearcut-logo-animated.svg?r=${replayKey}`}
            alt="ClearCut Studio Animated Logo"
            className="h-16 sm:h-20 w-auto max-w-full"
          />
        </div>

        {/* Right: Details & Actions */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "IDENTIDAD EN MOVIMIENTO · 36 SVGS" : "MOTION IDENTITY · 36 SVGS"}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground tracking-tight">
              {isEs
                ? "Logotipos animados nativos en SVG"
                : "Native animated SVG logomarks"}
            </h3>
            <p className="text-sm text-muted-foreground font-accent leading-relaxed">
              {isEs
                ? "Cada disciplina tiene su propia coreografía vectorial sin JavaScript (brocha pintando, enfoque de lente, escáner, cinta de cine, plumilla Bézier y terminal). Incluye las 6 variantes oficiales de cada marca."
                : "Each discipline features its own zero-JavaScript vector choreography (paintbrush, camera shutter, optical scanner, film reel, Bézier nib, and code terminal) across all 6 official variants."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/${lang}/brand/animated`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground hover:bg-foreground/90 text-white text-xs font-mono font-semibold transition-colors"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "Ver todos los logos animados" : "Explore all animated logos"}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={zipping}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-muted/50 hover:bg-muted text-foreground text-xs font-mono font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <FolderArchive className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>
                {zipping
                  ? isEs
                    ? "Empaquetando..."
                    : "Packaging..."
                  : isEs
                  ? "Descargar Pack ZIP (36)"
                  : "Download ZIP Pack (36)"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Full interactive gallery rendered inside /[lang]/brand/animated
 */
export function AnimatedLogosGallery({ lang = "es" }: { lang?: string }) {
  const isEs = lang === "es";
  const [selectedId, setSelectedId] = useState<AnimatedBrandId>("studio");
  const [globalReplay, setGlobalReplay] = useState(1);
  const [cardReplays, setCardReplays] = useState<Record<string, number>>({});
  const [zippingAll, setZippingAll] = useState(false);
  const [zippingOne, setZippingOne] = useState(false);

  const activeBrand =
    ANIMATED_BRANDS.find((b) => b.id === selectedId) ?? ANIMATED_BRANDS[0];

  const handleDownloadAll = async () => {
    setZippingAll(true);
    try {
      await downloadAnimatedZip(ANIMATED_BRANDS, "clearcut-animated-logos-pack.zip");
    } finally {
      setZippingAll(false);
    }
  };

  const handleDownloadBrand = async () => {
    setZippingOne(true);
    try {
      await downloadAnimatedZip(
        [activeBrand],
        `${activeBrand.filePrefix}-animated-pack.zip`
      );
    } finally {
      setZippingOne(false);
    }
  };

  const replayCard = (variantId: string) => {
    setCardReplays((prev) => ({
      ...prev,
      [`${selectedId}-${variantId}`]: (prev[`${selectedId}-${variantId}`] ?? 0) + 1,
    }));
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar: Brand Selector + Replay + ZIP Downloads */}
      <div className="rounded-3xl border border-border bg-card p-5 sm:p-6 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label={isEs ? "Seleccionar disciplina" : "Select discipline"}
          >
            {ANIMATED_BRANDS.map((b) => {
              const active = b.id === selectedId;
              return (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedId(b.id);
                    setGlobalReplay((k) => k + 1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer border ${
                    active
                      ? "bg-foreground text-white border-foreground"
                      : "bg-muted/40 text-muted-foreground border-border hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span className={active ? "text-white/60" : "text-muted-foreground/60"}>
                    {b.code}
                  </span>
                  <span>{b.short}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setGlobalReplay((k) => k + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-muted/50 hover:bg-muted text-xs font-mono font-semibold text-foreground transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "Repetir las 6" : "Replay all 6"}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadBrand}
              disabled={zippingOne}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-foreground hover:bg-foreground/90 text-white text-xs font-mono font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {zippingOne
                  ? "..."
                  : isEs
                  ? `ZIP ${activeBrand.short} (6)`
                  : `ZIP ${activeBrand.short} (6)`}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={zippingAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-mono font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <FolderArchive className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {zippingAll
                  ? isEs
                    ? "Empaquetando..."
                    : "Packaging..."
                  : isEs
                  ? "Descargar Carpeta Completa (36)"
                  : "Download Full Pack (36)"}
              </span>
            </button>
          </div>
        </div>

        {/* Active Choreography Description */}
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              {`${activeBrand.code} // ${activeBrand.full.toUpperCase()}`}
            </span>
            <p className="text-sm text-muted-foreground font-accent mt-0.5">
              {isEs ? activeBrand.motionEs : activeBrand.motionEn}
            </p>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground shrink-0">
            {`public/logos/animated-logos/${activeBrand.folder}/`}
          </span>
        </div>
      </div>

      {/* 6 Animated Variant Cards for Active Identity */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ANIMATED_VARIANTS.map((v) => {
          const cardKey = `${selectedId}-${v.id}-${globalReplay}-${cardReplays[`${selectedId}-${v.id}`] ?? 0}`;
          const url = buildAnimatedUrl(activeBrand, v.suffix);
          const filename = `${activeBrand.filePrefix}${v.suffix}`;
          return (
            <div
              key={`${selectedId}-${v.id}`}
              className={`p-6 rounded-3xl border flex flex-col justify-between gap-6 min-h-[220px] ${v.surface}`}
            >
              <div className="flex-1 flex items-center justify-center py-4 relative">
                <button
                  type="button"
                  onClick={() => replayCard(v.id)}
                  title={isEs ? "Repetir animación" : "Replay animation"}
                  aria-label={isEs ? "Repetir animación" : "Replay animation"}
                  className={`absolute top-0 right-0 p-1.5 rounded-full border transition-colors cursor-pointer ${
                    v.dark
                      ? "bg-white/10 border-white/15 text-white/80 hover:bg-white hover:text-darkroom"
                      : "bg-muted/70 border-border text-muted-foreground hover:bg-foreground hover:text-white"
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <img
                  key={cardKey}
                  src={`${url}?r=${cardKey}`}
                  alt={`${activeBrand.full} ${isEs ? v.titleEs : v.titleEn}`}
                  className={v.isIcon ? "h-20 w-20" : "h-12 w-auto max-w-full"}
                />
              </div>

              <div
                className={`pt-4 border-t flex items-center justify-between gap-2 ${
                  v.dark ? "border-white/10" : "border-border/70"
                }`}
              >
                <div className="min-w-0">
                  <p
                    className={`text-xs font-heading font-bold truncate ${
                      v.dark ? "text-white" : "text-foreground"
                    }`}
                  >
                    {isEs ? v.titleEs : v.titleEn}
                  </p>
                  <p
                    className={`font-mono text-[10px] truncate mt-0.5 ${
                      v.dark ? "text-slate-400" : "text-muted-foreground"
                    }`}
                  >
                    {v.spec}
                  </p>
                </div>

                <a
                  href={url}
                  download={filename}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold transition-colors shrink-0 ${
                    v.dark
                      ? "bg-white/10 hover:bg-white hover:text-darkroom text-white"
                      : "bg-muted hover:bg-foreground hover:text-white text-foreground"
                  }`}
                >
                  <Download className="w-3 h-3" aria-hidden="true" />
                  <span>SVG</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
