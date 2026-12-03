"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Copy, Check, ImagePlus, Download, Code2, Eye } from "lucide-react";
import {
  GradientSettings,
  DEFAULT_GRADIENT_SETTINGS,
  GradientStop,
} from "./types";
import {
  extractDetailedColors,
  generateGradientCSS,
  buildGradientStop,
  hexToRgb,
  buildCssVariablesCode,
  buildTailwindSnippet,
  buildGradientSvg,
  renderGradientToPng,
} from "./extractor";
import { WorkspaceHeader } from "@/components/studio/workspace-header";
import {
  DarkroomCodePanel,
  type DarkroomCodeTab,
} from "@/components/studio/darkroom-code-panel";
import { useCopyFeedback } from "@/hooks/use-copy-feedback";
import { triggerBlobDownload } from "@/lib/download-utils";
import { ChromaSidebar, type ChromaSidebarTab } from "./chroma-sidebar";
import { GradientStage, type StageContext } from "./gradient-stage";

interface EditorSectionProps {
  imageSrc: string;
  onReset: () => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

type CanvasView = "stage" | "code";
type CodeTab = "css" | "tailwind" | "variables" | "svg";

const CODE_TABS: readonly DarkroomCodeTab<CodeTab>[] = [
  { id: "css", label: "CSS" },
  { id: "tailwind", label: "Tailwind v4" },
  { id: "variables", label: "CSS :root" },
  { id: "svg", label: "SVG Vector" },
];

function redistributeStops(list: GradientStop[]): GradientStop[] {
  const denom = Math.max(1, list.length - 1);
  return list.map((s, idx) => ({
    ...s,
    position: Math.round((idx / denom) * 100),
  }));
}

export function EditorSection({
  imageSrc,
  onReset,
  onClose,
  dict,
  lang = "es",
}: EditorSectionProps) {
  const isEn = lang === "en" || dict?.header?.features === "Features";

  const [settings, setSettings] = useState<GradientSettings>(
    DEFAULT_GRADIENT_SETTINGS
  );
  const [stops, setStops] = useState<GradientStop[]>([]);
  const [selectedStopIdx, setSelectedStopIdx] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(true);
  const [isExportingPng, setIsExportingPng] = useState(false);

  const [sidebarTab, setSidebarTab] = useState<ChromaSidebarTab>("optics");
  const [canvasView, setCanvasView] = useState<CanvasView>("stage");
  const [stageContext, setStageContext] = useState<StageContext>("poster");
  const [codeTab, setCodeTab] = useState<CodeTab>("css");
  const { copiedKey, copyText } = useCopyFeedback();

  const runExtraction = useCallback(
    async (count: number) => {
      setIsProcessing(true);
      try {
        const extracted = await extractDetailedColors(imageSrc, count);
        setStops(extracted);
        setSelectedStopIdx(0);
      } catch (err) {
        console.error("Failed to extract colors:", err);
      } finally {
        setIsProcessing(false);
      }
    },
    [imageSrc]
  );

  useEffect(() => {
    let active = true;
    const timeout = setTimeout(async () => {
      if (!active) return;
      await runExtraction(settings.colorCount);
    }, 100);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [imageSrc, settings.colorCount, runExtraction]);

  const cssGradient = useMemo(
    () => generateGradientCSS(stops, settings.type, settings.angle),
    [stops, settings.type, settings.angle]
  );

  const cssFullCode = useMemo(
    () =>
      `/* ClearCut Chroma Lab */\nbackground-color: ${stops[0]?.hex || "#0c0e12"};\nbackground-image: ${cssGradient};`,
    [stops, cssGradient]
  );
  const cssVarsCode = useMemo(
    () => buildCssVariablesCode(stops, cssGradient),
    [stops, cssGradient]
  );
  const tailwindCode = useMemo(
    () => buildTailwindSnippet(stops, cssGradient),
    [stops, cssGradient]
  );
  const svgCode = useMemo(
    () => buildGradientSvg(stops, settings.type, settings.angle),
    [stops, settings.type, settings.angle]
  );
  const jsonTokens = useMemo(
    () =>
      JSON.stringify(
        {
          gradient: { type: settings.type, angle: settings.angle, css: cssGradient },
          palette: stops.map((s, i) => ({
            token: `chroma-${i + 1}`,
            hex: s.hex,
            rgb: s.rgb,
            hsl: s.hsl,
            stop: `${s.position}%`,
          })),
        },
        null,
        2
      ),
    [settings.type, settings.angle, cssGradient, stops]
  );

  const handleSampleStopColor = (r: number, g: number, b: number) => {
    if (stops.length === 0) return;
    const targetIdx = Math.min(selectedStopIdx, stops.length - 1);
    setStops((prev) =>
      prev.map((s, idx) =>
        idx === targetIdx ? buildGradientStop(r, g, b, s.position, s.id) : s
      )
    );
  };

  const handleReverseStops = () =>
    setStops((prev) => redistributeStops([...prev].reverse()));

  const handleShuffleStops = () =>
    setStops((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return redistributeStops(copy);
    });

  const handleUpdateStopColor = (idx: number, hex: string) => {
    const { r, g, b } = hexToRgb(hex);
    setStops((prev) =>
      prev.map((s, i) =>
        i === idx ? buildGradientStop(r, g, b, s.position, s.id) : s
      )
    );
  };

  const handleUpdateStopPosition = (idx: number, position: number) => {
    setStops((prev) => prev.map((s, i) => (i === idx ? { ...s, position } : s)));
  };

  const handleAddStop = () => {
    if (stops.length >= 6) return;
    const base =
      stops[stops.length - 1] || buildGradientStop(30, 64, 255, 50, "init");
    const next = buildGradientStop(
      Math.min(255, base.r + 32),
      Math.max(0, base.g - 18),
      Math.min(255, base.b + 40),
      100,
      `stop-${Date.now()}`
    );
    setStops((prev) => redistributeStops([...prev, next]));
    setSelectedStopIdx(stops.length);
  };

  const handleRemoveStop = (idx: number) => {
    if (stops.length <= 2) return;
    setStops((prev) => redistributeStops(prev.filter((_, i) => i !== idx)));
    setSelectedStopIdx((curr) => Math.max(0, Math.min(curr, stops.length - 2)));
  };

  const handleDownloadPng = async () => {
    setIsExportingPng(true);
    try {
      const blob = await renderGradientToPng(
        stops,
        settings.type,
        settings.angle,
        1920,
        1080
      );
      triggerBlobDownload(blob, `clearcut-gradient-${settings.type}-1080p.png`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([svgCode], { type: "image/svg+xml;charset=utf-8" });
    triggerBlobDownload(blob, `clearcut-gradient-${settings.type}.svg`);
  };

  const activeCodeContent =
    codeTab === "css"
      ? cssFullCode
      : codeTab === "tailwind"
      ? tailwindCode
      : codeTab === "variables"
      ? cssVarsCode
      : svgCode;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WorkspaceHeader
        slug="gradient-extractor"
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
                {isEn ? "New image" : "Nueva imagen"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isExportingPng || stops.length === 0}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-foreground bg-card hover:bg-muted border border-border rounded-full transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>{isExportingPng ? "..." : "PNG 1080p"}</span>
            </button>
            <button
              type="button"
              onClick={() => copyText(`background: ${cssGradient};`, "header-css")}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0c0e12] hover:bg-primary text-white text-xs font-bold rounded-full transition-all tactile-button cursor-pointer"
            >
              {copiedKey === "header-css" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isEn ? "CSS Copied" : "CSS Copiado"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isEn ? "Copy CSS" : "Copiar CSS"}</span>
                </>
              )}
            </button>
          </div>
        }
      />

      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden bg-background">
        <ChromaSidebar
          isEn={isEn}
          imageSrc={imageSrc}
          sidebarTab={sidebarTab}
          onSidebarTabChange={setSidebarTab}
          settings={settings}
          onSettingsChange={setSettings}
          stops={stops}
          selectedStopIdx={selectedStopIdx}
          onSelectStop={setSelectedStopIdx}
          onSampleStopColor={handleSampleStopColor}
          onReverseStops={handleReverseStops}
          onShuffleStops={handleShuffleStops}
          onResetExtraction={() => runExtraction(settings.colorCount)}
          onAddStop={handleAddStop}
          onRemoveStop={handleRemoveStop}
          onUpdateStopColor={handleUpdateStopColor}
          onUpdateStopPosition={handleUpdateStopPosition}
          isExportingPng={isExportingPng}
          onDownloadPng={handleDownloadPng}
          onDownloadSvg={handleDownloadSvg}
          jsonTokens={jsonTokens}
          copiedJson={copiedKey === "json-tokens"}
          onCopyJson={() => copyText(jsonTokens, "json-tokens")}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6 bg-background studio-grid order-1 lg:order-2">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-card p-3.5 rounded-2xl border border-border tactile-surface">
            <div
              role="tablist"
              aria-label={
                isEn ? "Gradient workspace view" : "Vista del espacio de degradados"
              }
              className="inline-flex items-center p-1 rounded-xl bg-muted border border-border"
            >
              <button
                type="button"
                role="tab"
                aria-selected={canvasView === "stage"}
                onClick={() => setCanvasView("stage")}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  canvasView === "stage"
                    ? "bg-[#0c0e12] text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isEn ? "Stage & Palette" : "Lienzo y Paleta"}</span>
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
                <Code2 className="w-3.5 h-3.5" />
                <span>
                  {isEn ? "CSS, Tailwind & SVG" : "Código CSS, Tailwind y SVG"}
                </span>
              </button>
            </div>

