"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { toPng, toJpeg, toBlob, toCanvas } from "html-to-image";
import { triggerDataUrlDownload } from "@/lib/download-utils";
import {
  Download,
  RotateCcw,
  ChevronDown,
  Clipboard,
  Check,
  ImagePlus,
  Undo2,
  Redo2,
  Sliders,
  Box,
  Eye,
  Minus,
  Plus,
  Crosshair,
  Palette,
} from "lucide-react";
import { LeftSidebar } from "./left-sidebar";
import { RightSidebar } from "./right-sidebar";
import { FrameCanvas } from "./frame-canvas";
import { FramedSettings, BACKGROUNDS, MAGIC_PRESETS } from "./types";
import { WorkspaceHeader } from "@/components/studio/workspace-header";

interface EditorSectionProps {
  originalImage: string;
  onReset: () => void;
  onNewImage: () => void;
  onReplaceImage?: (file: File) => void;
  lang?: string;
}

type ExportFormat = "png" | "jpg" | "webp";
type ExportScale = 1 | 2 | 3;

const DEFAULT_SETTINGS: FramedSettings = {
  frameStyle: "macos",
  background: BACKGROUNDS[1].value,
  customBgImage: undefined,
  bgBlur: 0,
  bgNoise: 8,
  padding: 72,
  rounded: 16,
  canvasRadius: 0,
  shadow: 60,
  shadowType: "ambient",
  shadowColor: "#0c0e12",
  aspectRatio: "16:9",
  zoom: 100,
  tiltX: 0,
  tiltY: 0,
  rotateZ: 0,
  offsetX: 0,
  offsetY: 0,
  filterEffect: "none",
  glare: false,
  deviceColor: "black",
  imageFit: "cover",
  screenBg: "#0c0e12",
  browserUrl: "https://clearcut.studio",
  slideLighting: "none",
  lightingIntensity: 65,
  lightingAngle: 0,
  slideScene: "none",
  sceneOpacity: 55,
  slideVfx: "none",
  vfxIntensity: 55,
  watermarkEnabled: false,
  watermarkText: "clearcut.studio",
  watermarkStyle: "glass",
  watermarkPosition: "bottom-right",
  watermarkTheme: "light",
};

const MAX_HISTORY = 30;

