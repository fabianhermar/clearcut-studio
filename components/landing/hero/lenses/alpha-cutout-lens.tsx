"use client";

import React from "react";
import { Eye, MoveHorizontal } from "lucide-react";

interface AlphaCutoutLensProps {
  isEs: boolean;
  viewMode: "loupe" | "split";
  peeledAlpha: boolean;
  onTogglePeel: () => void;
  comparisonPos: number;
  loupeRadius: number;
  loupeDiameter: number;
  loupeX: number;
  loupeY: number;
}

export function AlphaCutoutLens({
  isEs,
  viewMode,
  peeledAlpha,
  onTogglePeel,
  comparisonPos,
  loupeRadius,
  loupeDiameter,
  loupeX,
  loupeY,
}: AlphaCutoutLensProps) {
  return (
    <>
      {/* Base Original Image */}
      <img
        src="/demos/demo-original.png"
        alt={
          isEs
            ? "Imagen original con fondo antes del recorte IA"
            : "Original image with background before AI cutout"
        }
        className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
        fetchPriority="high"
        decoding="async"
        draggable={false}
      />

      {/* Alpha Cutout Layer (Clipped by Optical Loupe, Split Blade, or Full Peel) */}
      <div
        className="absolute inset-0 checkerboard-dark transition-[clip-path] duration-75 ease-out"
        style={{
          clipPath: peeledAlpha
            ? "inset(0 0 0 0)"
            : viewMode === "split"
            ? `inset(0 ${100 - comparisonPos}% 0 0)`
            : `circle(${loupeRadius}px at ${loupeX}% ${loupeY}%)`,
        }}
      >
        <img
          src="/demos/demo-processed.avif"
          alt={
            isEs
              ? "Imagen con fondo eliminado mediante IA local"
              : "Image with background removed via local AI"
          }
          className="w-full h-full object-cover object-[50%_20%]"
          decoding="async"
          draggable={false}
        />
      </div>

      {/* Optical Tag Top Left */}
      <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2">
        <span className="px-2.5 py-1 rounded-md bg-[#0c0e12]/82 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
          {peeledAlpha
            ? isEs
              ? "ALPHA 100% // TRANSPARENTE"
              : "ALPHA 100% // TRANSPARENT"
            : viewMode === "loupe"
            ? isEs
              ? "LUPA ÓPTICA // CANAL ALPHA"
              : "OPTICAL LOUPE // ALPHA CHANNEL"
            : isEs
            ? "ALPHA // SIN FONDO"
            : "ALPHA // CUTOUT"}
        </span>
      </div>

      {/* Quick Full-Peel Shutter Button */}
      <div className="absolute bottom-4 right-4 z-30">
        <button
          type="button"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onTogglePeel();
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold border backdrop-blur-md transition-all cursor-pointer ${
            peeledAlpha
              ? "bg-[#ff4d00] border-[#ff4d00] text-white"
              : "bg-[#0c0e12]/80 border-white/20 text-white hover:border-white/50"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>
            {peeledAlpha
              ? isEs
                ? "VER ORIGINAL"
                : "SHOW RAW"
              : isEs
              ? "REVELAR TODO"
              : "PEEL ALL"}
          </span>
        </button>
      </div>

      {/* Engraved Leica-Style Circular Loupe Reticle */}
      {viewMode === "loupe" && !peeledAlpha && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full optical-loupe-ring"
          style={{
            width: `${loupeDiameter}px`,
            height: `${loupeDiameter}px`,
            left: `${loupeX}%`,
            top: `${loupeY}%`,
          }}
        >
          {/* Cardinal tick marks */}
          <span className="absolute top-1 left-1/2 -translate-x-1/2 w-px h-2.5 bg-white/80" />
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-px h-2.5 bg-white/80" />
          <span className="absolute left-1 top-1/2 -translate-y-1/2 h-px w-2.5 bg-white/80" />
          <span className="absolute right-1 top-1/2 -translate-y-1/2 h-px w-2.5 bg-white/80" />
          {/* Tiny center dot */}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#ff4d00] shadow-[0_0_8px_#ff4d00]" />
          {/* Bottom rim readout */}
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[#0c0e12]/90 border border-white/15 text-[9px] font-mono tracking-wider text-emerald-400">
            ALPHA · PNG/AVIF
          </span>
        </div>
      )}

      {/* Precision Metallic Split Handle */}
      {viewMode === "split" && !peeledAlpha && (
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/90 shadow-[0_0_14px_rgba(255,255,255,0.65)] z-20"
          style={{ left: `${comparisonPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-white text-[#0c0e12] rounded-full shadow-lg flex items-center justify-center border-2 border-[#0c0e12]">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      )}
    </>
  );
}
