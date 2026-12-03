"use client";

import React from "react";
import { Archive, CloudUpload, Loader2, Maximize2, X } from "lucide-react";
import type { GeneratedAsset } from "@/lib/ai-studio/types";

interface BatchSelectionDockProps {
  selectedAssets: GeneratedAsset[];
  isSyncingDrive: boolean;
  isEn: boolean;
  onDownloadZip: (items: GeneratedAsset[]) => void;
  onSaveToDrive: (items: GeneratedAsset[]) => void;
  onSendToResize: (imageIds: string[]) => void;
  onClearSelection: () => void;
}

export function BatchSelectionDock({
  selectedAssets,
  isSyncingDrive,
  isEn,
  onDownloadZip,
  onSaveToDrive,
  onSendToResize,
  onClearSelection,
}: BatchSelectionDockProps) {
  if (selectedAssets.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw] bg-[#0c0e12] text-white border border-[#242936] rounded-full px-4 py-2.5 shadow-medium flex flex-wrap items-center gap-2.5">
      <span className="text-xs font-mono font-bold px-2">
        {selectedAssets.length} {isEn ? "selected" : "seleccionados"}
      </span>

      <button
        type="button"
        onClick={() => onDownloadZip(selectedAssets)}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1e40ff] hover:bg-[#1530cc] text-white text-xs font-semibold cursor-pointer"
      >
        <Archive className="w-3.5 h-3.5" />
        <span>{isEn ? "Download ZIP" : "Descargar Lote"}</span>
      </button>

      <button
        type="button"
        disabled={isSyncingDrive}
        onClick={() => onSaveToDrive(selectedAssets)}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
      >
        {isSyncingDrive ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <CloudUpload className="w-3.5 h-3.5" />
        )}
        <span>{isEn ? "Save to Drive" : "Guardar en Drive"}</span>
      </button>

      {selectedAssets.some((a) => a.kind === "image") && (
        <button
          type="button"
          onClick={() =>
            onSendToResize(
              selectedAssets.filter((a) => a.kind === "image").map((a) => a.id)
            )
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1d2230] hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{isEn ? "Resize" : "Redimensionar"}</span>
        </button>
      )}

      <button
        type="button"
        onClick={onClearSelection}
        aria-label={isEn ? "Clear selection" : "Limpiar selección"}
        className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