export function EditorSection({
  originalImage,
  onReset,
  onNewImage,
  onReplaceImage,
  lang = "es",
}: EditorSectionProps) {
  const isEn = lang === "en";
  const [history, setHistory] = useState<FramedSettings[]>([DEFAULT_SETTINGS]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const settings = history[historyIdx];

  const [canvasDims, setCanvasDims] = useState<{ w: number; h: number }>({ w: 1280, h: 720 });
  const [isExporting, setIsExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("png");
  const [exportScale, setExportScale] = useState<ExportScale>(2);
  const [mobilePanel, setMobilePanel] = useState<"left" | "right">("left");
  const [isDragOverFile, setIsDragOverFile] = useState(false);
  const [showOriginalCompare, setShowOriginalCompare] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  const updateSettings = useCallback(
    (updater: Partial<FramedSettings> | ((prev: FramedSettings) => FramedSettings)) => {
      setHistory((prevHistory) => {
        const current = prevHistory[historyIdx] ?? DEFAULT_SETTINGS;
        const next =
          typeof updater === "function" ? updater(current) : { ...current, ...updater };
        const sliced = prevHistory.slice(0, historyIdx + 1);
        const merged = [...sliced, next].slice(-MAX_HISTORY);
        setHistoryIdx(merged.length - 1);
        return merged;
      });
    },
    [historyIdx]
  );

  // Lightweight live drag offset update (replaces current history tip to avoid flooding undo stack)
  const handleDragOffset = useCallback(
    (dx: number, dy: number) => {
      setHistory((prev) => {
        const next = [...prev];
        const cur = next[historyIdx];
        if (!cur) return prev;
        next[historyIdx] = {
          ...cur,
          offsetX: Math.max(-300, Math.min(300, Math.round(cur.offsetX + dx))),
          offsetY: Math.max(-300, Math.min(300, Math.round(cur.offsetY + dy))),
        };
        return next;
      });
    },
    [historyIdx]
  );

  const handleResetOffset = useCallback(() => {
    updateSettings({ offsetX: 0, offsetY: 0 });
  }, [updateSettings]);

  const handleUndo = useCallback(() => {
    setHistoryIdx((i) => Math.max(0, i - 1));
  }, []);

  const handleRedo = useCallback(() => {
    setHistoryIdx((i) => Math.min(history.length - 1, i + 1));
  }, [history.length]);

  const handleRandomize = useCallback(() => {
    const preset = MAGIC_PRESETS[Math.floor(Math.random() * MAGIC_PRESETS.length)];
    const meshBgs = BACKGROUNDS.filter((b) => b.category === "mesh" || b.category === "gradient");
    const randomBg = meshBgs[Math.floor(Math.random() * meshBgs.length)];
    updateSettings({
      ...preset.settings,
      background: randomBg.value,
      customBgImage: undefined,
    });
  }, [updateSettings]);

  const handleShuffleBackdrop = useCallback(() => {
    const bgs = BACKGROUNDS.filter((b) => b.category === "mesh" || b.category === "gradient");
    const nextBg = bgs[Math.floor(Math.random() * bgs.length)];
    updateSettings({ background: nextBg.value, customBgImage: undefined });
  }, [updateSettings]);

  const handleExport = useCallback(
    async (format: ExportFormat = exportFormat, scale: ExportScale = exportScale) => {
      if (!canvasRef.current) return;
      setIsExporting(true);
      setShowExportMenu(false);
      try {
        const opts = {
          pixelRatio: scale,
          cacheBust: true,
          width: canvasDims.w,
          height: canvasDims.h,
        };
        let dataUrl: string;
        if (format === "jpg") {
          dataUrl = await toJpeg(canvasRef.current, { ...opts, quality: 0.96 });
        } else if (format === "webp") {
          const renderedCanvas = await toCanvas(canvasRef.current, opts);
          dataUrl = renderedCanvas.toDataURL("image/webp", 0.94);
        } else {
          dataUrl = await toPng(canvasRef.current, opts);
        }
        triggerDataUrlDownload(
          dataUrl,
          `clearcut-framed-${canvasDims.w * scale}x${canvasDims.h * scale}.${format}`
        );
      } catch (err) {
        console.error("Framed export error:", err);
      } finally {
        setIsExporting(false);
      }
    },
    [exportFormat, exportScale, canvasDims]
  );

  const handleCopy = useCallback(async () => {
    if (!canvasRef.current) return;
    try {
      const blob = await toBlob(canvasRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        width: canvasDims.w,
        height: canvasDims.h,
      });
      if (!blob) return;
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Framed copy error:", err);
    }
  }, [canvasDims]);

  // Pro keyboard shortcuts (Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Ctrl/Cmd+S)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
      } else if (mod && e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleExport();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleUndo, handleRedo, handleExport]);

  // Drag-and-drop a replacement screenshot directly onto the workspace
  const handleStageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOverFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/") && onReplaceImage) {
      onReplaceImage(file);
    }
  };

  return (
    <div className="h-screen max-h-screen overflow-hidden bg-background flex flex-col text-foreground">
      <WorkspaceHeader
        slug="mockup-generator"
        lang={lang}
        onClose={onReset}
        centerSlot={
          <div className="hidden md:flex items-center gap-1.5">
            <div className="flex items-center bg-card border border-border rounded-full p-0.5">
              <button
                type="button"
                onClick={handleUndo}
                disabled={!canUndo}
                title={isEn ? "Undo (Ctrl+Z)" : "Deshacer (Ctrl+Z)"}
                className="p-1.5 rounded-full text-foreground hover:bg-muted disabled:opacity-30 transition-colors cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={!canRedo}
                title={isEn ? "Redo (Ctrl+Shift+Z)" : "Rehacer (Ctrl+Shift+Z)"}
                className="p-1.5 rounded-full text-foreground hover:bg-muted disabled:opacity-30 transition-colors cursor-pointer"
              >
                <Redo2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full border border-border text-[11px] font-mono text-muted-foreground">
              <span className="capitalize text-foreground font-semibold">
                {settings.frameStyle}
              </span>
              <span>·</span>
              <span>{settings.aspectRatio}</span>
              <span>·</span>
              <span>
                {canvasDims.w * exportScale}×{canvasDims.h * exportScale}
              </span>
            </div>
          </div>
        }
        rightSlot={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onNewImage}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-foreground bg-card hover:bg-muted border border-border rounded-full transition-colors cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEn ? "New image" : "Nueva imagen"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-foreground bg-card hover:bg-muted rounded-full border border-border transition-colors cursor-pointer"
              title={isEn ? "Copy PNG to clipboard" : "Copiar PNG al portapapeles"}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-700" />
              ) : (
                <Clipboard className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {copied ? (isEn ? "Copied!" : "¡Copiado!") : isEn ? "Copy" : "Copiar"}
              </span>
            </button>

            {/* Export Split Button + Dropdown */}
            <div className="relative">
              <div className="flex">
                <button
                  type="button"
                  onClick={() => handleExport()}
                  disabled={isExporting}
                  className="inline-flex items-center gap-1.5 pl-3.5 pr-2.5 py-1.5 bg-[#0c0e12] hover:bg-primary disabled:opacity-50 text-white text-xs font-semibold rounded-l-full transition-colors cursor-pointer"
                >
                  {isExporting ? (
                    <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isEn ? "Export" : "Exportar"} {exportScale}× {exportFormat.toUpperCase()}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={isEn ? "Export options" : "Opciones de exportación"}
                  onClick={() => setShowExportMenu((v) => !v)}
                  className="flex items-center justify-center w-7 py-1.5 bg-[#0c0e12] hover:bg-primary text-white rounded-r-full border-l border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              {showExportMenu && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setShowExportMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 z-40 bg-card border border-border rounded-2xl shadow-xl p-3.5 w-60 space-y-3">
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                        {isEn ? "Format" : "Formato"}
                      </p>
                      <div className="grid grid-cols-3 gap-1">
                        {(["png", "jpg", "webp"] as ExportFormat[]).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setExportFormat(f)}
                            className={`py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                              exportFormat === f
                                ? "bg-[#0c0e12] text-white"
                                : "bg-muted text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                        {isEn ? "Resolution" : "Resolución"}
                      </p>
                      <div className="space-y-1">
                        {([1, 2, 3] as ExportScale[]).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setExportScale(s)}
                            className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                              exportScale === s
                                ? "bg-[#0c0e12] text-white font-bold"
                                : "bg-muted/70 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <span>{s}× {s === 3 ? "Ultra HD" : s === 2 ? "Retina" : "Standard"}</span>
                            <span className="opacity-80">
                              {canvasDims.w * s}×{canvasDims.h * s}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExport()}
                      className="w-full py-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      {isEn ? "Download Now" : "Descargar ahora"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        }
      />

      {/* Main Studio Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        {/* Left Sidebar (Desktop) */}
        <div className="hidden lg:block w-76 shrink-0 h-full border-r border-border overflow-hidden">
          <LeftSidebar
            settings={settings}
            onUpdate={updateSettings}
            onNewImage={onNewImage}
            onRandomize={handleRandomize}
            imageSrc={originalImage}
            lang={lang}
          />
        </div>

        {/* Center Auto-Fit Canvas Stage */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOverFile(true);
          }}
          onDragLeave={() => setIsDragOverFile(false)}
          onDrop={handleStageDrop}
          className="w-full h-[46vh] lg:h-auto lg:flex-1 min-h-0 overflow-hidden relative flex items-center justify-center bg-[#eae8e1] shrink-0"
        >
          <div className="absolute inset-0 pointer-events-none studio-grid opacity-80" />
          <div className="relative z-10 w-full h-full flex items-center justify-center p-3 sm:p-6 pb-14 sm:pb-16">
            {showOriginalCompare ? (
              <div className="max-w-full max-h-full flex flex-col items-center justify-center gap-2">
                <img
                  src={originalImage}
                  alt="Original"
                  className="max-w-full max-h-[calc(100%-24px)] object-contain rounded-xl shadow-2xl border border-black/15 bg-white"
                />
                <span className="px-2.5 py-0.5 rounded-full bg-[#0c0e12] text-white font-mono text-[10px] uppercase tracking-wider">
                  {isEn ? "Original Screenshot" : "Captura Original"}
                </span>
              </div>
            ) : (
              <FrameCanvas
                ref={canvasRef}
                imageSrc={originalImage}
                settings={settings}
                onDragOffset={handleDragOffset}
                onResetOffset={handleResetOffset}
                onCanvasDimensionsChange={setCanvasDims}
              />
            )}
          </div>

          {/* Floating Bottom Studio Quick-Bar */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0c0e12]/92 backdrop-blur-md border border-white/12 text-white shadow-xl">
            <button
              type="button"
              onPointerDown={() => setShowOriginalCompare(true)}
              onPointerUp={() => setShowOriginalCompare(false)}
              onPointerLeave={() => setShowOriginalCompare(false)}
              title={isEn ? "Hold to compare original" : "Mantén presionado para ver original"}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full hover:bg-white/12 text-[11px] font-medium transition-colors cursor-pointer select-none"
            >
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">{isEn ? "Original" : "Original"}</span>
            </button>

            <span className="w-px h-3.5 bg-white/15" />

            <button
              type="button"
              onClick={() => updateSettings({ zoom: Math.max(50, settings.zoom - 10) })}
              title={isEn ? "Zoom out" : "Alejar"}
              className="p-1.5 rounded-full hover:bg-white/12 transition-colors cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ zoom: 100 })}
              title={isEn ? "Reset zoom to 100%" : "Restablecer zoom a 100%"}
              className="px-1.5 text-[10px] font-mono tabular-nums text-slate-200 hover:text-white cursor-pointer"
            >
              {settings.zoom}%
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ zoom: Math.min(150, settings.zoom + 10) })}
              title={isEn ? "Zoom in" : "Acercar"}
              className="p-1.5 rounded-full hover:bg-white/12 transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>

            <span className="w-px h-3.5 bg-white/15" />

            <button
              type="button"
              onClick={() =>
                updateSettings({ offsetX: 0, offsetY: 0, tiltX: 0, tiltY: 0, rotateZ: 0 })
              }
              title={isEn ? "Center & flatten" : "Centrar y nivelar"}
              className="p-1.5 rounded-full hover:bg-white/12 transition-colors cursor-pointer"
            >
              <Crosshair className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleShuffleBackdrop}
              title={isEn ? "Shuffle backdrop" : "Cambiar fondo aleatorio"}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full hover:bg-white/12 text-[11px] font-medium transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-[#60a5fa]" />
              <span className="hidden sm:inline">{isEn ? "Backdrop" : "Fondo"}</span>
            </button>
          </div>

          {isDragOverFile && (
            <div className="absolute inset-4 z-30 rounded-2xl border-2 border-dashed border-primary bg-primary/10 backdrop-blur-xs flex items-center justify-center pointer-events-none">
              <span className="px-4 py-2 rounded-full bg-[#0c0e12] text-white text-xs font-mono font-bold">
                {isEn ? "Drop to replace screenshot" : "Suelta para reemplazar la captura"}
              </span>
            </div>
          )}
        </div>

        {/* Right Sidebar (Desktop) */}
        <div className="hidden lg:block w-68 shrink-0 h-full border-l border-border overflow-hidden">
          <RightSidebar
            settings={settings}
            onUpdate={updateSettings}
            canvasDims={canvasDims}
            exportScale={exportScale}
            lang={lang}
          />
        </div>

        {/* Mobile Tabbed Inspector Drawer (below canvas on < lg) */}
        <div className="flex lg:hidden flex-col flex-1 min-h-0 border-t border-border bg-card overflow-hidden">
          <div className="grid grid-cols-2 border-b border-border bg-[#faf9f5] shrink-0">
            <button
              type="button"
              onClick={() => setMobilePanel("left")}
              className={`py-2 text-xs font-semibold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                mobilePanel === "left"
                  ? "border-primary text-foreground bg-card"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{isEn ? "Style & Devices" : "Estilo y Equipos"}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobilePanel("right")}
              className={`py-2 text-xs font-semibold flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                mobilePanel === "right"
                  ? "border-primary text-foreground bg-card"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>{isEn ? "Canvas & 3D" : "Lienzo y 3D"}</span>
            </button>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            {mobilePanel === "left" ? (
              <LeftSidebar
                settings={settings}
                onUpdate={updateSettings}
                onNewImage={onNewImage}
                onRandomize={handleRandomize}
                imageSrc={originalImage}
                lang={lang}
              />
            ) : (
              <RightSidebar
                settings={settings}
                onUpdate={updateSettings}
                canvasDims={canvasDims}
                exportScale={exportScale}
                lang={lang}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
