"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  FramedSettings,
  AspectRatio,
  PERSPECTIVE_PRESETS,
  LAYOUT_PRESETS,
} from "./types";
import {
  Maximize,
  MoveHorizontal,
  MoveVertical,
  Search,
  RotateCcw,
  RotateCw,
  ArrowUpDown,
  ArrowLeftRight,
  Box,
  Square,
  LayoutGrid,
} from "lucide-react";

interface RightSidebarProps {
  settings: FramedSettings;
  onUpdate: (updater: Partial<FramedSettings> | ((prev: FramedSettings) => FramedSettings)) => void;
  canvasDims: { w: number; h: number };
  exportScale: number;
  lang?: string;
}

type RatioOption = { label: string; value: AspectRatio };

const RATIO_GROUPS: { groupEs: string; groupEn: string; ratios: RatioOption[] }[] = [
  {
    groupEs: "Estudio",
    groupEn: "Studio",
    ratios: [
      { label: "Auto", value: "auto" },
      { label: "1:1", value: "1:1" },
      { label: "16:9", value: "16:9" },
      { label: "4:3", value: "4:3" },
    ],
  },
  {
    groupEs: "Redes",
    groupEn: "Social",
    ratios: [
      { label: "9:16", value: "9:16" },
      { label: "4:5", value: "4:5" },
      { label: "2:1", value: "2:1" },
      { label: "3:2", value: "3:2" },
    ],
  },
];

const SOCIAL_LABELS: Record<string, { es: string; en: string }> = {
  "9:16": { es: "Stories / Reels / TikTok", en: "Stories / Reels / TikTok" },
  "4:5": { es: "Feed de Instagram", en: "Instagram Feed" },
  "2:1": { es: "X / OpenGraph Banner", en: "X / OpenGraph Banner" },
  "3:2": { es: "LinkedIn / Dribbble", en: "LinkedIn / Dribbble" },
  "1:1": { es: "Cuadrado", en: "Square" },
  "16:9": { es: "Presentación / YouTube", en: "Widescreen / YouTube" },
  "4:3": { es: "Showcase clásico", en: "Classic Showcase" },
  auto: { es: "Proporción inteligente", en: "Smart auto-fit" },
};

function SliderRow({
  label,
  icon,
  value,
  min,
  max,
  step,
  unit = "",
  onChange,
  onReset,
  resetValue,
}: {
  label: string;
  icon: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (v: number) => void;
  onReset?: () => void;
  resetValue?: number;
}) {
  const isDirty = resetValue !== undefined && value !== resetValue;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">{icon}</span>
          <span className="text-[11px] font-semibold text-foreground">{label}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded text-muted-foreground tabular-nums">
            {value}
            {unit}
          </span>
          {onReset && isDirty && (
            <button
              type="button"
              onClick={onReset}
              className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title="Reset"
            >
              <RotateCcw size={10} />
            </button>
          )}
        </div>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(vals) => onChange(vals[0])}
      />
    </div>
  );
}

