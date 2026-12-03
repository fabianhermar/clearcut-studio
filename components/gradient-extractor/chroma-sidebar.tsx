"use client";

import {
  SlidersHorizontal,
  Palette,
  Download,
  Pipette,
  ArrowLeftRight,
  Shuffle,
  RotateCcw,
  Plus,
  Trash2,
  Check,
  Copy,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { GradientSettings, GradientStop, GradientType } from "./types";
import { useImageEyedropper } from "./use-image-eyedropper";

export type ChromaSidebarTab = "optics" | "stops" | "export";

const ANGLE_PRESETS = [0, 45, 90, 135, 180, 270];

interface ChromaSidebarProps {
  isEn: boolean;
  imageSrc: string;
  sidebarTab: ChromaSidebarTab;
  onSidebarTabChange: (tab: ChromaSidebarTab) => void;
  settings: GradientSettings;
  onSettingsChange: React.Dispatch<React.SetStateAction<GradientSettings>>;
  stops: GradientStop[];
  selectedStopIdx: number;
  onSelectStop: (idx: number) => void;
  onSampleStopColor: (r: number, g: number, b: number) => void;
  onReverseStops: () => void;
  onShuffleStops: () => void;
  onResetExtraction: () => void;
  onAddStop: () => void;
  onRemoveStop: (idx: number) => void;
  onUpdateStopColor: (idx: number, hex: string) => void;
  onUpdateStopPosition: (idx: number, position: number) => void;
  isExportingPng: boolean;
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
  jsonTokens: string;
  copiedJson: boolean;
  onCopyJson: () => void;
}

export function ChromaSidebar({
  isEn,
  imageSrc,
  sidebarTab,
  onSidebarTabChange,
  settings,
  onSettingsChange,
  stops,
  selectedStopIdx,
  onSelectStop,
  onSampleStopColor,
  onReverseStops,
  onShuffleStops,
  onResetExtraction,
  onAddStop,
  onRemoveStop,
  onUpdateStopColor,
  onUpdateStopPosition,
  isExportingPng,
  onDownloadPng,
  onDownloadSvg,
  jsonTokens,
  copiedJson,
  onCopyJson,
}: ChromaSidebarProps) {
  const {
    sourceImgBoxRef,
    hoverSample,
    sampleAtPointer,
    handleMouseMove,
    handleMouseLeave,
  } = useImageEyedropper(imageSrc);

  const handleSourceClick = (e: React.MouseEvent) => {
    const res = sampleAtPointer(e.clientX, e.clientY);
    if (!res) return;
    onSampleStopColor(res.r, res.g, res.b);
  };

  return (
    <aside className="w-full lg:w-[360px] border-t lg:border-t-0 lg:border-r border-border bg-card flex flex-col shrink-0 order-2 lg:order-1 lg:overflow-y-auto">
      {/* Sidebar Tabs */}
      <div className="p-3 border-b border-border bg-background/60">
        <div
          role="tablist"
          aria-label={isEn ? "Chroma controls" : "Controles de color"}
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-border"
        >
          {(
            [
              { id: "optics", icon: SlidersHorizontal, label: isEn ? "Optics" : "Óptica" },
              { id: "stops", icon: Palette, label: isEn ? "Stops" : "Paradas" },
              { id: "export", icon: Download, label: isEn ? "Export" : "Exportar" },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = sidebarTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSidebarTabChange(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0c0e12] text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OPTICS & LIVE SOURCE EYEDROPPER */}
      {sidebarTab === "optics" && (
        <div className="p-5 space-y-5">
          {/* Interactive Source Photo Live Eyedropper */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider inline-flex items-center gap-1.5">
                <Pipette className="w-3.5 h-3.5 text-[#ff4d00]" />
                <span>
                  {isEn ? "Live Photo Eyedropper" : "Cuentagotas en vivo"}
                </span>
              </Label>
              <span className="font-mono text-[10px] text-primary font-semibold">
                {isEn
                  ? `Stop 0${Math.min(selectedStopIdx + 1, Math.max(1, stops.length))}`
                  : `Parada 0${Math.min(selectedStopIdx + 1, Math.max(1, stops.length))}`}
              </span>
            </div>

            <div
              ref={sourceImgBoxRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={handleSourceClick}
              className="relative aspect-[3/2] w-full rounded-xl overflow-hidden border border-[#242936] bg-[#0c0e12] cursor-crosshair select-none group"
              title={
                isEn
                  ? "Click anywhere on the photo to sample that pixel into the active stop"
                  : "Haz clic en cualquier punto de la foto para reemplazar la parada activa"
              }
            >
              <img
                src={imageSrc}
                alt={isEn ? "Source image eyedropper" : "Imagen fuente para muestreo"}
                className="w-full h-full object-cover"
                draggable={false}
              />
              {hoverSample ? (
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  style={{ left: `${hoverSample.x}%`, top: `${hoverSample.y}%` }}
                >
                  <div
                    className="w-9 h-9 rounded-full border-4 shadow-xl"
                    style={{
                      borderColor: hoverSample.hex,
                      boxShadow: "0 0 0 1px rgba(255,255,255,0.9)",
                    }}
                  />
                </div>
              ) : (
                <div className="pointer-events-none absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-md bg-[#0c0e12]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] text-slate-200 text-center">
                  {isEn
                    ? "Click photo to sample real pixel"
                    : "Haz clic en la foto para muestrear píxel"}
                </div>
              )}
              {hoverSample && (
                <div className="pointer-events-none absolute top-2 right-2 px-2 py-0.5 rounded bg-[#0c0e12]/90 border border-white/20 font-mono text-[10px] text-white flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-xs border border-white/30"
                    style={{ backgroundColor: hoverSample.hex }}
                  />
                  <span>{hoverSample.hex}</span>
                </div>
              )}
            </div>
          </div>

          {/* 4 Gradient Types */}
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Gradient Mode" : "Modo de degradado"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "linear", es: "Lineal", en: "Linear" },
                  { id: "radial", es: "Radial", en: "Radial" },
                  { id: "conic", es: "Cónico", en: "Conic" },
                  { id: "mesh", es: "Mesh Orgánico", en: "Organic Mesh" },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() =>
                    onSettingsChange((s) => ({ ...s, type: mode.id as GradientType }))
                  }
                  className={`px-3 py-2 text-xs font-bold rounded-lg transition-all border cursor-pointer ${
                    settings.type === mode.id
                      ? "bg-[#0c0e12] text-white border-[#0c0e12] shadow-xs"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {isEn ? mode.en : mode.es}
                </button>
              ))}
            </div>
          </div>

          {/* Angle Control (Linear & Conic) */}
          {(settings.type === "linear" || settings.type === "conic") && (
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                  {isEn ? "Optical Angle" : "Ángulo óptico"}
                </Label>
                <span className="text-xs font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border text-foreground tabular-nums">
                  {settings.angle}°
                </span>
              </div>
              <Slider
                min={0}
                max={360}
                step={1}
                value={[settings.angle]}
                onValueChange={([val]) =>
                  onSettingsChange((s) => ({ ...s, angle: val }))
                }
              />
              <div className="grid grid-cols-6 gap-1">
                {ANGLE_PRESETS.map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => onSettingsChange((s) => ({ ...s, angle: deg }))}
                    className={`py-1 rounded font-mono text-[10px] font-semibold border cursor-pointer transition-colors ${
                      settings.angle === deg
                        ? "bg-primary text-white border-primary"
                        : "bg-background text-muted-foreground border-border hover:text-foreground"
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Extracted Color Count */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Dominant Stops" : "Colores extraídos"}
              </Label>
              <span className="text-xs font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border text-foreground tabular-nums">
                {settings.colorCount}
              </span>
            </div>
            <Slider
              min={2}
              max={6}
              step={1}
              value={[settings.colorCount]}
              onValueChange={([val]) =>
                onSettingsChange((s) => ({ ...s, colorCount: val }))
              }
            />
          </div>

          {/* Optical Film Grain */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Film Grain Preview" : "Grano óptico (preview)"}
              </Label>
              <span className="text-xs font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border text-foreground tabular-nums">
                {settings.grain}%
              </span>
            </div>
            <Slider
              min={0}
              max={35}
              step={1}
              value={[settings.grain]}
              onValueChange={([val]) =>
                onSettingsChange((s) => ({ ...s, grain: val }))
              }
            />
          </div>

          {/* Quick Mutations */}
          <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-border">
            <button
              type="button"
              onClick={onReverseStops}
              className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-background hover:bg-muted border border-border text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-primary" />
              <span>{isEn ? "Invert" : "Invertir"}</span>
            </button>
            <button
              type="button"
              onClick={onShuffleStops}
              className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-background hover:bg-muted border border-border text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-primary" />
              <span>{isEn ? "Shuffle" : "Mezclar"}</span>
            </button>
            <button
              type="button"
              onClick={onResetExtraction}
              className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-background hover:bg-muted border border-border text-[11px] font-semibold text-foreground transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
              <span>{isEn ? "Reset" : "Reset"}</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: FINE STOP EDITOR */}
      {sidebarTab === "stops" && (
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {stops.length} / 6 {isEn ? "COLOR STOPS" : "PARADAS ACTIVAS"}
            </span>
            <button
              type="button"
              onClick={onAddStop}
              disabled={stops.length >= 6}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0c0e12] hover:bg-primary disabled:opacity-40 text-white text-[11px] font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>{isEn ? "Add stop" : "Añadir"}</span>
            </button>
          </div>

          <div className="space-y-3">
            {stops.map((stop, idx) => {
              const isSelected = selectedStopIdx === idx;
              return (
                <div
                  key={stop.id}
                  onClick={() => onSelectStop(idx)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? "bg-muted/50 border-primary ring-1 ring-primary/25"
                      : "bg-background border-border hover:border-foreground/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="color"
                        aria-label={`Color stop ${idx + 1}`}
                        value={stop.hex}
                        onChange={(e) => onUpdateStopColor(idx, e.target.value)}
                        className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
                      />
                      <div>
                        <div className="font-mono text-xs font-bold text-foreground">
                          {stop.hex}
                        </div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          STOP 0{idx + 1} · {stop.position}%
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveStop(idx);
                      }}
                      disabled={stops.length <= 2}
                      aria-label={isEn ? "Remove stop" : "Eliminar parada"}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted disabled:opacity-30 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <Slider
                    min={0}
                    max={100}
                    step={1}
                    value={[stop.position]}
                    onValueChange={([val]) => onUpdateStopPosition(idx, val)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: EXPORT WALLPAPERS & DESIGN TOKENS */}
      {sidebarTab === "export" && (
        <div className="p-5 space-y-4">
          <div className="rounded-2xl bg-[#0c0e12] text-white p-4 border border-[#242936] space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#ff4d00]">
              EXPORT // HIGH-RES ASSETS
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isEn
                ? "Download your gradient as a crisp 1080p PNG backdrop or scalable SVG directly from local Canvas."
                : "Descarga tu degradado como fondo PNG 1080p nítido o vector SVG escalable generado 100% en local."}
            </p>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={onDownloadPng}
                disabled={isExportingPng}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1e40ff] hover:bg-[#1530cc] text-white text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{isEn ? "Download PNG Wallpaper" : "Descargar Fondo PNG"}</span>
                <span className="font-mono text-[10px] opacity-85">1920×1080</span>
              </button>
              <button
                type="button"
                onClick={onDownloadSvg}
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{isEn ? "Download Scalable SVG" : "Descargar Vector SVG"}</span>
                <span className="font-mono text-[10px] opacity-85">1600×900</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-background border border-border p-4 space-y-2.5">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              DESIGN TOKENS (JSON)
            </div>
            <pre className="text-[10px] font-mono text-muted-foreground bg-card p-3 rounded-xl border border-border max-h-44 overflow-auto">
              {jsonTokens}
            </pre>
            <button
              type="button"
              onClick={onCopyJson}
              className="w-full py-2 px-3 rounded-lg bg-[#0c0e12] hover:bg-primary text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedJson ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isEn ? "JSON Copied" : "JSON Copiado"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isEn ? "Copy JSON Tokens" : "Copiar Tokens JSON"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
