"use client";

import { Check, Copy, Download, PackageCheck, X } from "lucide-react";
import { GeneratedFaviconBundle } from "./types";
import { formatBytes } from "./constants";

interface ExportBundleModalProps {
  isEn: boolean;
  exportData: GeneratedFaviconBundle;
  normalizedPath: string;
  copied: boolean;
  onCopyHtml: () => void;
  onDownloadZip: () => void;
  onClose: () => void;
}

export function ExportBundleModal({
  isEn,
  exportData,
  normalizedPath,
  copied,
  onCopyHtml,
  onDownloadZip,
  onClose,
}: ExportBundleModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="favicon-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0c0e12]/75 backdrop-blur-sm"
    >
      <div className="bg-card border border-border rounded-2xl shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-600/25 text-emerald-700 flex items-center justify-center shrink-0">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="favicon-modal-title"
                className="text-lg font-bold font-heading text-foreground"
              >
                {isEn
                  ? "Favicon & PWA Bundle Ready"
                  : "Paquete de Favicons y PWA listo"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {isEn
                  ? `Extract into public${normalizedPath} and paste the metadata inside <head>.`
                  : `Extrae los archivos en public${normalizedPath} y pega las etiquetas en <head>.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? "Close dialog" : "Cerrar ventana"}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Generated File Inventory with Exact Real Sizes */}
        <div className="rounded-xl border border-border bg-background overflow-hidden">
          <div className="px-3.5 py-2 border-b border-border bg-muted/40 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            <span>
              {exportData.files.length}{" "}
              {isEn ? "GENERATED ASSETS" : "ACTIVOS GENERADOS"}
            </span>
            <span>ZIP: {formatBytes(exportData.zipBlob.size)}</span>
          </div>
          <div className="max-h-40 overflow-y-auto divide-y divide-border/70">
            {exportData.files.map((file) => (
              <div
                key={file.name}
                className="px-3.5 py-1.5 flex items-center justify-between gap-3 text-[11px] font-mono"
              >
                <span className="text-foreground truncate">{file.path}</span>
                <div className="flex items-center gap-2 shrink-0 text-muted-foreground">
                  <span>{file.dimensions}</span>
                  <span className="text-emerald-700 font-semibold">
                    {formatBytes(file.sizeBytes)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HTML <head> Snippet */}
        <div className="bg-[#0c0e12] text-slate-200 p-4 rounded-xl border border-[#242936] relative">
          <pre className="text-[11px] overflow-x-auto font-mono leading-relaxed pr-24">
            {exportData.htmlCode}
          </pre>
          <button
            type="button"
            onClick={onCopyHtml}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg text-[11px] font-mono font-semibold text-white cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isEn ? "Copied" : "Copiado"}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{isEn ? "Copy HTML" : "Copiar HTML"}</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors cursor-pointer"
          >
            {isEn ? "Close" : "Cerrar"}
          </button>
          <button
            type="button"
            onClick={onDownloadZip}
            className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>
              {isEn ? "Download favicons.zip" : "Descargar favicons.zip"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
