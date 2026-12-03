"use client";

import { ShieldCheck, Sparkles } from "lucide-react";
import { StripResult } from "./types";
import { formatBytes } from "./stripper";

interface XrayViewportProps {
  isEn: boolean;
  result: StripResult;
  inspectMode: "clean" | "exposed";
  outputFileName: string;
}

export function XrayViewport({
  isEn,
  result,
  inspectMode,
  outputFileName,
}: XrayViewportProps) {
  return (
    <div className="flex-1 min-h-[420px] rounded-[1.5rem] bg-[#0c0e12] border border-[#242936] darkroom-chassis p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 darkroom-grid opacity-55" />

      {/* Top Viewport Status Bezel */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pb-4">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] font-bold border ${
            inspectMode === "clean"
              ? "bg-emerald-950/90 border-emerald-400/40 text-emerald-300"
              : result.assessment.totalTags > 0
              ? "bg-[#2a120a]/90 border-[#ff4d00]/50 text-[#ff834d]"
              : "bg-white/10 border-white/15 text-slate-300"
          }`}
        >
          {inspectMode === "clean" ? (
            <>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {isEn
                  ? "VERIFIED // 0 EXIF METADATA"
                  : "VERIFICADO // 0 METADATOS EXIF"}
              </span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isEn
                  ? `SOURCE SCAN // ${result.assessment.totalTags} TAGS DETECTED`
                  : `ESCANEO ORIGEN // ${result.assessment.totalTags} ETIQUETAS DETECTADAS`}
              </span>
            </>
          )}
        </span>

        <span className="font-mono text-[10px] text-slate-400 px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
          {formatBytes(result.originalSize)} → {formatBytes(result.cleanSize)}
        </span>
      </div>

      {/* Framed Image Specimen */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-2">
        <div className="relative max-w-full max-h-[58vh] rounded-2xl overflow-hidden border border-white/15 shadow-2xl checkerboard-dark">
          <img
            src={result.cleanDataUrl}
            alt={isEn ? "Sanitized image preview" : "Vista previa de imagen limpia"}
            className={`max-w-full max-h-[56vh] w-auto h-auto object-contain block transition-all duration-300 ${
              inspectMode === "exposed" && result.assessment.totalTags > 0
                ? "brightness-75"
                : "brightness-100"
            }`}
          />

          {/* Viewfinder Brackets */}
          <span className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-white/45" />
          <span className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-white/45" />
          <span className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-white/45" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-white/45" />

          {/* Floating HUD Tags when inspecting BEFORE (EXPOSED) */}
          {inspectMode === "exposed" && result.rawEntries.length > 0 && (
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 justify-center pointer-events-none">
              {result.rawEntries.slice(0, 4).map((tag) => (
                <span
                  key={tag.key}
                  className="px-2.5 py-1 rounded-lg bg-[#1a0d0d]/90 backdrop-blur-md border border-[#ff4d00]/60 font-mono text-[10px] text-orange-100 shadow-lg"
                >
                  <strong className="text-[#ff834d]">{tag.key}:</strong>{" "}
                  {tag.value.slice(0, 26)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Hardware Spec Strip */}
      <div className="relative z-20 pt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400 border-t border-white/10 mt-3">
        <span>
          {isEn
            ? "HTML5 CANVAS PIXEL RE-ENCODING · ZERO SERVER UPLOAD"
            : "RE-CODIFICACIÓN LOCAL POR PÍXELES · CERO SUBIDAS A SERVIDORES"}
        </span>
        <span className="text-emerald-400 font-semibold">{outputFileName}</span>
      </div>
    </div>
  );
}
