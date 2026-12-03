"use client";

import React from "react";
import { Check, Copy, Pipette } from "lucide-react";

interface ColorimeterLensProps {
  isEs: boolean;
  loupeX: number;
  loupeY: number;
  liveColor: { hex: string; rgb: string };
  pinnedSwatches: string[];
  copiedToken: string | null;
  onCopyText: (text: string, tokenId: string) => void;
}

export function ColorimeterLens({
  isEs,
  loupeX,
  loupeY,
  liveColor,
  pinnedSwatches,
  copiedToken,
  onCopyText,
}: ColorimeterLensProps) {
  const liveGradientCss = `linear-gradient(125deg, ${pinnedSwatches.join(", ")})`;

  return (
    <>
      <img
        src="/demos/car.jpg"
        alt="Sample photograph for live pixel color sampling"
        className="absolute inset-0 w-full h-full object-cover"
        decoding="async"
        draggable={false}
      />

      {/* Live Optical Eyedropper Ring */}
      <div
        className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${loupeX}%`,
          top: `${loupeY}%`,
        }}
      >
        <div
          className="w-16 h-16 rounded-full border-[5px] shadow-2xl flex items-center justify-center transition-colors duration-75"
          style={{
            borderColor: liveColor.hex,
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.85), 0 12px 28px rgba(0,0,0,0.65)",
          }}
        >
          <span className="w-2 h-2 rounded-full border border-white bg-black/50" />
        </div>
        <div className="mt-2 px-2 py-0.5 rounded bg-[#0c0e12]/92 border border-white/20 font-mono text-[10px] text-white text-center whitespace-nowrap">
          {liveColor.hex} · {isEs ? "CLIC FIJAR" : "CLICK PIN"}
        </div>
      </div>

      {/* Top Live Readout */}
      <div className="pointer-events-none absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0c0e12]/88 backdrop-blur-md border border-white/15 font-mono text-[10px]">
        <Pipette className="w-3.5 h-3.5 text-[#ff4d00]" />
        <span
          className="w-3 h-3 rounded-xs border border-white/30"
          style={{ backgroundColor: liveColor.hex }}
        />
        <span className="text-white font-bold">{liveColor.hex}</span>
        <span className="text-slate-400 hidden sm:inline">
          RGB({liveColor.rgb})
        </span>
      </div>

      {/* Bottom Live CSS Gradient & Swatch Strip */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute bottom-3.5 left-4 right-4 z-30 bg-[#0c0e12]/92 backdrop-blur-md border border-white/15 rounded-xl p-2.5 space-y-2"
      >
        <div
          className="h-5 w-full rounded-lg border border-white/15"
          style={{ background: liveGradientCss }}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {pinnedSwatches.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onCopyText(hex, hex);
                }}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 border border-white/10 font-mono text-[10px] text-slate-200 cursor-pointer transition-colors"
                title={isEs ? `Copiar ${hex}` : `Copy ${hex}`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs border border-white/30"
                  style={{ backgroundColor: hex }}
                />
                <span>{copiedToken === hex ? "OK" : hex}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onCopyText(`background: ${liveGradientCss};`, "css");
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1e40ff] hover:bg-[#1530cc] text-white font-mono text-[10px] font-semibold cursor-pointer transition-colors"
          >
            {copiedToken === "css" ? (
              <Check className="w-3 h-3" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span>
              {copiedToken === "css"
                ? isEs
                  ? "CSS COPIADO"
                  : "CSS COPIED"
                : isEs
                ? "COPIAR CSS"
                : "COPY CSS"}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