export function RightSidebar({
  settings,
  onUpdate,
  canvasDims,
  exportScale,
  lang = "es",
}: RightSidebarProps) {
  const isEn = lang === "en";

  const anyTransformDirty =
    settings.zoom !== 100 ||
    settings.tiltX !== 0 ||
    settings.tiltY !== 0 ||
    settings.rotateZ !== 0 ||
    settings.offsetX !== 0 ||
    settings.offsetY !== 0;

  return (
    <div className="w-full h-full flex flex-col font-accent bg-card text-foreground overflow-hidden">
      <div className="px-4 py-2.5 border-b border-border shrink-0 bg-[#faf9f5] flex items-center justify-between">
        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground">
          {isEn ? "Canvas & 3D" : "Lienzo y 3D"}
        </p>
        <span className="text-[10px] font-mono text-primary font-semibold tabular-nums">
          {canvasDims.w * exportScale}×{canvasDims.h * exportScale}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-5 custom-scrollbar">
        {/* ── Visual Layout Compositions (shots.so-inspired 1-click framing) ── */}
        <div className="space-y-2.5">
          <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground flex items-center gap-1.5">
            <LayoutGrid size={11} />
            <span>{isEn ? "Layout Composition" : "Composición"}</span>
          </Label>
          <div className="grid grid-cols-4 gap-1.5">
            {LAYOUT_PRESETS.map((layout) => {
              const s = layout.settings;
              const active =
                settings.offsetX === (s.offsetX ?? 0) &&
                settings.offsetY === (s.offsetY ?? 0) &&
                settings.tiltX === (s.tiltX ?? 0) &&
                settings.tiltY === (s.tiltY ?? 0);
              return (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => onUpdate(layout.settings)}
                  title={isEn ? layout.labelEn : layout.labelEs}
                  className={`group flex flex-col items-center gap-1 p-1 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-muted/60 border-border/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  <div
                    className={`w-full aspect-[4/3] rounded-md overflow-hidden relative flex items-center justify-center ${
                      active ? "bg-white/10" : "bg-card border border-border/60"
                    }`}
                  >
                    <div
                      className={`w-6 h-4 rounded-[2px] ${
                        active ? "bg-white" : "bg-foreground/35 group-hover:bg-foreground/60"
                      }`}
                      style={{
                        transform:
                          layout.id === "bottom-peek"
                            ? "translateY(7px)"
                            : layout.id === "top-peek"
                            ? "translateY(-7px)"
                            : layout.id === "right-bleed"
                            ? "translateX(8px) rotate(4deg)"
                            : layout.id === "left-bleed"
                            ? "translateX(-8px) rotate(-4deg)"
                            : layout.id === "corner-peek"
                            ? "translate(7px, 6px) rotate(-5deg)"
                            : layout.id === "iso-float"
                            ? "perspective(60px) rotateX(22deg) rotateY(-22deg) rotateZ(8deg)"
                            : layout.id === "hero-tilt"
                            ? "perspective(60px) rotateX(12deg) rotateY(-14deg)"
                            : "none",
                      }}
                    />
                  </div>
                  <span className="text-[8px] font-semibold truncate w-full text-center leading-none">
                    {isEn ? layout.labelEn : layout.labelEs}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full h-px bg-border" />

        {/* ── Aspect Ratio ── */}
        <div className="space-y-2.5">
          <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
            {isEn ? "Aspect Ratio" : "Proporción"}
          </Label>
          {RATIO_GROUPS.map((group) => (
            <div key={group.groupEn}>
              <p className="text-[9px] font-mono font-bold text-muted-foreground/70 uppercase tracking-wider mb-1">
                {isEn ? group.groupEn : group.groupEs}
              </p>
              <div className="grid grid-cols-4 gap-1">
                {group.ratios.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => onUpdate({ aspectRatio: r.value })}
                    title={isEn ? SOCIAL_LABELS[r.value].en : SOCIAL_LABELS[r.value].es}
                    className={`py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      settings.aspectRatio === r.value
                        ? "bg-[#0c0e12] text-white shadow-xs"
                        : "bg-muted/70 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[10px] text-muted-foreground">
            {isEn
              ? SOCIAL_LABELS[settings.aspectRatio]?.en
              : SOCIAL_LABELS[settings.aspectRatio]?.es}
          </p>
        </div>

        <div className="w-full h-px bg-border" />

        {/* ── Spacing & Outer Radius ── */}
        <div className="space-y-3">
          <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
            {isEn ? "Layout" : "Espaciado"}
          </Label>
          <SliderRow
            label={isEn ? "Padding" : "Margen"}
            icon={<Maximize size={12} />}
            value={settings.padding}
            min={0}
            max={160}
            step={4}
            unit="px"
            onChange={(v) => onUpdate({ padding: v })}
            onReset={() => onUpdate({ padding: 72 })}
            resetValue={72}
          />
          <SliderRow
            label={isEn ? "Canvas radius" : "Borde del lienzo"}
            icon={<Square size={12} />}
            value={settings.canvasRadius}
            min={0}
            max={48}
            step={2}
            unit="px"
            onChange={(v) => onUpdate({ canvasRadius: v })}
            onReset={() => onUpdate({ canvasRadius: 0 })}
            resetValue={0}
          />
        </div>

        <div className="w-full h-px bg-border" />

        {/* ── 3D Perspective Presets + Sliders ── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground flex items-center gap-1.5">
              <Box size={11} />
              <span>{isEn ? "3D Perspective" : "Perspectiva 3D"}</span>
            </Label>
            {anyTransformDirty && (
              <button
                type="button"
                onClick={() =>
                  onUpdate({
                    zoom: 100,
                    tiltX: 0,
                    tiltY: 0,
                    rotateZ: 0,
                    offsetX: 0,
                    offsetY: 0,
                  })
                }
                className="text-[9px] font-mono text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={9} />
                <span>{isEn ? "Reset" : "Restablecer"}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-1">
            {PERSPECTIVE_PRESETS.map((p) => {
              const active =
                settings.tiltX === p.tiltX &&
                settings.tiltY === p.tiltY &&
                settings.rotateZ === p.rotateZ;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() =>
                    onUpdate({
                      tiltX: p.tiltX,
                      tiltY: p.tiltY,
                      rotateZ: p.rotateZ,
                    })
                  }
                  className={`py-1.5 px-1 rounded-lg text-[9px] font-semibold transition-all border cursor-pointer truncate ${
                    active
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-muted/70 border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isEn ? p.labelEn : p.labelEs}
                </button>
              );
            })}
          </div>

          <SliderRow
            label="Zoom"
            icon={<Search size={12} />}
            value={settings.zoom}
            min={50}
            max={150}
            step={1}
            unit="%"
            onChange={(v) => onUpdate({ zoom: v })}
            onReset={() => onUpdate({ zoom: 100 })}
            resetValue={100}
          />
          <SliderRow
            label="Tilt X"
            icon={<MoveHorizontal size={12} />}
            value={settings.tiltX}
            min={-35}
            max={35}
            step={1}
            unit="°"
            onChange={(v) => onUpdate({ tiltX: v })}
            onReset={() => onUpdate({ tiltX: 0 })}
            resetValue={0}
          />
          <SliderRow
            label="Tilt Y"
            icon={<MoveVertical size={12} />}
            value={settings.tiltY}
            min={-35}
            max={35}
            step={1}
            unit="°"
            onChange={(v) => onUpdate({ tiltY: v })}
            onReset={() => onUpdate({ tiltY: 0 })}
            resetValue={0}
          />
          <SliderRow
            label={isEn ? "Rotate Z" : "Rotación Z"}
            icon={<RotateCw size={12} />}
            value={settings.rotateZ}
            min={-25}
            max={25}
            step={1}
            unit="°"
            onChange={(v) => onUpdate({ rotateZ: v })}
            onReset={() => onUpdate({ rotateZ: 0 })}
            resetValue={0}
          />
        </div>

        <div className="w-full h-px bg-border" />

        {/* ── Position (3x3 Snap Pad + X/Y Offset) ── */}
        <div className="space-y-3 pb-4">
          <div className="flex items-center justify-between">
            <Label className="text-[10px] font-mono uppercase font-bold tracking-widest text-muted-foreground">
              {isEn ? "Position & Snap" : "Posición y Anclaje"}
            </Label>
            {(settings.offsetX !== 0 || settings.offsetY !== 0) && (
              <button
                type="button"
                onClick={() => onUpdate({ offsetX: 0, offsetY: 0 })}
                className="text-[9px] font-mono text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={9} />
                <span>{isEn ? "Center" : "Centrar"}</span>
              </button>
            )}
          </div>

          {/* 3x3 Quick Snap Alignment Matrix */}
          <div className="grid grid-cols-3 gap-1 bg-muted/70 p-1.5 rounded-xl border border-border/60">
            {[
              { x: -160, y: -120, label: "TL" },
              { x: 0, y: -130, label: "T" },
              { x: 160, y: -120, label: "TR" },
              { x: -170, y: 0, label: "L" },
              { x: 0, y: 0, label: "C" },
              { x: 170, y: 0, label: "R" },
              { x: -160, y: 120, label: "BL" },
              { x: 0, y: 130, label: "B" },
              { x: 160, y: 120, label: "BR" },
            ].map((pt) => {
              const active = settings.offsetX === pt.x && settings.offsetY === pt.y;
              return (
                <button
                  key={pt.label}
                  type="button"
                  onClick={() => onUpdate({ offsetX: pt.x, offsetY: pt.y })}
                  title={`${pt.x}px, ${pt.y}px`}
                  className={`h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    active
                      ? "bg-[#0c0e12] text-white shadow-xs"
                      : "bg-card hover:bg-background text-muted-foreground hover:text-foreground border border-border/50"
                  }`}
                >
                  <span
                    className={`rounded-full ${
                      pt.label === "C" ? "w-2 h-2" : "w-1.5 h-1.5"
                    } ${active ? "bg-white" : "bg-current"}`}
                  />
                </button>
              );
            })}
          </div>

          <SliderRow
            label={isEn ? "X offset" : "Desplaz. X"}
            icon={<ArrowLeftRight size={12} />}
            value={settings.offsetX}
            min={-300}
            max={300}
            step={2}
            unit="px"
            onChange={(v) => onUpdate({ offsetX: v })}
            onReset={() => onUpdate({ offsetX: 0 })}
            resetValue={0}
          />
          <SliderRow
            label={isEn ? "Y offset" : "Desplaz. Y"}
            icon={<ArrowUpDown size={12} />}
            value={settings.offsetY}
            min={-300}
            max={300}
            step={2}
            unit="px"
            onChange={(v) => onUpdate({ offsetY: v })}
            onReset={() => onUpdate({ offsetY: 0 })}
            resetValue={0}
          />
          <p className="text-[10px] text-muted-foreground leading-relaxed bg-[#faf9f5] border border-border rounded-xl p-2.5">
            {isEn
              ? "Tip: Drag directly on the canvas to position your mockup, or double-click to center."
              : "Tip: Arrastra directamente en el lienzo para mover tu mockup, o haz doble clic para centrarlo."}
          </p>
        </div>
      </div>
    </div>
  );
}
