"use client";

import React, { useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Copy,
  Download,
  X,
} from "lucide-react";
import { downloadSingleAsset } from "@/lib/ai-studio/export-utils";
import type { GeneratedAsset } from "@/lib/ai-studio/types";

interface AssetLightboxModalProps {
  asset: GeneratedAsset | null;
  inspectableImages: GeneratedAsset[];
  isEn: boolean;
  onSelectAsset: (asset: GeneratedAsset | null) => void;
  onSaveToDrive: (asset: GeneratedAsset) => void;
  onSendToResize: (asset: GeneratedAsset) => void;
  onSendToEditImage: (asset: GeneratedAsset) => void;
  onCopyPrompt: (prompt: string) => void;
}

export function AssetLightboxModal({
  asset,
  inspectableImages,
  isEn,
  onSelectAsset,
  onSaveToDrive,
  onSendToResize,
  onSendToEditImage,
  onCopyPrompt,
}: AssetLightboxModalProps) {
  const inspectIndex = asset
    ? inspectableImages.findIndex((a) => a.id === asset.id)
    : -1;

  // Lightbox keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!asset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelectAsset(null);
      } else if (e.key === "ArrowRight" && inspectIndex >= 0 && inspectableImages.length > 1) {
        onSelectAsset(inspectableImages[(inspectIndex + 1) % inspectableImages.length]);
      } else if (e.key === "ArrowLeft" && inspectIndex >= 0 && inspectableImages.length > 1) {
        onSelectAsset(
          inspectableImages[
            (inspectIndex - 1 + inspectableImages.length) % inspectableImages.length
          ]
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [asset, inspectIndex, inspectableImages, onSelectAsset]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => onSelectAsset(null)}
      className="fixed inset-0 z-50 bg-[#0c0e12]/88 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#14171f] border border-[#242936] text-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
      >
        <div className="px-4 py-3 border-b border-[#242936] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-mono text-slate-400">
              {asset.provider.toUpperCase()} // {asset.model}
              {asset.width && asset.height ? ` · ${asset.width}×${asset.height}` : ""}
              {inspectIndex >= 0 && inspectableImages.length > 1
                ? ` · ${inspectIndex + 1}/${inspectableImages.length}`
                : ""}
            </div>
            <p className="text-sm font-semibold truncate">{asset.prompt || asset.name}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {asset.prompt && (
              <button
                type="button"
                onClick={() => onCopyPrompt(asset.prompt)}
                title={isEn ? "Copy prompt" : "Copiar prompt"}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectAsset(null)}
              aria-label={isEn ? "Close" : "Cerrar"}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="bg-[#0c0e12] darkroom-grid relative flex flex-col items-center justify-center p-4 max-h-[70vh]">
          {inspectIndex >= 0 && inspectableImages.length > 1 && (
            <>
              <button
                type="button"
                aria-label={isEn ? "Previous image" : "Imagen anterior"}
                onClick={() =>
                  onSelectAsset(
                    inspectableImages[
                      (inspectIndex - 1 + inspectableImages.length) % inspectableImages.length
                    ]
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/65 hover:bg-black/90 border border-white/15 text-white cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label={isEn ? "Next image" : "Siguiente imagen"}
                onClick={() =>
                  onSelectAsset(
                    inspectableImages[(inspectIndex + 1) % inspectableImages.length]
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/65 hover:bg-black/90 border border-white/15 text-white cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          <img
            src={asset.dataUrl}
            alt={asset.name}
            onClick={() => onSelectAsset(null)}
            title={isEn ? "Click image to close" : "Clic en la imagen para cerrar"}
            className="max-h-[62vh] max-w-full object-contain rounded-lg cursor-zoom-out"
          />
          <span className="mt-2 text-[10px] font-mono text-slate-400">
            {isEn
              ? "Click image to close · ← → to navigate"
              : "Clic en la imagen para cerrar · ← → para navegar"}
          </span>
        </div>
        <div className="px-4 py-3 border-t border-[#242936] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadSingleAsset(asset)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1e40ff] hover:bg-[#1530cc] text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isEn ? "Download" : "Descargar"}</span>
            </button>
            <button
              type="button"
              onClick={() => onSaveToDrive(asset)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>Google Drive</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSendToResize(asset)}
              className="px-3 py-1.5 rounded-full bg-[#1d2230] hover:bg-slate-700 text-xs font-semibold cursor-pointer"
            >
              {isEn ? "Resize" : "Redimensionar"}
            </button>
            <button
              type="button"
              onClick={() => onSendToEditImage(asset)}
              className="px-3 py-1.5 rounded-full bg-[#1d2230] hover:bg-slate-700 text-xs font-semibold cursor-pointer"
            >
              {isEn ? "Edit Image" : "Editar Imagen"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
