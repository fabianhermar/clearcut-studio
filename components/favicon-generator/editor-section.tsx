"use client";

import { useState, useMemo } from "react";
import { Download, Eye, ImagePlus, Copy, Check, Code2 } from "lucide-react";
import {
  FaviconSettings,
  DEFAULT_FAVICON_SETTINGS,
  GeneratedFaviconBundle,
} from "./types";
import {
  generateFavicons,
  buildHtmlHeadCode,
  buildWebManifest,
  buildNextjsMetadataCode,
  buildBrowserConfigXml,
  normalizePublicPath,
} from "./generator";
import { WorkspaceHeader } from "@/components/studio/workspace-header";
import {
  DarkroomCodePanel,
  type DarkroomCodeTab,
} from "@/components/studio/darkroom-code-panel";
import { useCopyFeedback } from "@/hooks/use-copy-feedback";
import { triggerBlobDownload } from "@/lib/download-utils";
import {
  CanvasView,
  CodeTab,
  SidebarTab,
  getPlannedFiles,
} from "./constants";
import { FaviconSidebar } from "./favicon-sidebar";
import { DevicePreviewsGrid } from "./device-previews-grid";
import { ExportBundleModal } from "./export-bundle-modal";

interface EditorSectionProps {
  imageSrc: string;
  onReset: () => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

export function EditorSection({
  imageSrc,
  onReset,
  onClose,
  dict,
  lang = "es",
}: EditorSectionProps) {
  const isEn = lang === "en" || dict?.header?.features === "Features";

  const [settings, setSettings] = useState<FaviconSettings>(
    DEFAULT_FAVICON_SETTINGS
  );
  const [darkImageSrc, setDarkImageSrc] = useState<string | null>(null);
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("design");
  const [canvasView, setCanvasView] = useState<CanvasView>("previews");
  const [codeTab, setCodeTab] = useState<CodeTab>("html");
  const [showSafeZone, setShowSafeZone] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportData, setExportData] = useState<GeneratedFaviconBundle | null>(
    null
  );
  const { copiedKey, copyText } = useCopyFeedback();

  const liveHtmlCode = useMemo(
    () => buildHtmlHeadCode(settings, Boolean(darkImageSrc)),
    [settings, darkImageSrc]
  );
  const liveManifestJson = useMemo(
    () => JSON.stringify(buildWebManifest(settings), null, 2),
    [settings]
  );
  const liveNextjsCode = useMemo(
    () => buildNextjsMetadataCode(settings, Boolean(darkImageSrc)),
    [settings, darkImageSrc]
  );
  const liveBrowserConfig = useMemo(
    () => buildBrowserConfigXml(settings),
    [settings]
  );
  const normalizedPath = useMemo(
    () => normalizePublicPath(settings.path),
    [settings.path]
  );
  const plannedFiles = useMemo(
    () => getPlannedFiles(Boolean(darkImageSrc), settings.includeWindowsTile),
    [darkImageSrc, settings.includeWindowsTile]
  );

