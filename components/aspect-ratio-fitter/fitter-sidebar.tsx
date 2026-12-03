"use client";

import React, { useRef } from "react";
import {
  Frame,
  Layers,
  Maximize2,
  ArrowLeftRight,
  Upload,
  X,
  Plus,
  Trash2,
  Shuffle,
  Box,
} from "lucide-react";
import {
  AspectRatioSettings,
  BackdropType,
  BackdropGradientMode,
  ExportImageFormat,
} from "./types";
import {
  RATIO_PRESETS,
  SOLID_SWATCHES,
  GRADIENT_PRESETS,
  EXTRA_STOP_PALETTE,
  FRAME_OPTIONS,
  THREE_D_PRESETS,
} from "./presets";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export type SidebarTab = "canvas" | "backdrop" | "frame";

interface FitterSidebarProps {
  settings: AspectRatioSettings;
  setSettings: React.Dispatch<React.SetStateAction<AspectRatioSettings>>;
  sidebarTab: SidebarTab;
  setSidebarTab: (tab: SidebarTab) => void;
  isEn: boolean;
  hasCustomTransform: boolean;
  onResetTransform3D: () => void;
}

export function FitterSidebar({
  settings,
  setSettings,
  sidebarTab,
  setSidebarTab,
  isEn,
  hasCustomTransform,
  onResetTransform3D,
}: FitterSidebarProps) {
  const bgFileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadBgImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      if (result) {
        setSettings((s) => ({
          ...s,
          backgroundType: "image",
          backgroundImageSrc: result,
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const flipCustomRatio = () => {
    setSettings((s) => ({
      ...s,
      customWidth: s.customHeight,
      customHeight: s.customWidth,
    }));
  };

  // Multi-color Gradient helpers (2 to 4 colors)
  const handleAddGradientColor = () => {
    setSettings((s) => {
      if (s.gradientColors.length >= 4) return s;
      const nextColor =
        EXTRA_STOP_PALETTE.find((c) => !s.gradientColors.includes(c)) || "#ff4d00";
      return { ...s, gradientColors: [...s.gradientColors, nextColor] };
    });
  };

  const handleUpdateGradientColor = (idx: number, hex: string) => {
    setSettings((s) => ({
      ...s,
      gradientColors: s.gradientColors.map((c, i) => (i === idx ? hex : c)),
    }));
  };

  const handleRemoveGradientColor = (idx: number) => {
    setSettings((s) => {
      if (s.gradientColors.length <= 2) return s;
      return {
        ...s,
        gradientColors: s.gradientColors.filter((_, i) => i !== idx),
      };
    });
  };

  const handleReverseGradientColors = () => {
    setSettings((s) => ({
      ...s,
      gradientColors: [...s.gradientColors].reverse(),
    }));
  };

  const handleShuffleGradientColors = () => {
    setSettings((s) => {
      const copy = [...s.gradientColors];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return { ...s, gradientColors: copy };
    });
  };

  const frameSupportsColor =
    settings.frameStyle === "gallery" ||
    settings.frameStyle === "museum" ||
    settings.frameStyle === "polaroid" ||
    settings.frameStyle === "editorial" ||
    settings.frameStyle === "neon";

  return (
    <aside className="w-full lg:w-[375px] border-t lg:border-t-0 lg:border-r border-border bg-card flex flex-col shrink-0 order-2 lg:order-1 lg:overflow-y-auto">
      {/* Sidebar Tabs */}
      <div className="p-3 border-b border-border bg-background/60">
        <div
          role="tablist"
          aria-label={isEn ? "Framing controls" : "Controles de encuadre"}
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-border"
        >
          {(
            [
              { id: "canvas", icon: Maximize2, label: isEn ? "Canvas 3D" : "Lienzo 3D" },
              { id: "backdrop", icon: Layers, label: isEn ? "Backdrop" : "Fondo" },
              { id: "frame", icon: Frame, label: isEn ? "Frames" : "Marcos" },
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
                onClick={() => setSidebarTab(tab.id)}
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

      {/* TAB 1: CANVAS RATIO, SCALE & 3D POSITION (X, Y, Z + TILT) */}
      {sidebarTab === "canvas" && (
        <div className="p-5 space-y-5">
          {/* Aspect Ratio Visual Selector */}
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Aspect Ratio & Custom" : "Proporción y Formato Libre"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {RATIO_PRESETS.map((opt) => {
                const active = settings.ratio === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSettings((s) => ({ ...s, ratio: opt.value }))}
                    className={`px-3 py-1.5 rounded-xl text-left transition-all border flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? "bg-[#0c0e12] text-white border-[#0c0e12] shadow-xs"
                        : "bg-background text-foreground border-border hover:border-foreground/35"
                    }`}
                  >
                    <span className="font-mono text-xs font-bold">{opt.label}</span>
                    <span
                      className={`text-[10px] truncate ${
                        active ? "text-slate-300" : "text-muted-foreground"
                      }`}
                    >
                      {isEn ? opt.subEn : opt.subEs}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Free Ratio W × H Inputs */}
            {settings.ratio === "custom" && (
              <div className="p-3 rounded-xl bg-muted/60 border border-border space-y-2.5 mt-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase text-primary">
                    {isEn ? "FREE CUSTOM RATIO" : "PROPORCIÓN LIBRE (W : H)"}
                  </span>
                  <button
                    type="button"
                    onClick={flipCustomRatio}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-card border border-border font-mono text-[10px] text-foreground hover:border-primary cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>W ⇄ H</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor="custom-ratio-w"
                      className="text-[10px] font-mono text-muted-foreground block mb-1"
                    >
                      {isEn ? "Width" : "Ancho"}
                    </label>
                    <input
                      id="custom-ratio-w"
                      type="number"
                      min={1}
                      max={4000}
                      value={settings.customWidth}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          customWidth: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-card border border-border font-mono text-xs text-foreground"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-ratio-h"
                      className="text-[10px] font-mono text-muted-foreground block mb-1"
                    >
                      {isEn ? "Height" : "Alto"}
                    </label>
                    <input
                      id="custom-ratio-h"
                      type="number"
                      min={1}
                      max={4000}
                      value={settings.customHeight}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          customHeight: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg bg-card border border-border font-mono text-xs text-foreground"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Foreground Scale (15% to 180%) */}
          <div className="space-y-2 pt-3 border-t border-border">
            <div className="flex justify-between items-center">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Image Scale (15%–180%)" : "Tamaño de imagen (15%–180%)"}
              </Label>
              <span className="text-xs font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border text-foreground tabular-nums">
                {settings.scale}%
              </span>
            </div>
            <Slider
              min={15}
              max={180}
              step={1}
              value={[settings.scale]}
              onValueChange={([val]) => setSettings((s) => ({ ...s, scale: val }))}
            />
            <div className="grid grid-cols-4 gap-1.5">
              {[55, 80, 100, 135].map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setSettings((s) => ({ ...s, scale: sc }))}
                  className={`py-1 rounded-md font-mono text-[10px] font-semibold border cursor-pointer transition-colors ${
                    settings.scale === sc
                      ? "bg-primary text-white border-primary"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {sc}%
                </button>
              ))}
            </div>
          </div>

          {/* 3D POSITION (X, Y, Z) & PERSPECTIVE */}
          <div className="space-y-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider inline-flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5 text-[#ff4d00]" />
                <span>{isEn ? "3D Position & Perspective" : "Posición 3D (X · Y · Z)"}</span>
              </Label>
              {hasCustomTransform && (
                <button
                  type="button"
                  onClick={onResetTransform3D}
                  className="text-[10px] font-mono font-bold text-primary hover:underline cursor-pointer"
                >
                  {isEn ? "Reset 3D" : "Reset 3D"}
                </button>
              )}
            </div>

            {/* Quick 3D Perspective Presets */}
            <div className="grid grid-cols-4 gap-1">
              {THREE_D_PRESETS.map((p) => {
                const active =
                  settings.rotateX === p.rx &&
                  settings.rotateY === p.ry &&
                  settings.rotateZ === p.rz &&
                  settings.offsetZ === p.oz;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({
                        ...s,
                        rotateX: p.rx,
                        rotateY: p.ry,
                        rotateZ: p.rz,
                        offsetZ: p.oz,
                      }))
                    }
                    className={`py-1.5 rounded-lg font-mono text-[10px] font-bold border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                        : "bg-background text-muted-foreground border-border hover:text-foreground"
                    }`}
                  >
                    {isEn ? p.en : p.es}
                  </button>
                );
              })}
            </div>

            {/* X, Y, Z Position Sliders */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span className="font-bold text-foreground">X</span>
                  <span>{settings.offsetX}%</span>
                </div>
                <Slider
                  min={-50}
                  max={50}
                  step={1}
                  value={[settings.offsetX]}
                  onValueChange={([val]) => setSettings((s) => ({ ...s, offsetX: val }))}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span className="font-bold text-foreground">Y</span>
                  <span>{settings.offsetY}%</span>
                </div>
                <Slider
                  min={-50}
                  max={50}
                  step={1}
                  value={[settings.offsetY]}
                  onValueChange={([val]) => setSettings((s) => ({ ...s, offsetY: val }))}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span className="font-bold text-[#ff4d00]">Z</span>
                  <span>{settings.offsetZ}</span>
                </div>
                <Slider
                  min={-40}
                  max={40}
                  step={1}
                  value={[settings.offsetZ]}
                  onValueChange={([val]) => setSettings((s) => ({ ...s, offsetZ: val }))}
                />
              </div>
            </div>

            {/* 3D Rotation Sliders (Tilt X, Tilt Y, Roll Z) */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span>Tilt X</span>
                  <span>{settings.rotateX}°</span>
                </div>
                <Slider
                  min={-35}
                  max={35}
                  step={1}
                  value={[settings.rotateX]}
                  onValueChange={([val]) => setSettings((s) => ({ ...s, rotateX: val }))}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span>Tilt Y</span>
                  <span>{settings.rotateY}°</span>
                </div>
                <Slider
                  min={-35}
                  max={35}
                  step={1}
                  value={[settings.rotateY]}
                  onValueChange={([val]) => setSettings((s) => ({ ...s, rotateY: val }))}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                  <span>Rot Z</span>
                  <span>{settings.rotateZ}°</span>
                </div>
                <Slider
                  min={-45}
                  max={45}
                  step={1}
                  value={[settings.rotateZ]}
                  onValueChange={([val]) => setSettings((s) => ({ ...s, rotateZ: val }))}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BACKDROP STUDIO (BLUR, SOLID, MULTI-MODE 2-4 COLOR GRADIENT, IMAGE, TRANSPARENT) */}
      {sidebarTab === "backdrop" && (
        <div className="p-5 space-y-5">
          {/* 5 Backdrop Modes */}
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Backdrop Mode" : "Tipo de fondo"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "blur", es: "Desenfoque", en: "Smart Blur" },
                  { id: "color", es: "Color sólido", en: "Solid Color" },
                  { id: "gradient", es: "Degradado", en: "Gradient" },
                  { id: "image", es: "Imagen propia", en: "Custom Image" },
                  { id: "transparent", es: "Transparente (PNG)", en: "Transparent (PNG)" },
                ] as Array<{ id: BackdropType; es: string; en: string }>
              ).map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() =>
                    setSettings((s) => ({ ...s, backgroundType: mode.id }))
                  }
                  className={`px-3 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                    idx === 4 ? "col-span-2" : ""
                  } ${
                    settings.backgroundType === mode.id
                      ? "bg-[#0c0e12] text-white border-[#0c0e12] shadow-xs"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {isEn ? mode.en : mode.es}
                </button>
              ))}
            </div>
          </div>

          {/* BLUR CONTROLS */}
          {settings.backgroundType === "blur" && (
            <div className="space-y-4 pt-2 border-t border-border">
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-muted-foreground uppercase font-bold">
                    {isEn ? "Blur Radius" : "Desenfoque"}
                  </span>
                  <span className="text-foreground font-bold">{settings.blurAmount}px</span>
                </div>
                <Slider
                  min={0}
                  max={50}
                  step={1}
                  value={[settings.blurAmount]}
                  onValueChange={([val]) =>
                    setSettings((s) => ({ ...s, blurAmount: val }))
                  }
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-muted-foreground uppercase font-bold">
                    {isEn ? "Backdrop Dim" : "Oscurecer fondo"}
                  </span>
                  <span className="text-foreground font-bold">{settings.backdropDim}%</span>
                </div>
                <Slider
                  min={0}
                  max={60}
                  step={1}
                  value={[settings.backdropDim]}
                  onValueChange={([val]) =>
                    setSettings((s) => ({ ...s, backdropDim: val }))
                  }
                />
              </div>
            </div>
          )}

          {/* SOLID COLOR CONTROLS */}
          {settings.backgroundType === "color" && (
            <div className="space-y-3 pt-2 border-t border-border">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Solid Swatches" : "Colores de estudio"}
              </Label>
              <div className="grid grid-cols-4 gap-2">
                {SOLID_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Color ${hex}`}
                    onClick={() =>
                      setSettings((s) => ({ ...s, backgroundColor: hex }))
                    }
                    className={`h-9 rounded-lg border transition-transform cursor-pointer hover:scale-105 ${
                      settings.backgroundColor.toLowerCase() === hex
                        ? "ring-2 ring-primary ring-offset-1 border-primary"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <input
                  type="color"
                  aria-label={isEn ? "Custom backdrop color" : "Color personalizado"}
                  value={settings.backgroundColor}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, backgroundColor: e.target.value }))
                  }
                  className="w-9 h-9 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
                />
                <span className="font-mono text-xs font-bold uppercase text-foreground">
                  {settings.backgroundColor}
                </span>
              </div>
            </div>
          )}

          {/* ADVANCED MULTI-MODE 2-TO-4 COLOR GRADIENT CONTROLS */}
          {settings.backgroundType === "gradient" && (
            <div className="space-y-4 pt-2 border-t border-border">
              {/* 4 Gradient Styles (Linear, Radial, Conic, Mesh) */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                  {isEn ? "Gradient Style" : "Estilo de degradado"}
                </Label>
                <div className="grid grid-cols-4 gap-1">
                  {(
                    [
                      { id: "linear", es: "Lineal", en: "Linear" },
                      { id: "radial", es: "Radial", en: "Radial" },
                      { id: "conic", es: "Cónico", en: "Conic" },
                      { id: "mesh", es: "Mesh", en: "Mesh" },
                    ] as Array<{ id: BackdropGradientMode; es: string; en: string }>
                  ).map((gm) => (
                    <button
                      key={gm.id}
                      type="button"
                      onClick={() =>
                        setSettings((s) => ({ ...s, gradientMode: gm.id }))
                      }
                      className={`py-1.5 rounded-lg font-mono text-[10px] font-bold border transition-colors cursor-pointer ${
                        settings.gradientMode === gm.id
                          ? "bg-primary text-white border-primary"
                          : "bg-background text-muted-foreground border-border hover:text-foreground"
                      }`}
                    >
                      {isEn ? gm.en : gm.es}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic 2-to-4 Color Stops */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {isEn
                      ? `COLORS (${settings.gradientColors.length}/4)`
                      : `COLORES (${settings.gradientColors.length}/4)`}
                  </span>
                  <button
                    type="button"
                    onClick={handleAddGradientColor}
                    disabled={settings.gradientColors.length >= 4}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0c0e12] hover:bg-primary disabled:opacity-40 disabled:cursor-not-allowed text-white text-[10px] font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{isEn ? "Add color" : "Añadir color"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {settings.gradientColors.map((hex, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-1.5 p-1.5 rounded-xl border border-border bg-background"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="color"
                          aria-label={`Gradient color ${idx + 1}`}
                          value={hex}
                          onChange={(e) =>
                            handleUpdateGradientColor(idx, e.target.value)
                          }
                          className="w-7 h-7 rounded-md cursor-pointer border-0 bg-transparent shrink-0"
                        />
                        <span className="font-mono text-[10px] font-bold uppercase text-foreground truncate">
                          {hex}
                        </span>
                      </div>
                      {settings.gradientColors.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveGradientColor(idx)}
                          aria-label={isEn ? "Remove color" : "Quitar color"}
                          className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={handleReverseGradientColors}
                    className="inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-background hover:bg-muted border border-border text-[10px] font-semibold text-foreground cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3 h-3 text-primary" />
                    <span>{isEn ? "Invert" : "Invertir"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShuffleGradientColors}
                    className="inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-background hover:bg-muted border border-border text-[10px] font-semibold text-foreground cursor-pointer"
                  >
                    <Shuffle className="w-3 h-3 text-primary" />
                    <span>{isEn ? "Shuffle" : "Mezclar"}</span>
                  </button>
                </div>
              </div>

              {/* Angle Control (Linear & Conic) */}
              {(settings.gradientMode === "linear" ||
                settings.gradientMode === "conic") && (
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-muted-foreground uppercase font-bold">
                      {isEn ? "Angle" : "Ángulo"}
                    </span>
                    <span className="text-foreground font-bold">
                      {settings.gradientAngle}°
                    </span>
                  </div>
                  <Slider
                    min={0}
                    max={360}
                    step={1}
                    value={[settings.gradientAngle]}
                    onValueChange={([val]) =>
                      setSettings((s) => ({ ...s, gradientAngle: val }))
                    }
                  />
                </div>
              )}

              {/* Curated Multi-Color Presets */}
              <div className="space-y-1.5 pt-2 border-t border-border">
                <Label className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                  {isEn ? "Curated Presets" : "Degradados curados"}
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {GRADIENT_PRESETS.map((g) => (
                    <button
                      key={g.name}
                      type="button"
                      title={g.name}
                      onClick={() =>
                        setSettings((s) => ({
                          ...s,
                          gradientMode: g.mode,
                          gradientColors: [...g.colors],
                          gradientAngle: g.angle,
                        }))
                      }
                      className="h-10 rounded-xl border border-black/15 hover:scale-105 transition-transform cursor-pointer shadow-xs relative overflow-hidden"
                      style={{
                        background: `linear-gradient(${g.angle}deg, ${g.colors.join(", ")})`,
                      }}
                    >
                      <span className="absolute bottom-0.5 right-1 text-[8px] font-mono uppercase text-white/90 drop-shadow">
                        {g.mode}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CUSTOM BACKGROUND IMAGE UPLOADER */}
          {settings.backgroundType === "image" && (
            <div className="space-y-4 pt-2 border-t border-border">
              <input
                ref={bgFileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadBgImage}
                className="hidden"
              />

              {settings.backgroundImageSrc ? (
                <div className="relative rounded-xl overflow-hidden border border-border bg-muted aspect-[16/9]">
                  <img
                    src={settings.backgroundImageSrc}
                    alt="Custom backdrop"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => bgFileInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-md bg-[#0c0e12]/85 text-white text-[10px] font-mono font-semibold cursor-pointer hover:bg-primary"
                    >
                      {isEn ? "Change" : "Cambiar"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings((s) => ({ ...s, backgroundImageSrc: null }))
                      }
                      aria-label={isEn ? "Remove background image" : "Quitar imagen de fondo"}
                      className="p-1 rounded-md bg-[#0c0e12]/85 text-white hover:bg-destructive cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => bgFileInputRef.current?.click()}
                  className="w-full py-6 px-4 rounded-xl border-2 border-dashed border-border hover:border-primary bg-background hover:bg-muted/40 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer"
                >
                  <Upload className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold text-foreground">
                    {isEn ? "Upload background image" : "Subir imagen de fondo"}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    PNG · JPG · WebP · 100% Local
                  </span>
                </button>
              )}

              {/* Quick Studio Demo Backdrops */}
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] font-bold uppercase text-muted-foreground">
                  {isEn ? "Or pick a studio backdrop:" : "O prueba un fondo de estudio:"}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { src: "/demos/coffee.jpg", name: "Warm" },
                    { src: "/demos/shoes.jpg", name: "Concrete" },
                    { src: "/demos/car.jpg", name: "Forest" },
                  ].map((item) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() =>
                        setSettings((s) => ({
                          ...s,
                          backgroundType: "image",
                          backgroundImageSrc: item.src,
                        }))
                      }
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden border cursor-pointer transition-all ${
                        settings.backgroundImageSrc === item.src
                          ? "ring-2 ring-primary border-primary"
                          : "border-border hover:border-foreground/40"
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Blur & Dim on Custom Background Image */}
              <div className="space-y-3 pt-2 border-t border-border">
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-muted-foreground uppercase font-bold">
                      {isEn ? "Backdrop Blur" : "Desenfoque de fondo"}
                    </span>
                    <span className="font-bold">{settings.blurAmount}px</span>
                  </div>
                  <Slider
                    min={0}
                    max={40}
                    step={1}
                    value={[settings.blurAmount]}
                    onValueChange={([val]) =>
                      setSettings((s) => ({ ...s, blurAmount: val }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-muted-foreground uppercase font-bold">
                      {isEn ? "Backdrop Dim" : "Oscurecer fondo"}
                    </span>
                    <span className="font-bold">{settings.backdropDim}%</span>
                  </div>
                  <Slider
                    min={0}
                    max={60}
                    step={1}
                    value={[settings.backdropDim]}
                    onValueChange={([val]) =>
                      setSettings((s) => ({ ...s, backdropDim: val }))
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* TRANSPARENT INFO */}
          {settings.backgroundType === "transparent" && (
            <div className="p-3.5 rounded-xl bg-muted/60 border border-border text-xs text-muted-foreground leading-relaxed">
              {isEn
                ? "Exports a crisp transparent PNG preserving alpha channel around your fitted image."
                : "Exporta un archivo PNG transparente conservando el canal alpha alrededor de tu imagen."}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: 10 ARTISTIC & HARDWARE FRAMES, RADIUS, SHADOW & EXPORT */}
      {sidebarTab === "frame" && (
        <div className="p-5 space-y-5">
          {/* 10 Frame Styles in crisp 2-col grid */}
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Frame Styles (10)" : "Estilos de marco (10)"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {FRAME_OPTIONS.map((f) => {
                const active = settings.frameStyle === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSettings((s) => ({ ...s, frameStyle: f.id }))}
                    className={`px-3 py-2 rounded-xl text-left border transition-all flex flex-col gap-0.5 cursor-pointer ${
                      active
                        ? "bg-[#0c0e12] text-white border-[#0c0e12] shadow-xs"
                        : "bg-background text-foreground border-border hover:border-foreground/35"
                    }`}
                  >
                    <span className="text-xs font-bold truncate">
                      {isEn ? f.en : f.es}
                    </span>
                    <span
                      className={`font-mono text-[9px] truncate ${
                        active ? "text-slate-300" : "text-muted-foreground"
                      }`}
                    >
                      {isEn ? f.descEn : f.descEs}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frame / Neon Color */}
          {frameSupportsColor && (
            <div className="space-y-2 pt-2 border-t border-border">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {settings.frameStyle === "neon"
                  ? isEn
                    ? "Neon Glow Color"
                    : "Color del neón"
                  : isEn
                  ? "Frame Color"
                  : "Color del marco"}
              </Label>
              <div className="flex flex-wrap items-center gap-2">
                {(settings.frameStyle === "neon"
                  ? ["#1e40ff", "#ff4d00", "#10b981", "#ec4899", "#38bdf8"]
                  : ["#ffffff", "#f4f3ef", "#0c0e12", "#1e2330", "#1e40ff"]
                ).map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSettings((s) => ({ ...s, frameColor: col }))}
                    className={`w-7 h-7 rounded-lg border cursor-pointer ${
                      settings.frameColor.toLowerCase() === col
                        ? "ring-2 ring-primary ring-offset-1 border-primary"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: col }}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Custom frame color"
                  value={settings.frameColor}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, frameColor: e.target.value }))
                  }
                  className="w-7 h-7 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
                />
              </div>
            </div>
          )}

          {/* Border Radius */}
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-muted-foreground uppercase font-bold">
                {isEn ? "Corner Radius" : "Redondeo de esquinas"}
              </span>
              <span className="font-bold text-foreground">{settings.borderRadius}px</span>
            </div>
            <Slider
              min={0}
              max={48}
              step={1}
              value={[settings.borderRadius]}
              onValueChange={([val]) =>
                setSettings((s) => ({ ...s, borderRadius: val }))
              }
            />
          </div>

          {/* Drop Shadow */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-muted-foreground uppercase font-bold">
                {isEn ? "Elevation Shadow" : "Sombra física"}
              </span>
              <span className="font-bold text-foreground">
                {settings.shadowIntensity}%
              </span>
            </div>
            <Slider
              min={0}
              max={100}
              step={1}
              value={[settings.shadowIntensity]}
              onValueChange={([val]) =>
                setSettings((s) => ({ ...s, shadowIntensity: val }))
              }
            />
          </div>

          {/* Export Format Selector */}
          <div className="space-y-2 pt-3 border-t border-border">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Export Format" : "Formato de descarga"}
            </Label>
            <div className="grid grid-cols-3 gap-1.5">
              {(["png", "jpg", "webp"] as ExportImageFormat[]).map((fmt) => {
                const forcedPng =
                  settings.backgroundType === "transparent" && fmt !== "png";
                const active =
                  (settings.backgroundType === "transparent"
                    ? "png"
                    : settings.exportFormat) === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    disabled={forcedPng}
                    onClick={() =>
                      setSettings((s) => ({ ...s, exportFormat: fmt }))
                    }
                    className={`py-2 rounded-lg font-mono text-xs font-bold uppercase border transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                      active
                        ? "bg-primary text-white border-primary"
                        : "bg-background text-muted-foreground border-border hover:text-foreground"
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
