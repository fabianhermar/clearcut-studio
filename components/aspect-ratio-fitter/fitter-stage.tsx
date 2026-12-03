"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  Download,
  Grid3x3,
  Move,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { AspectRatioSettings } from "./types";

interface FitterStageProps {
  settings: AspectRatioSettings;
  setSettings: React.Dispatch<React.SetStateAction<AspectRatioSettings>>;
  previewSrc: string | null;
  isExporting: boolean;
  isEn: boolean;
  showThirdsGrid: boolean;
  setShowThirdsGrid: React.Dispatch<React.SetStateAction<boolean>>;
  hasCustomTransform: boolean;
  onResetTransform3D: () => void;
  onDownload: () => void;
}

export function FitterStage({
  settings,
  setSettings,
  previewSrc,
  isExporting,
  isEn,
  showThirdsGrid,
  setShowThirdsGrid,
  hasCustomTransform,
  onResetTransform3D,
  onDownload,
}: FitterStageProps) {
  const [isDraggingStage, setIsDraggingStage] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const stageBoxRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!stageBoxRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingStage(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: settings.offsetX,
      oy: settings.offsetY,
    };
  };

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragStartRef.current || !stageBoxRef.current) return;
      const rect = stageBoxRef.current.getBoundingClientRect();
      const dxPct = ((e.clientX - dragStartRef.current.x) / rect.width) * 100;
      const dyPct = ((e.clientY - dragStartRef.current.y) / rect.height) * 100;
      setSettings((s) => ({
        ...s,
        offsetX: Math.max(-50, Math.min(50, Math.round(dragStartRef.current!.ox + dxPct))),
        offsetY: Math.max(-50, Math.min(50, Math.round(dragStartRef.current!.oy + dyPct))),
      }));
    },
    [setSettings]
  );

  const handlePointerUp = () => {
    setIsDraggingStage(false);
    dragStartRef.current = null;
  };

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-5 bg-background studio-grid order-1 lg:order-2">
      {/* Top Stage Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-card p-3 rounded-2xl border border-border tactile-surface">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl bg-muted border border-border p-0.5">
            <button
              type="button"
              onClick={() =>
                setSettings((s) => ({ ...s, scale: Math.max(15, s.scale - 10) }))
              }
              aria-label={isEn ? "Shrink image" : "Reducir imagen"}
              className="p-1.5 rounded-lg hover:bg-card text-foreground cursor-pointer transition-colors"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 font-mono text-xs font-bold tabular-nums text-foreground">
              {settings.scale}%
            </span>
            <button
              type="button"
              onClick={() =>
                setSettings((s) => ({ ...s, scale: Math.min(180, s.scale + 10) }))
              }
              aria-label={isEn ? "Enlarge image" : "Agrandar imagen"}
              className="p-1.5 rounded-lg hover:bg-card text-foreground cursor-pointer transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowThirdsGrid((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
              showThirdsGrid
                ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                : "bg-background text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            <Grid3x3 className="w-3.5 h-3.5" />
            <span>3×3</span>
          </button>

          {hasCustomTransform && (
            <button
              type="button"
              onClick={onResetTransform3D}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-background hover:bg-muted border border-border font-mono text-[11px] text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isEn ? "Reset 3D" : "Centrar 3D"}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Move className="w-3 h-3" />
            <span>
              {isEn ? "Drag canvas to move X/Y" : "Arrastra el visor para mover X/Y"}
            </span>
          </span>
          <button
            type="button"
            onClick={onDownload}
            disabled={isExporting || !previewSrc}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white font-accent font-bold text-xs rounded-xl transition-colors cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isEn ? "Export" : "Exportar"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Darkroom Framing Viewport */}
      <div className="flex-1 min-h-[420px] rounded-[1.5rem] bg-[#0c0e12] border border-[#242936] darkroom-chassis p-4 sm:p-6 flex items-center justify-center relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 darkroom-grid opacity-60" />

        <div
          ref={stageBoxRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative z-10 flex items-center justify-center max-w-full max-h-[68vh] select-none touch-none ${
            isDraggingStage ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {previewSrc ? (
            <div
              className={`relative rounded-xl overflow-hidden shadow-2xl border border-white/15 ${
                settings.backgroundType === "transparent" ? "checkerboard-dark" : ""
              }`}
            >
              <img
                src={previewSrc}
                alt={isEn ? "Fitted aspect ratio preview" : "Vista previa ajustada"}
                className="max-w-full max-h-[66vh] w-auto h-auto object-contain block pointer-events-none"
                draggable={false}
              />

              {showThirdsGrid && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
                >
                  {Array.from({ length: 9 }).map((_, idx) => (
                    <div key={idx} className="border border-white/25" />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="text-slate-400 font-mono text-xs px-4 py-2 rounded-full bg-white/5 border border-white/10">
              {isEn ? "RENDERING OPTICAL FRAME..." : "RENDERIZANDO LIENZO..."}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
