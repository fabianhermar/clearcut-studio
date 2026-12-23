"use client";

import React, { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { STUDIO_TOOLS, type ToolSlug } from "@/lib/tools-catalog";
import { ArrowUpRight, Crosshair, MoveHorizontal, Upload, Scan } from "lucide-react";
import {
  LENSES,
  rgbToHex,
  type ActiveLensSlug,
  type FillMode,
  type RatioId,
} from "./hero/hero-constants";
import { HeroDragOverlay } from "./hero/hero-drag-overlay";
import { HeroCartridgeConsole } from "./hero/hero-cartridge-console";
import { AlphaCutoutLens } from "./hero/lenses/alpha-cutout-lens";
import { WasmOptimizerLens } from "./hero/lenses/wasm-optimizer-lens";
import { ExifXrayLens } from "./hero/lenses/exif-xray-lens";
import { AspectFitterLens } from "./hero/lenses/aspect-fitter-lens";
import { ColorimeterLens } from "./hero/lenses/colorimeter-lens";
import { FaviconPwaLens } from "./hero/lenses/favicon-pwa-lens";

interface HeroSectionProps {
  onStartApp: () => void;
  onStartOptimizer: () => void;
  onStartMockupGenerator?: () => void;
  onSelectTool?: (slug: ToolSlug) => void;
  onLaunchToolWithFile?: (slug: ToolSlug, file: File) => void;
  onSelectDemo: (src: string) => void;
  comparisonPos: number;
  setComparisonPos: (pos: number) => void;
  dict?: any;
  lang?: string;
}

export function HeroSection({
  onStartApp,
  onStartOptimizer,
  onSelectTool,
  onLaunchToolWithFile,
  onSelectDemo,
  comparisonPos,
  setComparisonPos,
  lang = "es",
}: HeroSectionProps) {
  const isEs = lang === "es";

  // Active optical instrument state
  const [activeLens, setActiveLens] = useState<ActiveLensSlug>("background-remover");
  const [viewMode, setViewMode] = useState<"loupe" | "split">("loupe");
  const [peeledAlpha, setPeeledAlpha] = useState(false);
  const [shutterTick, setShutterTick] = useState(0);

  // Interactive pointer / loupe position in percentages (0..100)
  const [lensPos, setLensPos] = useState({ x: 52, y: 46 });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  // Lens-specific interactive controls
  const [qualityIdx, setQualityIdx] = useState<number>(1);
  const [aspectRatio, setAspectRatio] = useState<RatioId>("4:5");
  const [fillMode, setFillMode] = useState<FillMode>("blur");
  const [faviconDark, setFaviconDark] = useState(true);

  // Real Canvas Colorimeter state (Lens 05)
  const [liveColor, setLiveColor] = useState({ hex: "#163B66", rgb: "22, 59, 102" });
  const [pinnedSwatches, setPinnedSwatches] = useState<string[]>([
    "#163B66",
    "#3B4E5C",
    "#C8924A",
    "#0C0E12",
  ]);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Global Hero Drag & Drop state
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const samplerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const samplerReadyRef = useRef(false);
  const dragDepthRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const loupeRadius = isCompactViewport ? 64 : 96;
  const loupeDiameter = loupeRadius * 2;

  const currentLensMeta = useMemo(
    () => LENSES.find((l) => l.slug === activeLens) || LENSES[0],
    [activeLens]
  );

  const currentToolInfo = useMemo(
    () => STUDIO_TOOLS.find((t) => t.slug === activeLens) || STUDIO_TOOLS[0],
    [activeLens]
  );
  const currentToolShortName = isEs
    ? currentToolInfo.es.shortName
    : currentToolInfo.en.shortName;

  const launchActiveTool = useCallback(
    (slug: ActiveLensSlug = activeLens) => {
      if (onSelectTool) {
        onSelectTool(slug);
        return;
      }
      if (slug === "image-optimizer") onStartOptimizer();
      else onStartApp();
    },
    [activeLens, onSelectTool, onStartApp, onStartOptimizer]
  );

  const handleIncomingFile = useCallback(
    (file: File | null | undefined) => {
      if (!file || !file.type.startsWith("image/")) return;
      if (onLaunchToolWithFile) {
        onLaunchToolWithFile(activeLens, file);
      } else {
        onSelectDemo(URL.createObjectURL(file));
      }
    },
    [activeLens, onLaunchToolWithFile, onSelectDemo]
  );

  const switchLens = useCallback((slug: ActiveLensSlug) => {
    setActiveLens(slug);
    setPeeledAlpha(false);
    setShutterTick((t) => t + 1);
  }, []);

  // Autonomous subtle optical sweep until user interacts (respects prefers-reduced-motion)
  useEffect(() => {
    if (hasInteracted || peeledAlpha || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let lastFrame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      // Each step re-renders the hero: ~30fps is enough for a slow sweep
      if (now - lastFrame < 32) return;
      lastFrame = now;
      const elapsed = (now - start) / 1000;
      setLensPos({
        x: 50 + Math.sin(elapsed * 0.72) * 24,
        y: 46 + Math.cos(elapsed * 0.96) * 14,
      });
    };

    // Pause while the hero is scrolled out of view
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(rafId);
      if (entry.isIntersecting) rafId = requestAnimationFrame(tick);
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [hasInteracted, peeledAlpha]);

  // Load local image into offscreen canvas for REAL pixel sampling in Lens 05
  useEffect(() => {
    if (activeLens !== "gradient-extractor" || samplerReadyRef.current) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 320;
      canvas.height = 220;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvas.width / canvas.height;
      let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
      if (imgAspect > canvasAspect) {
        sw = img.naturalHeight * canvasAspect;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / canvasAspect;
        sy = (img.naturalHeight - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      samplerCanvasRef.current = canvas;
      samplerReadyRef.current = true;
    };
    img.src = "/demos/car.jpg";
  }, [activeLens]);

  const sampleColorAtPercent = useCallback((pxPct: number, pyPct: number) => {
    const canvas = samplerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const x = Math.max(0, Math.min(canvas.width - 1, Math.round((pxPct / 100) * canvas.width)));
    const y = Math.max(0, Math.min(canvas.height - 1, Math.round((pyPct / 100) * canvas.height)));
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    setLiveColor({
      hex: rgbToHex(pixel[0], pixel[1], pixel[2]),
      rgb: `${pixel[0]}, ${pixel[1]}, ${pixel[2]}`,
    });
  }, []);

  // Keyboard shortcuts: 1-6 switch lenses, Ctrl/Cmd+V pastes clipboard image
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < LENSES.length) switchLens(LENSES[idx].slug);
    };

    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const file = items[i].getAsFile();
          if (file) {
            e.preventDefault();
            handleIncomingFile(file);
            break;
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("paste", onPaste);
    };
  }, [switchLens, handleIncomingFile]);

  const updatePointerFromClient = useCallback(
    (clientX: number, clientY: number) => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const x = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
      const y = Math.max(8, Math.min(92, ((clientY - rect.top) / rect.height) * 100));
      setHasInteracted(true);
      setLensPos({ x, y });
      setComparisonPos(Math.round(x));
      if (activeLens === "gradient-extractor") sampleColorAtPercent(x, y);
    },
    [activeLens, sampleColorAtPercent, setComparisonPos]
  );

  const handleStageKeyDown = (e: React.KeyboardEvent) => {
    const moveTo = (next: number, sample = false) => {
      e.preventDefault();
      setHasInteracted(true);
      setComparisonPos(next);
      setLensPos((p) => {
        if (sample && activeLens === "gradient-extractor") sampleColorAtPercent(next, p.y);
        return { ...p, x: next };
      });
    };
    if (e.key === "ArrowLeft") moveTo(Math.max(5, comparisonPos - 5), true);
    else if (e.key === "ArrowRight") moveTo(Math.min(95, comparisonPos + 5), true);
    else if (e.key === "Home") moveTo(5);
    else if (e.key === "End") moveTo(95);
  };

  const handleCopyText = useCallback(async (text: string, tokenId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedToken(tokenId);
      setTimeout(() => setCopiedToken((curr) => (curr === tokenId ? null : curr)), 1600);
    } catch {
      // Clipboard fallback ignored safely
    }
  }, []);

  const handlePinCurrentColor = useCallback(() => {
    setPinnedSwatches((prev) => {
      if (prev[0] === liveColor.hex) return prev;
      return [liveColor.hex, ...prev.filter((c) => c !== liveColor.hex)].slice(0, 4);
    });
    handleCopyText(liveColor.hex, liveColor.hex);
  }, [liveColor.hex, handleCopyText]);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    dragDepthRef.current += 1;
    if (e.dataTransfer.types.includes("Files")) setIsDraggingFile(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) setIsDraggingFile(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    dragDepthRef.current = 0;
    setIsDraggingFile(false);
    handleIncomingFile(e.dataTransfer.files?.[0]);
  };

  const isNonPointerLens =
    activeLens === "aspect-ratio-fitter" || activeLens === "favicon-generator";
  const activeX = hasInteracted || viewMode === "split" ? comparisonPos : Math.round(lensPos.x);

  return (
    <section
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="studio-grid relative border-b border-border bg-background overflow-hidden"
    >
      {/* Hidden native file input for 1-click upload straight into active lens */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleIncomingFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {isDraggingFile && (
        <HeroDragOverlay isEs={isEs} toolShortName={currentToolShortName} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 sm:pt-7 sm:pb-16">
        {/* 1. SWISS ARCHITECTURAL TELEMETRY RAIL (hidden on small mobile viewports to prevent wrapping on 360px/scaled screens) */}
        <div className="hidden sm:flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-5 sm:mb-6 border-b border-border text-[11px] font-mono">
          <div className="flex items-center gap-2.5 text-foreground font-semibold tracking-[0.14em] uppercase">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d00] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff4d00]" />
            </span>
            <span>
              {isEs ? "CLEARCUT // MESA ÓPTICA LOCAL" : "CLEARCUT // LOCAL OPTICAL BENCH"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
            <span className="hidden sm:inline">
              {isEs ? "07 ACTIVAS · 50 STUDIO LAB" : "07 LIVE · 50 STUDIO LAB"}
            </span>
            <span className="hidden md:inline text-border">·</span>
            <span className="hidden md:inline">ONNX + WASM SUITE</span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>NET_OUT: 0 B</span>
            </span>
          </div>
        </div>

        {/* 2. ASYMMETRIC EDITORIAL MASTHEAD */}
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-5 sm:mb-7">
          <div className="lg:col-span-8">
            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.75rem] leading-[0.96] tracking-[-0.04em] font-heading font-bold text-foreground">
              {isEs ? (
                <>
                  Tu suite local de imagen, documentos y medios{" "}
                  <span className="text-primary">directo en tu pestaña.</span>
                </>
              ) : (
                <>
                  Your local suite for images, docs &amp; media{" "}
                  <span className="text-primary">right in your tab.</span>
                </>
              )}
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3.5 lg:pb-1">
            <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed font-accent">
              {isEs
                ? "Herramientas de precisión en WebAssembly para uso diario, estudio, diseño, foto e ingeniería — 0 bytes subidos. Explora la mesa interactiva abajo o arrastra un archivo."
                : "Precision WebAssembly tools for everyday work, study, design, photo, and engineering — 0 bytes uploaded. Explore the live bench below or drop a file."}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => launchActiveTool(activeLens)}
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#0c0e12] hover:bg-primary active:translate-y-px text-white text-xs sm:text-sm font-bold rounded-full transition-all tactile-button font-accent cursor-pointer"
              >
                <span>
                  {isEs ? `Abrir ${currentToolShortName}` : `Open ${currentToolShortName}`}
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-card hover:bg-muted active:translate-y-px border border-border text-foreground text-xs sm:text-sm font-semibold rounded-full transition-all tactile-surface font-accent cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-primary" />
                <span>{isEs ? "Cargar o ⌘V" : "Drop or ⌘V"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. PANORAMIC DARKROOM OPTICAL BENCH */}
        <div className="bg-[#0c0e12] text-white rounded-[1.5rem] sm:rounded-[1.75rem] border border-[#242936] darkroom-chassis overflow-hidden">
          {/* Top Hardware Bezel */}
          <div className="px-4 sm:px-5 py-3 border-b border-[#242936] bg-[#11141c] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
            <div className="flex items-center gap-2.5 min-w-0">
              <Crosshair className="w-3.5 h-3.5 text-[#ff4d00] shrink-0" aria-hidden="true" />
              <span className="text-slate-200 font-semibold truncate">
                LENS {currentLensMeta.code} // {currentLensMeta.opticLabel}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {currentLensMeta.supportsSplit && (
                <div
                  role="group"
                  aria-label={isEs ? "Modo de visor óptico" : "Optical viewport mode"}
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#0c0e12] border border-[#242936]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("loupe");
                      setPeeledAlpha(false);
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                      viewMode === "loupe" && !peeledAlpha
                        ? "bg-[#1e40ff] text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Scan className="w-3 h-3" />
                    <span>{isEs ? "LUPA" : "LOUPE"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("split");
                      setPeeledAlpha(false);
                    }}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold transition-colors cursor-pointer ${
                      viewMode === "split" && !peeledAlpha
                        ? "bg-[#1e40ff] text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <MoveHorizontal className="w-3 h-3" />
                    <span>SPLIT</span>
                  </button>
                </div>
              )}

              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#181c27] border border-[#283044] text-slate-300 tabular-nums">
                {activeLens === "gradient-extractor" ? (
                  <>
                    <span
                      className="w-2.5 h-2.5 rounded-xs border border-white/30"
                      style={{ backgroundColor: liveColor.hex }}
                    />
                    <span>{liveColor.hex}</span>
                  </>
                ) : (
                  <span>
                    {viewMode === "loupe" && currentLensMeta.supportsSplit
                      ? `X:${String(Math.round(lensPos.x)).padStart(2, "0")} Y:${String(
                          Math.round(lensPos.y)
                        ).padStart(2, "0")}`
                      : `SCAN ${activeX}%`}
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Main Workbench Interior: Interactive Optical Stage (8 cols) + 6-Tool Cartridge Console (4 cols) */}
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-8 p-3 sm:p-4 lg:p-5 lg:border-r border-[#242936] flex flex-col gap-3">
              {/* Interactive Stage Canvas (Accessible role="slider" preserved) */}
              <div
                ref={stageRef}
                role="slider"
                tabIndex={0}
                aria-label={
                  isEs
                    ? "Visor óptico interactivo de ClearCut Studio. Usa las flechas izquierda y derecha para inspeccionar."
                    : "ClearCut Studio interactive optical viewport. Use left and right arrow keys to inspect."
                }
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={comparisonPos}
                onKeyDown={handleStageKeyDown}
                onMouseMove={(e) => {
                  if (isNonPointerLens) return;
                  if (viewMode === "split" && activeLens !== "gradient-extractor" && e.buttons !== 1) {
                    return;
                  }
                  updatePointerFromClient(e.clientX, e.clientY);
                }}
                onMouseDown={(e) => {
                  if (isNonPointerLens) return;
                  updatePointerFromClient(e.clientX, e.clientY);
                  if (activeLens === "gradient-extractor") handlePinCurrentColor();
                }}
                onTouchStart={(e) => {
                  if (!isNonPointerLens && e.touches[0]) {
                    updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
                  }
                }}
                onTouchMove={(e) => {
                  if (!isNonPointerLens && e.touches[0]) {
                    updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
                  }
                }}
                className={`relative aspect-[16/11] sm:aspect-[16/9.6] rounded-2xl overflow-hidden border border-[#242936] bg-[#090b0f] select-none touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40ff] ${
                  activeLens === "gradient-extractor"
                    ? "cursor-crosshair"
                    : currentLensMeta.supportsSplit
                    ? viewMode === "split"
                      ? "cursor-ew-resize"
                      : "cursor-none"
                    : "cursor-default"
                }`}
              >
                <div
                  key={shutterTick}
                  className="pointer-events-none absolute inset-0 bg-white z-40 opacity-0 animate-shutter-flash"
                  aria-hidden="true"
                />
                <span className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-white/35 z-30" />
                <span className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-white/35 z-30" />
                <span className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-white/35 z-30" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-white/35 z-30" />

                {activeLens === "background-remover" && (
                  <AlphaCutoutLens
                    isEs={isEs}
                    viewMode={viewMode}
                    peeledAlpha={peeledAlpha}
                    onTogglePeel={() => {
                      setPeeledAlpha((v) => !v);
                      setShutterTick((t) => t + 1);
                    }}
                    comparisonPos={comparisonPos}
                    loupeRadius={loupeRadius}
                    loupeDiameter={loupeDiameter}
                    loupeX={lensPos.x}
                    loupeY={lensPos.y}
                  />
                )}
                {activeLens === "image-optimizer" && (
                  <WasmOptimizerLens
                    viewMode={viewMode}
                    comparisonPos={comparisonPos}
                    loupeRadius={loupeRadius}
                    loupeDiameter={loupeDiameter}
                    loupeX={lensPos.x}
                    loupeY={lensPos.y}
                    qualityIdx={qualityIdx}
                    onSelectQuality={setQualityIdx}
                  />
                )}
                {activeLens === "exif-stripper" && (
                  <ExifXrayLens
                    isEs={isEs}
                    viewMode={viewMode}
                    comparisonPos={comparisonPos}
                    loupeRadius={loupeRadius}
                    loupeDiameter={loupeDiameter}
                    loupeX={lensPos.x}
                    loupeY={lensPos.y}
                  />
                )}
                {activeLens === "aspect-ratio-fitter" && (
                  <AspectFitterLens
                    aspectRatio={aspectRatio}
                    onSelectRatio={setAspectRatio}
                    fillMode={fillMode}
                    onSelectFillMode={setFillMode}
                  />
                )}
                {activeLens === "gradient-extractor" && (
                  <ColorimeterLens
                    isEs={isEs}
                    loupeX={lensPos.x}
                    loupeY={lensPos.y}
                    liveColor={liveColor}
                    pinnedSwatches={pinnedSwatches}
                    copiedToken={copiedToken}
                    onCopyText={handleCopyText}
                  />
                )}
                {activeLens === "favicon-generator" && (
                  <FaviconPwaLens
                    lang={lang}
                    faviconDark={faviconDark}
                    onToggleFaviconDark={() => setFaviconDark((v) => !v)}
                  />
                )}
              </div>

              {/* Stage Sub-Bar: Contextual Micro-Guidance */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                <span className="text-slate-400 font-accent">
                  {isEs ? currentLensMeta.hintEs : currentLensMeta.hintEn}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    activeLens === "background-remover"
                      ? onSelectDemo("/demos/demo-original.png")
                      : launchActiveTool(activeLens)
                  }
                  className="text-white hover:text-[#60a5fa] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                >
                  <span>
                    {activeLens === "background-remover"
                      ? isEs
                        ? "Abrir muestra en editor"
                        : "Open sample in editor"
                      : isEs
                      ? `Ir a ${currentToolShortName}`
                      : `Launch ${currentToolShortName}`}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <HeroCartridgeConsole
              activeLens={activeLens}
              isEs={isEs}
              currentToolShortName={currentToolShortName}
              onSwitchLens={switchLens}
              onLaunchTool={launchActiveTool}
              onTriggerUpload={() => fileInputRef.current?.click()}
            />
          </div>

          {/* Bottom Hardware Spec Strip */}
          <div className="px-4 sm:px-5 py-2.5 border-t border-[#242936] bg-[#0a0c10] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                {isEs ? "PRIVACIDAD VERIFICABLE" : "VERIFIABLE PRIVACY"}:{" "}
                <strong className="text-emerald-400 font-semibold">
                  {isEs ? "100% EN MEMORIA LOCAL" : "100% LOCAL RAM"}
                </strong>
              </span>
              <span className="hidden sm:inline text-[#242936]">|</span>
              <span className="hidden sm:inline">
                {isEs ? "SIN CUENTA · SIN MARCAS DE AGUA" : "NO SIGNUP · NO WATERMARKS"}
              </span>
            </div>
            <a
              href="#tools"
              className="text-slate-300 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              {isEs ? "Ver catálogo completo ↓" : "Explore full catalog ↓"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
