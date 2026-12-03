"use client";

import React from "react";
import { RATIO_PRESETS, type FillMode, type RatioId } from "../hero-constants";

interface AspectFitterLensProps {
  aspectRatio: RatioId;
  onSelectRatio: (ratio: RatioId) => void;
  fillMode: FillMode;
  onSelectFillMode: (mode: FillMode) => void;
}

export function AspectFitterLens({
  aspectRatio,
  onSelectRatio,
  fillMode,
  onSelectFillMode,
}: AspectFitterLensProps) {
  return (
    <div className="absolute inset-0 darkroom-grid bg-[#0d1017] flex flex-col items-center justify-center p-6 pb-16">
      {/* Top Framing Telemetry */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-[10px] font-mono">
        <span className="px-2.5 py-1 rounded-md bg-[#0c0e12]/90 border border-white/15 text-white">
          RATIO {aspectRatio} · {RATIO_PRESETS[aspectRatio].dims} PX
        </span>
        <span className="px-2.5 py-1 rounded-md bg-[#1e40ff]/25 border border-[#1e40ff]/50 text-[#93c5fd]">
          NO CROP · 100% FRAME
        </span>
      </div>

      {/* Live Animated Canvas Frame */}
      <div
        className={`relative rounded-xl overflow-hidden border border-white/25 shadow-2xl transition-all duration-300 flex items-center justify-center ${
          RATIO_PRESETS[aspectRatio].boxClass
        } ${
          fillMode === "obsidian"
            ? "bg-[#0c0e12]"
            : fillMode === "paper"
            ? "bg-[#f4f3ef]"
            : "bg-[#1a1c22]"
        }`}
      >
        {fillMode === "blur" && (
          <img
            src="/demos/coffee.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-70"
          />
        )}
        <img
          src="/demos/coffee.jpg"
          alt="Minimalist coffee studio shot fitted without cropping"
          className="relative z-10 w-full h-full object-contain p-2 transition-all duration-300"
          draggable={false}
        />
      </div>

      {/* Interactive Ratio & Backdrop Control Bar */}
      <div className="absolute bottom-3.5 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 bg-[#0c0e12]/90 backdrop-blur-md border border-white/15 rounded-xl px-3 py-2">
        <div className="flex items-center gap-1">
          {(Object.keys(RATIO_PRESETS) as RatioId[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onSelectRatio(r)}
              className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                aspectRatio === r
                  ? "bg-[#1e40ff] text-white"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          {(
            [
              { id: "blur", label: "BLUR" },
              { id: "obsidian", label: "DARK" },
              { id: "paper", label: "PAPER" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelectFillMode(mode.id)}
              className={`px-2 py-1 rounded-md font-mono text-[10px] transition-colors cursor-pointer ${
                fillMode === mode.id
                  ? "bg-[#ff4d00] text-white font-bold"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
