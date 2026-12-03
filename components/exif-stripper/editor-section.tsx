"use client";

import { useState, useEffect, useMemo } from "react";
import { Download, RefreshCw, ShieldAlert, Eye, FileJson } from "lucide-react";
import {
  StripResult,
  StripOptions,
  DEFAULT_STRIP_OPTIONS,
} from "./types";
import { stripExif, getCleanFileName } from "./stripper";
import { WorkspaceHeader } from "@/components/studio/workspace-header";
import { DarkroomCodePanel } from "@/components/studio/darkroom-code-panel";
import { useCopyFeedback } from "@/hooks/use-copy-feedback";
import { triggerDataUrlDownload } from "@/lib/download-utils";
import {
  ForensicSidebar,
  type ForensicSidebarTab,
} from "./forensic-sidebar";
import { XrayViewport } from "./xray-viewport";

interface EditorSectionProps {
  file: File;
  onReset: () => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

type CanvasView = "xray" | "json";

export function EditorSection({
  file,
  onReset,
  onClose,
  dict,
  lang = "es",
}: EditorSectionProps) {
  const isEn = lang === "en" || dict?.header?.features === "Features";

  const [options, setOptions] = useState<StripOptions>(DEFAULT_STRIP_OPTIONS);
  const [result, setResult] = useState<StripResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [sidebarTab, setSidebarTab] = useState<ForensicSidebarTab>("summary");
  const [canvasView, setCanvasView] = useState<CanvasView>("xray");
  const [inspectMode, setInspectMode] = useState<"clean" | "exposed">("clean");
  const [anonymizeName, setAnonymizeName] = useState(false);
  const { copiedKey, copyText } = useCopyFeedback();

  useEffect(() => {
    let active = true;
    setIsProcessing(true);
    setError(null);

    stripExif(file, options)
      .then((res) => {
        if (!active) return;
        setResult(res);
        setIsProcessing(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        setError(
          isEn
            ? "Could not process the image metadata."
            : "No se pudo procesar los metadatos de la imagen."
        );
        setIsProcessing(false);
      });

    return () => {
      active = false;
    };
  }, [file, options, isEn]);

  const outputFileName = useMemo(() => {
    if (!result) return getCleanFileName(file.name, undefined, anonymizeName);
    return getCleanFileName(result.fileName, result.outputType, anonymizeName);
  }, [result, file.name, anonymizeName]);

  const forensicJsonReport = useMemo(() => {
    if (!result) return "{}";
    const removedObj: Record<string, string> = {};
    for (const entry of result.rawEntries) {
      removedObj[entry.key] = entry.value;
    }
    return JSON.stringify(
      {
        engine: "ClearCut Studio EXIF Forensic Scrubber (Local HTML5 Canvas)",
        network_bytes_uploaded: 0,
        source_file: result.fileName,
        dimensions: `${result.width}x${result.height}`,
        privacy_risk_before: result.assessment.level.toUpperCase(),
        stripped_tags_count: result.assessment.totalTags,
        verified_clean_output: result.verifiedClean,
        output_format: result.outputType,
        removed_metadata: removedObj,
        sanitized_output_metadata: {},
      },
      null,
      2
    );
  }, [result]);

  const handleDownload = () => {
    if (!result) return;
    triggerDataUrlDownload(result.cleanDataUrl, outputFileName);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WorkspaceHeader
        slug="exif-stripper"
        lang={lang}
        onClose={onClose || onReset}
        subtitle={file.name}
        centerSlot={
          result ? (
            <span className="font-mono text-xs font-semibold text-foreground px-2.5 py-1 rounded-full bg-muted border border-border tabular-nums">
              {result.width} × {result.height} px ·{" "}
              <span className="text-emerald-700 font-bold">0 EXIF</span>
            </span>
          ) : null
        }
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-border/60 border border-border rounded-full transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isEn ? "New image" : "Otra imagen"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isProcessing || !result}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0c0e12] hover:bg-primary disabled:opacity-50 text-white text-xs font-bold rounded-full transition-all tactile-button cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEn ? "Download clean" : "Descargar limpia"}</span>
            </button>
          </div>
        }
      />

      {isProcessing ? (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] gap-4 bg-background studio-grid">
          <div className="p-6 rounded-2xl bg-[#0c0e12] border border-[#242936] text-white flex flex-col items-center gap-3 shadow-xl">
            <div className="w-9 h-9 border-3 border-[#ff4d00] border-t-transparent rounded-full animate-spin" />
            <p className="font-mono text-xs uppercase tracking-widest text-slate-300">
              {isEn
                ? "SCANNING & SCRUBBING EXIF..."
                : "ESCANEANDO Y PURGANDO EXIF..."}
            </p>
          </div>
        </div>
      ) : error ? (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] gap-4 text-destructive px-4 bg-background studio-grid">
          <ShieldAlert className="w-12 h-12" />
          <p className="font-heading font-bold text-lg">{error}</p>
          <button
            type="button"
            onClick={onReset}
            className="px-5 py-2.5 bg-[#0c0e12] text-white text-xs font-bold rounded-full hover:bg-primary transition-colors cursor-pointer"
          >
            {isEn ? "Try another image" : "Intentar con otra imagen"}
          </button>
        </div>
      ) : result ? (
        <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden bg-background">
          <ForensicSidebar
            isEn={isEn}
            result={result}
            options={options}
            onOptionsChange={setOptions}
            sidebarTab={sidebarTab}
            onSidebarTabChange={setSidebarTab}
            anonymizeName={anonymizeName}
            onAnonymizeChange={setAnonymizeName}
            outputFileName={outputFileName}
            onDownload={handleDownload}
            copiedAudit={copiedKey === "audit-json"}
            onCopyAudit={() => copyText(forensicJsonReport, "audit-json")}
          />

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-5 bg-background studio-grid order-1 lg:order-2">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-card p-3 rounded-2xl border border-border tactile-surface">
              <div
                role="tablist"
                aria-label={isEn ? "Forensic stage view" : "Vista del visor forense"}
                className="inline-flex items-center p-1 rounded-xl bg-muted border border-border"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={canvasView === "xray"}
                  onClick={() => setCanvasView("xray")}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    canvasView === "xray"
                      ? "bg-[#0c0e12] text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{isEn ? "X-Ray Viewport" : "Visor X-Ray"}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={canvasView === "json"}
                  onClick={() => setCanvasView("json")}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    canvasView === "json"
                      ? "bg-[#0c0e12] text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <FileJson className="w-3.5 h-3.5" />
                  <span>
                    {isEn ? "Forensic JSON Report" : "Informe Técnico (JSON)"}
                  </span>
                </button>
              </div>

              {canvasView === "xray" && (
                <div className="inline-flex items-center p-1 rounded-xl bg-background border border-border font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setInspectMode("exposed")}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      inspectMode === "exposed"
                        ? "bg-[#ff4d00] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? "BEFORE (SOURCE)" : "ANTES (ORIGEN)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectMode("clean")}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      inspectMode === "clean"
                        ? "bg-emerald-600 text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? "AFTER (CLEAN)" : "DESPUÉS (LIMPIA)"}
                  </button>
                </div>
              )}
            </div>

            {canvasView === "xray" ? (
              <XrayViewport
                isEn={isEn}
                result={result}
                inspectMode={inspectMode}
                outputFileName={outputFileName}
              />
            ) : (
              <DarkroomCodePanel
                title="FORENSIC_AUDIT_REPORT.JSON"
                code={forensicJsonReport}
                onCopy={() => copyText(forensicJsonReport, "panel-json")}
                copied={copiedKey === "panel-json"}
                copyLabel={isEn ? "COPY REPORT" : "COPIAR INFORME"}
                copiedLabel={isEn ? "COPIED" : "COPIADO"}
                maxHeightClass="max-h-[60vh]"
              />
            )}
          </main>
        </div>
      ) : null}
    </div>
  );
}
