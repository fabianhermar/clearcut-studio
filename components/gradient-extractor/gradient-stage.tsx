"use client";

import { Check, Copy } from "lucide-react";
import { GradientSettings, GradientStop } from "./types";

export type StageContext = "poster" | "ui-card" | "typography";

interface GradientStageProps {
  isEn: boolean;
  settings: GradientSettings;
  stops: GradientStop[];
  selectedStopIdx: number;
  onSelectStop: (idx: number) => void;
  cssGradient: string;
  isProcessing: boolean;
  stageContext: StageContext;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

export function GradientStage({
  isEn,
  settings,
  stops,
  selectedStopIdx,
  onSelectStop,
  cssGradient,
  isProcessing,
  stageContext,
  copiedKey,
  onCopy,
}: GradientStageProps) {
  const avgLuminanceDark =
    stops.length > 0
      ? stops.reduce((acc, s) => acc + s.contrastWhite, 0) / stops.length >= 4.2
      : true;

  return (
    <>
      {/* Darkroom Framed Panoramic Gradient Canvas */}
      <div className="rounded-[1.5rem] bg-[#0c0e12] p-3 border border-[#242936] darkroom-chassis">
        <div
          className="w-full min-h-[260px] sm:min-h-[340px] rounded-2xl relative overflow-hidden flex items-center justify-center p-6 transition-all duration-300"
          style={{
            background: cssGradient !== "none" ? cssGradient : "#14171f",
          }}
        >
          {/* Optional Subtle Optical Grain Overlay */}
          {settings.grain > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-overlay"
              style={{
                opacity: settings.grain / 100,
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.65) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.65) 1px, transparent 0)",
                backgroundSize: "4px 4px",
                backgroundPosition: "0 0, 2px 2px",
              }}
            />
          )}

          {/* Optical Corner Marks */}
          <span className="pointer-events-none absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-white/45" />
          <span className="pointer-events-none absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-white/45" />
          <span className="pointer-events-none absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-white/45" />
          <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-white/45" />

          {isProcessing && (
            <div className="absolute inset-0 bg-[#0c0e12]/60 backdrop-blur-xs flex items-center justify-center z-20">
              <span className="text-white text-xs font-mono bg-[#0c0e12] px-4 py-2 rounded-full border border-white/20">
                {isEn ? "QUANTIZING CHROMA..." : "CUANTIZANDO PALETA..."}
              </span>
            </div>
          )}

          {/* Live Preview Context: UI Card */}
          {stageContext === "ui-card" && (
            <div className="relative z-10 max-w-sm w-full rounded-2xl bg-[#0c0e12]/68 backdrop-blur-xl border border-white/20 p-5 text-white shadow-2xl space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono text-white/75">
                <span>CLEARCUT // CHROMA UI</span>
                <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">
                  {settings.type.toUpperCase()}
                </span>
              </div>
              <h3 className="text-xl font-heading font-bold tracking-tight">
                {isEn ? "Surface Depth Preview" : "Vista previa en tarjeta UI"}
              </h3>
              <p className="text-xs text-white/75 leading-relaxed">
                {isEn
                  ? "Evaluate glassmorphism contrast and readability directly over your extracted gradient."
                  : "Evalúa contraste, desenfoque de cristal y legibilidad directamente sobre tu degradado."}
              </p>
              <div className="flex items-center gap-2 pt-1">
                {stops.slice(0, 5).map((s) => (
                  <span
                    key={s.id}
                    className="w-5 h-5 rounded-full border border-white/40 shadow-sm"
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Live Preview Context: Monumental Typography */}
          {stageContext === "typography" && (
            <div
              className={`relative z-10 text-center max-w-xl px-4 ${
                avgLuminanceDark ? "text-white" : "text-[#0c0e12]"
              }`}
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-80 mb-2">
                OPTICAL CHROMA SPECIMEN
              </div>
              <h3 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-[-0.04em] leading-[0.98]">
                {isEn ? "Extracted from light." : "Extraído de la luz."}
              </h3>
            </div>
          )}

          {/* Bottom Telemetry Pill */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="px-3 py-1.5 rounded-lg bg-[#0c0e12]/80 backdrop-blur-md border border-white/15 text-white font-mono text-[11px]">
              {settings.type === "linear"
                ? `linear-gradient(${settings.angle}deg)`
                : settings.type === "conic"
                ? `conic-gradient(${settings.angle}deg)`
                : settings.type === "mesh"
                ? "mesh-gradient(organic)"
                : "radial-gradient(circle)"}{" "}
              · {stops.length} {isEn ? "stops" : "paradas"}
            </span>
          </div>
        </div>
      </div>

      {/* Swiss Optical Pantone Swatch Grid */}
      <section
        aria-label={
          isEn ? "Extracted Color Swatches" : "Muestras de color extraídas"
        }
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            {isEn
              ? "EXTRACTED CHROMA SPECIMENS (CLICK TO TARGET EYEDROPPER OR COPY)"
              : "MUESTRAS CROMÁTICAS (CLIC PARA COPIAR HEX / RGB / HSL)"}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {stops.map((color, i) => {
            const hexKey = `hex-${i}`;
            const rgbKey = `rgb-${i}`;
            const hslKey = `hsl-${i}`;
            const isSelected = selectedStopIdx === i;
            const bestTextWhite = color.contrastWhite >= color.contrastBlack;
            const bestRatio = Math.max(color.contrastWhite, color.contrastBlack);
            const wcagGrade =
              bestRatio >= 7 ? "AAA" : bestRatio >= 4.5 ? "AA" : "LARGE";

            return (
              <div
                key={color.id}
                onClick={() => onSelectStop(i)}
                className={`rounded-2xl bg-card border overflow-hidden transition-all tactile-surface cursor-pointer ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-foreground/30"
                }`}
              >
                <div
                  className="h-20 p-3 flex flex-col justify-between"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        bestTextWhite
                          ? "bg-black/30 text-white"
                          : "bg-white/45 text-[#0c0e12]"
                      }`}
                    >
                      0{i + 1} · {color.position}%
                    </span>
                    <span
                      className={`font-mono text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        bestTextWhite
                          ? "bg-black/30 text-white"
                          : "bg-white/45 text-[#0c0e12]"
                      }`}
                    >
                      {bestRatio}:1 {wcagGrade}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 space-y-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopy(color.hex, hexKey);
                    }}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-muted/60 hover:bg-muted border border-border text-xs font-mono font-bold text-foreground cursor-pointer transition-colors"
                  >
                    <span>{color.hex}</span>
                    {copiedKey === hexKey ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="w-3 h-3 text-muted-foreground" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopy(color.rgb, rgbKey);
                    }}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-md hover:bg-muted text-[10px] font-mono text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  >
                    <span className="truncate">{color.rgb}</span>
                    {copiedKey === rgbKey ? (
                      <Check className="w-3 h-3 text-emerald-700 shrink-0" />
                    ) : (
                      <Copy className="w-2.5 h-2.5 opacity-60 shrink-0" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopy(color.hsl, hslKey);
                    }}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-1 rounded-md hover:bg-muted text-[10px] font-mono text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  >
                    <span className="truncate">{color.hsl}</span>
                    {copiedKey === hslKey ? (
                      <Check className="w-3 h-3 text-emerald-700 shrink-0" />
                    ) : (
                      <Copy className="w-2.5 h-2.5 opacity-60 shrink-0" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Live CSS Strip */}
      <div className="bg-[#0c0e12] text-white border border-[#242936] rounded-2xl flex flex-col sm:flex-row sm:items-center overflow-hidden shadow-sm">
        <div className="flex-1 px-4 py-3.5 font-mono text-xs text-slate-200 overflow-x-auto whitespace-nowrap">
          <span className="text-[#60a5fa] font-semibold">background</span>:{" "}
          {cssGradient};
        </div>
        <button
          type="button"
          onClick={() => onCopy(`background: ${cssGradient};`, "strip-css")}
          className="px-5 py-3.5 bg-[#1e40ff] hover:bg-[#1530cc] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer"
        >
          {copiedKey === "strip-css" ? (
            <>
              <Check className="w-4 h-4" />
              <span>{isEn ? "Copied!" : "¡Copiado!"}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>{isEn ? "Copy CSS" : "Copiar CSS"}</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
