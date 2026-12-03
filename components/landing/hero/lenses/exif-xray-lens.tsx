"use client";

import React from "react";
import { MoveHorizontal, ShieldCheck } from "lucide-react";
import { EXIF_LEAKS } from "../hero-constants";

interface ExifXrayLensProps {
  isEs: boolean;
  viewMode: "loupe" | "split";
  comparisonPos: number;
  loupeRadius: number;
  loupeDiameter: number;
  loupeX: number;
  loupeY: number;
}

export function ExifXrayLens({
  isEs,
  viewMode,
  comparisonPos,
  loupeRadius,
  loupeDiameter,
  loupeX,
  loupeY,
}: ExifXrayLensProps) {
  const isPointScrubbed = (px: number, py: number) => {
    if (viewMode === "split") return px <= comparisonPos;
    const dx = px - loupeX;
    const dy = (py - loupeY) * 0.72;
    return Math.sqrt(dx * dx + dy * dy) < 22;
  };

  return (
    <>
      <img
        src="/demos/car.jpg"
        alt="Outdoor vehicle photo demonstrating hidden EXIF GPS metadata"
        className="absolute inset-0 w-full h-full object-cover brightness-[0.72] contrast-[1.06]"
        decoding="async"
        draggable={false}
      />

      {/* Clean Scrubbed Pixel Layer inside Loupe / Split */}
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
          src="/demos/car.jpg"
          alt="Clean metadata-free pixels"
          className="w-full h-full object-cover brightness-100"
          decoding="async"
          draggable={false}
        />
        <div className="absolute inset-0 bg-emerald-500/8 pointer-events-none" />
      </div>

      {/* Floating EXIF Metadata Markers that Scrub Live under the Lens */}
      {EXIF_LEAKS.map((item) => {
        const scrubbed = isPointScrubbed(item.x, item.y);
        return (
          <div
            key={item.id}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-200"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            <div
              className={`px-2.5 py-1.5 rounded-lg backdrop-blur-md border font-mono text-[10px] shadow-lg transition-all duration-200 ${
                scrubbed
                  ? "bg-emerald-950/88 border-emerald-400/50 text-emerald-300 scale-95"
                  : "bg-[#1a0d0d]/88 border-[#ff4d00]/70 text-white"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    scrubbed ? "bg-emerald-400" : "bg-[#ff4d00] animate-pulse"
                  }`}
                />
                <span className="font-bold">{item.tag}</span>
                <span
                  className={
                    scrubbed ? "line-through opacity-60" : "text-orange-200"
                  }
                >
                  {item.val}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Top Status Readout */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/85 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{isEs ? "PÍXELES LIMPIOS" : "CLEAN PIXELS"}</span>
        </span>
        <span className="px-2.5 py-1 rounded-md bg-[#0c0e12]/85 border border-[#ff4d00]/50 text-[#ff834d] font-mono text-[10px] font-semibold">
          {isEs ? "4 FUGAS EXIF" : "4 EXIF LEAKS"}
        </span>
      </div>

      {viewMode === "loupe" && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full optical-loupe-ring border-emerald-400/50"
          style={{
            width: `${loupeDiameter}px`,
            height: `${loupeDiameter}px`,
            left: `${loupeX}%`,
            top: `${loupeY}%`,
          }}
        >
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-400/40 text-[9px] font-mono tracking-wider text-emerald-300">
            SCRUBBER ACTIVE · 0 EXIF
          </span>
        </div>
      )}

      {viewMode === "split" && (
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.75)] z-20"
          style={{ left: `${comparisonPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-emerald-400 text-[#0c0e12] rounded-full shadow-lg flex items-center justify-center border-2 border-[#0c0e12]">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      )}
    </>
  );
}