            {canvasView === "stage" && (
              <div className="inline-flex items-center p-1 rounded-xl bg-background border border-border font-mono text-[10px]">
                {(
                  [
                    { id: "poster", es: "PÓSTER", en: "POSTER" },
                    { id: "ui-card", es: "TARJETA UI", en: "UI CARD" },
                    { id: "typography", es: "TIPOGRAFÍA", en: "TYPE" },
                  ] as const
                ).map((ctx) => (
                  <button
                    key={ctx.id}
                    type="button"
                    onClick={() => setStageContext(ctx.id)}
                    className={`px-2.5 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
                      stageContext === ctx.id
                        ? "bg-primary text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isEn ? ctx.en : ctx.es}
                  </button>
                ))}
              </div>
            )}
          </div>

          {canvasView === "stage" ? (
            <GradientStage
              isEn={isEn}
              settings={settings}
              stops={stops}
              selectedStopIdx={selectedStopIdx}
              onSelectStop={setSelectedStopIdx}
              cssGradient={cssGradient}
              isProcessing={isProcessing}
              stageContext={stageContext}
              copiedKey={copiedKey}
              onCopy={copyText}
            />
          ) : (
            <DarkroomCodePanel
              tabs={CODE_TABS}
              activeTab={codeTab}
              onTabChange={setCodeTab}
              code={activeCodeContent}
              onCopy={() => copyText(activeCodeContent, `code-${codeTab}`)}
              copied={copiedKey === `code-${codeTab}`}
              copyLabel={isEn ? "COPY CODE" : "COPIAR CÓDIGO"}
              copiedLabel={isEn ? "COPIED" : "COPIADO"}
            />
          )}
        </main>
      </div>
    </div>
  );
}
