"use client";

import React, { useState, useEffect } from "react";
import { Download, ImagePlus } from "lucide-react";
import { AspectRatioSettings, DEFAULT_ASPECT_RATIO_SETTINGS } from "./types";
import { processFittedImage } from "./fitter";
import { FitterSidebar, SidebarTab } from "./fitter-sidebar";
import { FitterStage } from "./fitter-stage";
import { WorkspaceHeader } from "@/components/studio/workspace-header";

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

  const [settings, setSettings] = useState<AspectRatioSettings>(
    DEFAULT_ASPECT_RATIO_SETTINGS
  );
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("canvas");
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [outputDims, setOutputDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [isExporting, setIsExporting] = useState(false);
  const [showThirdsGrid, setShowThirdsGrid] = useState(false);

  // Render live fast preview (max 1080px for snappy real-time feel)
  useEffect(() => {
    let active = true;
    const timeout = setTimeout(async () => {
      try {
        const res = await processFittedImage(imageSrc, settings, 1080);
        if (!active) return;
        setPreviewSrc(res.dataUrl);
        setOutputDims({ w: res.width, h: res.height });
      } catch (err) {
        console.error("Failed to render fitted preview:", err);
      }
    }, 55);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [imageSrc, settings]);

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      const { dataUrl } = await processFittedImage(imageSrc, settings, 2400);
      const a = document.createElement("a");
      a.href = dataUrl;
      const ext =
        settings.backgroundType === "transparent" ? "png" : settings.exportFormat;
      const ratioTag =
        settings.ratio === "custom"
          ? `${settings.customWidth}x${settings.customHeight}`
          : settings.ratio.replace(":", "x");
      a.download = `clearcut-frame-${ratioTag}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  };

  const resetTransform3D = () => {
    setSettings((s) => ({
      ...s,
      offsetX: 0,
      offsetY: 0,
      offsetZ: 0,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      scale: 82,
    }));
  };

  const hasCustomTransform =
    settings.offsetX !== 0 ||
    settings.offsetY !== 0 ||
    settings.offsetZ !== 0 ||
    settings.rotateX !== 0 ||
    settings.rotateY !== 0 ||
    settings.rotateZ !== 0 ||
    settings.scale !== 82;

  const ratioLabel =
    settings.ratio === "custom"
      ? `${settings.customWidth}:${settings.customHeight}`
      : settings.ratio.toUpperCase();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WorkspaceHeader
        slug="aspect-ratio-fitter"
        lang={lang}
        onClose={onClose || onReset}
        centerSlot={
          outputDims.w > 0 ? (
            <span className="font-mono text-xs font-semibold text-foreground px-2.5 py-1 rounded-full bg-muted border border-border tabular-nums">
              {outputDims.w} × {outputDims.h} px · {ratioLabel}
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
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isEn ? "New image" : "Nueva imagen"}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isExporting || !previewSrc}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0c0e12] hover:bg-primary disabled:opacity-50 text-white text-xs font-bold rounded-full transition-all tactile-button cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isExporting
                  ? isEn
                    ? "Exporting..."
                    : "Exportando..."
                  : isEn
                  ? `Download ${
                      settings.backgroundType === "transparent"
                        ? "PNG"
                        : settings.exportFormat.toUpperCase()
                    }`
                  : `Descargar ${
                      settings.backgroundType === "transparent"
                        ? "PNG"
                        : settings.exportFormat.toUpperCase()
                    }`}
              </span>
            </button>
          </div>
        }
      />

      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden bg-background">
        <FitterSidebar
          settings={settings}
          setSettings={setSettings}
          sidebarTab={sidebarTab}
          setSidebarTab={setSidebarTab}
          isEn={isEn}
          hasCustomTransform={hasCustomTransform}
          onResetTransform3D={resetTransform3D}
        />

        <FitterStage
          settings={settings}
          setSettings={setSettings}
          previewSrc={previewSrc}
          isExporting={isExporting}
          isEn={isEn}
          showThirdsGrid={showThirdsGrid}
          setShowThirdsGrid={setShowThirdsGrid}
          hasCustomTransform={hasCustomTransform}
          onResetTransform3D={resetTransform3D}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
}
