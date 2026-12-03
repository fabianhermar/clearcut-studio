"use client";

import React from "react";
import { MoveHorizontal } from "lucide-react";
import { QUALITY_PRESETS } from "../hero-constants";

interface WasmOptimizerLensProps {
  viewMode: "loupe" | "split";
  comparisonPos: number;
  loupeRadius: number;
  loupeDiameter: number;
  loupeX: number;
  loupeY: number;
  qualityIdx: number;
  onSelectQuality: (idx: number) => void;
}

export function WasmOptimizerLens({
  viewMode,
  comparisonPos,
  loupeRadius,
  loupeDiameter,
  loupeX,
  loupeY,
  qualityIdx,
  onSelectQuality,
}: WasmOptimizerLensProps) {
  const activeQuality = QUALITY_PRESETS[qualityIdx];

  return (
    <>
      {/* Base Image */}
      <img
        src="/demos/shoes.jpg"
        alt="Sneaker studio plate for AVIF compression inspection"
        className="absolute inset-0 w-full h-full object-cover"
        decoding="async"
        draggable={false}
      />

      {/* Magnified / Compressed Inspection Layer */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath:
            viewMode === "split"
              ? `inset(0 ${100 - comparisonPos}% 0 0)`
              : `circle(${loupeRadius}px at ${loupeX}% ${loupeY}%)`,
        }}
      >
        <img
          src="/demos/shoes.jpg"
          alt="Compressed AVIF magnified detail"
          className="w-full h-full object-cover transition-transform duration-75"
          style={{
            transform: viewMode === "loupe" ? "scale(1.85)" : "scale(1)",
            transformOrigin: `${loupeX}% ${loupeY}%`,
          }}
          decoding="async"
          draggable={false}
        />
        {/* Micro Pixel Inspection Grid inside Loupe */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundSize: "12px 12px",
            backgroundImage:
              "linear-gradient(to right, rgba(30,64,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,64,255,0.45) 1px, transparent 1px)",
          }}
        />
      </div>

      {/* Top Left & Right Live Compression Readouts */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-md bg-[#0c0e12]/85 backdrop-blur-md border border-emerald-500/35 text-[10px] font-mono text-emerald-400 font-semibold">
          AVIF · {activeQuality.kb} KB (-{activeQuality.savings}%)
        </span>
        <span className="px-2.5 py-1 rounded-md bg-[#0c0e12]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-slate-300">
          RAW PNG · 2,410 KB
        </span>
      </div>

      {/* Interactive Quality Preset Dial Bar */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute bottom-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 bg-[#0c0e12]/88 backdrop-blur-md border border-white/15 rounded-xl px-3 py-2"
      >
        <div className="flex items-center gap-1.5">
          {QUALITY_PRESETS.map((preset, idx) => (
            <button
              key={preset.q}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectQuality(idx);
              }}
              className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                qualityIdx === idx
                  ? "bg-[#1e40ff] text-white"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="hidden sm:flex items-center gap-2 font-mono text-[10px]">
          <div className="w-20 h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${100 - activeQuality.savings + 8}%` }}
            />
          </div>
          <span className="text-emerald-400 font-bold tabular-nums">
            -{activeQuality.savings}%
          </span>
        </div>
      </div>

      {/* Loupe Ring (2× Microscope) */}
      {viewMode === "loupe" && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full optical-loupe-ring"
          style={{
            width: `${loupeDiameter}px`,
            height: `${loupeDiameter}px`,
            left: `${loupeX}%`,
            top: `${loupeY}%`,
          }}
        >
          <span className="absolute top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#1e40ff] text-[9px] font-mono font-bold text-white">
            2.0× AVIF
          </span>
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 border border-white/60 rounded-full" />
        </div>
      )}

      {viewMode === "split" && (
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
