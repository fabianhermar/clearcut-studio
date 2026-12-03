"use client";

import React from "react";

interface HeroDragOverlayProps {
  isEs: boolean;
  toolShortName: string;
}

export function HeroDragOverlay({ isEs, toolShortName }: HeroDragOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 bg-[#0c0e12]/88 backdrop-blur-md flex items-center justify-center p-6 pointer-events-none">
      <div className="max-w-xl w-full rounded-3xl border-2 border-dashed border-[#1e40ff] bg-[#11141c]/95 p-10 text-center text-white shadow-2xl relative">
        <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#ff4d00]" />
        <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#ff4d00]" />
        <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#ff4d00]" />
        <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#ff4d00]" />
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff4d00] mb-3">
          <span className="w-2 h-2 rounded-full bg-[#ff4d00] animate-pulse" />
          <span>0 B UPLOADED · LOCAL WASM</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-2">
          {isEs
            ? `Suelta para abrir en ${toolShortName}`
            : `Drop to launch ${toolShortName}`}
        </h2>
        <p className="text-sm text-slate-400 font-accent">
          {isEs
            ? "Tu imagen entra directo a memoria RAM local sin pasar por servidores."
            : "Your image loads straight into local browser RAM with zero cloud upload."}
        </p>
      </div>
    </div>
  );
}