  const codeTabs = useMemo<DarkroomCodeTab<CodeTab>[]>(
    () => [
      { id: "html", label: "HTML <head>" },
      { id: "manifest", label: "site.webmanifest" },
      { id: "nextjs", label: "Next.js App Router" },
      ...(settings.includeWindowsTile
        ? [{ id: "windows" as const, label: "browserconfig.xml" }]
        : []),
    ],
    [settings.includeWindowsTile]
  );

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const data = await generateFavicons(imageSrc, darkImageSrc, settings);
      setExportData(data);
      setShowExportModal(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const cleanDomain =
    settings.siteUrl.replace(/^https?:\/\//i, "").replace(/\/+$/, "") ||
    "example.com";
  const displayAppName = settings.appName.trim() || "ClearCut Web App";
  const displayShortName =
    settings.shortName.trim() || displayAppName.slice(0, 12);

  const activeCodeContent =
    codeTab === "html"
      ? liveHtmlCode
      : codeTab === "manifest"
      ? liveManifestJson
      : codeTab === "nextjs"
      ? liveNextjsCode
      : liveBrowserConfig;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WorkspaceHeader
        slug="favicon-generator"
        lang={lang}
        onClose={onClose || onReset}
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-border/60 border border-border rounded-full transition-colors cursor-pointer"
            >
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isEn ? "New icon" : "Nuevo icono"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0c0e12] hover:bg-primary disabled:opacity-50 text-white text-xs font-bold rounded-full transition-all tactile-button cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isGenerating
                  ? isEn
                    ? "Packaging..."
                    : "Empaquetando..."
                  : isEn
                  ? `Download .ZIP (${plannedFiles.length})`
                  : `Descargar .ZIP (${plannedFiles.length})`}
              </span>
            </button>
          </div>
        }
      />

      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden bg-background">
        <FaviconSidebar
          isEn={isEn}
          imageSrc={imageSrc}
          darkImageSrc={darkImageSrc}
          onDarkImageChange={setDarkImageSrc}
          settings={settings}
          onSettingsChange={setSettings}
          sidebarTab={sidebarTab}
          onSidebarTabChange={setSidebarTab}
          showSafeZone={showSafeZone}
          onToggleSafeZone={() => setShowSafeZone((v) => !v)}
          displayShortName={displayShortName}
          normalizedPath={normalizedPath}
          plannedFiles={plannedFiles}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6 bg-background studio-grid order-1 lg:order-2">
          {/* Top Studio Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-card p-3.5 sm:p-4 rounded-2xl border border-border tactile-surface">
            <div
              role="tablist"
              aria-label={isEn ? "Studio canvas view" : "Vista del estudio"}
              className="inline-flex items-center p-1 rounded-xl bg-muted border border-border"
            >
              <button
                type="button"
                role="tab"
                aria-selected={canvasView === "previews"}
                onClick={() => setCanvasView("previews")}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  canvasView === "previews"
                    ? "bg-[#0c0e12] text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isEn ? "Device Previews" : "Previsualización en dispositivos"}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={canvasView === "code"}
                onClick={() => setCanvasView("code")}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  canvasView === "code"
                    ? "bg-[#0c0e12] text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isEn ? "HTML, Manifest & Next.js" : "Código <head> y Manifiesto"}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyText(liveHtmlCode, "quick-html")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-background hover:bg-muted border border-border text-xs font-semibold text-foreground transition-colors cursor-pointer"
              >
                {copiedKey === "quick-html" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{isEn ? "Copied <head>" : "<head> copiado"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-primary" />
                    <span>{isEn ? "Copy <head>" : "Copiar <head>"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all shadow-xs disabled:opacity-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isGenerating
                    ? isEn
                      ? "Generating..."
                      : "Generando..."
                    : isEn
                    ? "Generate .ZIP"
                    : "Generar .ZIP"}
                </span>
              </button>
            </div>
          </div>

          {canvasView === "previews" ? (
            <DevicePreviewsGrid
              isEn={isEn}
              lang={lang}
              imageSrc={imageSrc}
              darkImageSrc={darkImageSrc}
              settings={settings}
              showSafeZone={showSafeZone}
              cleanDomain={cleanDomain}
              displayAppName={displayAppName}
              displayShortName={displayShortName}
            />
          ) : (
            <div className="space-y-3">
              <DarkroomCodePanel
                tabs={codeTabs}
                activeTab={codeTab}
                onTabChange={setCodeTab}
                code={activeCodeContent}
                onCopy={() => copyText(activeCodeContent, `code-${codeTab}`)}
                copied={copiedKey === `code-${codeTab}`}
                copyLabel={isEn ? "COPY SNIPPET" : "COPIAR CÓDIGO"}
                copiedLabel={isEn ? "COPIED" : "COPIADO"}
              />
              <div className="px-5 py-3 rounded-xl border border-[#242936] bg-[#0a0c10] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                <span>
                  {isEn ? "HOSTING PATH PREFIX:" : "RUTA PÚBLICA CONFIGURADA:"}{" "}
                  <strong className="text-emerald-400">{normalizedPath}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarTab("paths")}
                  className="text-[#60a5fa] hover:underline cursor-pointer"
                >
                  {isEn ? "Customize path →" : "Personalizar ruta →"}
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {showExportModal && exportData && (
        <ExportBundleModal
          isEn={isEn}
          exportData={exportData}
          normalizedPath={normalizedPath}
          copied={copiedKey === "modal-html"}
          onCopyHtml={() => copyText(exportData.htmlCode, "modal-html")}
          onDownloadZip={() =>
            triggerBlobDownload(exportData.zipBlob, "clearcut-favicons-bundle.zip")
          }
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}
