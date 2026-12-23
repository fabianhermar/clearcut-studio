"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Film,
  Sparkles,
  ImagePlus,
  Download,
  CloudUpload,
  Scissors,
  KeyRound,
  Loader2,
  X,
  AlertTriangle,
  Archive,
  Volume2,
  VolumeX,
  Layers,
  Type,
  ArrowRightLeft,
  Lock,
  GitBranchPlus,
  Combine,
  CheckCircle2,
} from "lucide-react";
import {
  getModelsByKind,
  getProviderMeta,
  getVideoModelSpec,
  hasProviderKey,
} from "@/lib/ai-studio/providers";
import {
  blobToDataUrl,
  downloadSingleAsset,
  extractLastFrameFromVideo,
  stitchVideoClipsToWebm,
} from "@/lib/ai-studio/export-utils";
import { ModelSelector } from "./model-selector";
import type {
  ApiKeyVault,
  GeneratedAsset,
  VideoBitrateTier,
  VideoInputMode,
  VideoResolutionTier,
} from "@/lib/ai-studio/types";

interface CreateVideoPanelProps {
  /** Aborted when the whole studio unmounts; status polling must outlive this panel. */
  studioLifetimeRef: React.RefObject<AbortController | null>;
  vault: ApiKeyVault;
  billingMode?: "byok" | "credits";
  onBalanceUpdated?: (balance: number) => void;
  assets: GeneratedAsset[];
  initialReferenceAsset?: GeneratedAsset | null;
  initialExtendVideo?: GeneratedAsset | null;
  onAddAsset: (asset: GeneratedAsset) => void;
  onUpdateAsset?: (id: string, patch: Partial<GeneratedAsset>) => void;
  onSaveToDrive: (asset: GeneratedAsset) => Promise<void>;
  onSendToEditVideo: (asset: GeneratedAsset) => void;
  onOpenApiVault: () => void;
  onDownloadBatchZip: (items: GeneratedAsset[]) => Promise<void>;
  lang?: string;
}

const VIDEO_RATIOS = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"];
const ALL_RESOLUTIONS: VideoResolutionTier[] = ["480p", "720p", "1080p", "2K", "4K"];

const ALL_BITRATES: Array<{
  id: VideoBitrateTier;
  shortEs: string;
  shortEn: string;
  mbps: string;
}> = [
  { id: "draft", shortEs: "Draft", shortEn: "Draft", mbps: "4 Mbps" },
  { id: "normal", shortEs: "Normal", shortEn: "Normal", mbps: "8 Mbps" },
  { id: "high", shortEs: "Alta", shortEn: "High", mbps: "16 Mbps" },
  { id: "ultra", shortEs: "Ultra", shortEn: "Ultra", mbps: "28 Mbps" },
];

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export function CreateVideoPanel({
  studioLifetimeRef,
  vault,
  billingMode = "byok",
  onBalanceUpdated,
  assets,
  initialReferenceAsset,
  initialExtendVideo,
  onAddAsset,
  onUpdateAsset,
  onSaveToDrive,
  onSendToEditVideo,
  onOpenApiVault,
  onDownloadBatchZip,
  lang = "es",
}: CreateVideoPanelProps) {
  const isEn = lang === "en";
  const videoModels = getModelsByKind("video");

  const [selectedModelId, setSelectedModelId] = useState(videoModels[0].id);
  const selectedModel = videoModels.find((m) => m.id === selectedModelId) || videoModels[0];
  const spec = getVideoModelSpec(selectedModel);

  const [prompt, setPrompt] = useState("");
  const [inputMode, setInputMode] = useState<VideoInputMode>("text");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [resolution, setResolution] = useState<VideoResolutionTier>(spec.defaultResolution);
  const [bitrate, setBitrate] = useState<VideoBitrateTier>(spec.defaultBitrate);
  const [durationSec, setDurationSec] = useState<number>(spec.defaultDurationSec);
  const [generateAudio, setGenerateAudio] = useState<boolean>(spec.supportsAudio);

  const [startFrame, setStartFrame] = useState<string | null>(
    initialReferenceAsset?.dataUrl || null
  );
  const [endFrame, setEndFrame] = useState<string | null>(null);
  const [omniReferences, setOmniReferences] = useState<string[]>([]);

  // Google Flow-style Scene Extension State
  const [extendingFrom, setExtendingFrom] = useState<GeneratedAsset | null>(null);
  const [isExtractingFrame, setIsExtractingFrame] = useState(false);
  const [isStitching, setIsStitching] = useState(false);
  const [stitchProgress, setStitchProgress] = useState(0);
  const [flowFeedback, setFlowFeedback] = useState<string | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [statusLabel, setStatusLabel] = useState("");
  const [error, setError] = useState<string | null>(null);

  const startInputRef = useRef<HTMLInputElement>(null);
  const endInputRef = useRef<HTMLInputElement>(null);
  const omniInputRef = useRef<HTMLInputElement>(null);
  const renderAbortRef = useRef<AbortController | null>(null);

  // Auto-clamp parameters whenever the selected video model changes!
  useEffect(() => {
    const nextSpec = getVideoModelSpec(selectedModel);
    setResolution((prev) =>
      nextSpec.resolutions.includes(prev) ? prev : nextSpec.defaultResolution
    );
    setBitrate((prev) =>
      nextSpec.bitrates.includes(prev) ? prev : nextSpec.defaultBitrate
    );
    setDurationSec((prev) => {
      if (nextSpec.allowedDurations && nextSpec.allowedDurations.length > 0) {
        if (nextSpec.allowedDurations.includes(prev)) return prev;
        return nextSpec.defaultDurationSec;
      }
      if (prev < nextSpec.minDurationSec) return nextSpec.minDurationSec;
      if (prev > nextSpec.maxDurationSec) return nextSpec.maxDurationSec;
      return prev;
    });
    if (!nextSpec.supportsAudio) {
      setGenerateAudio(false);
    }
    setInputMode((prev) => {
      if (prev === "omni-ref" && !nextSpec.supportsOmniRef) {
        return nextSpec.supportsStartEnd ? "start-end" : "text";
      }
      if (prev === "start-end" && !nextSpec.supportsStartEnd) {
        return "text";
      }
      return prev;
    });
  }, [selectedModel]);

  useEffect(() => {
    if (initialReferenceAsset?.dataUrl) {
      setStartFrame(initialReferenceAsset.dataUrl);
      if (spec.supportsStartEnd) setInputMode("start-end");
      if (!prompt && initialReferenceAsset.prompt) {
        setPrompt(`Smooth cinematic camera push-in on: ${initialReferenceAsset.prompt}`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialReferenceAsset?.id]);

  // Handle direct "Extend Scene (Flow)" handoff from Video Editor
  useEffect(() => {
    if (initialExtendVideo) {
      handleStartSceneExtension(initialExtendVideo);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialExtendVideo?.id]);

  const providerMeta = getProviderMeta(selectedModel.provider);
  const providerReady =
    billingMode === "credits" ? true : hasProviderKey(vault, selectedModel.provider);
  const videoAssets = assets.filter((a) => a.kind === "video");
  const sessionImages = assets.filter((a) => a.kind === "image");

  // Group chained Flow scenes for the Flow Timeline Sequencer
  const flowChains = useMemo(() => {
    const map = new Map<string, GeneratedAsset[]>();
    for (const vid of videoAssets) {
      if (!vid.sceneChainId) continue;
      const list = map.get(vid.sceneChainId) || [];
      list.push(vid);
      map.set(vid.sceneChainId, list);
    }
    const result: Array<{ chainId: string; scenes: GeneratedAsset[] }> = [];
    for (const [chainId, scenes] of map.entries()) {
      scenes.sort((a, b) => (a.sceneNumber || 1) - (b.sceneNumber || 1));
      if (scenes.length >= 2) {
        result.push({ chainId, scenes });
      }
    }
    return result;
  }, [videoAssets]);

  const handleStartSceneExtension = async (video: GeneratedAsset) => {
    setError(null);
    setIsExtractingFrame(true);
    try {
      const lastFrame = await extractLastFrameFromVideo(video.dataUrl);
      setExtendingFrom(video);
      setStartFrame(lastFrame.dataUrl);
      setEndFrame(null);
      if (spec.supportsStartEnd) {
        setInputMode("start-end");
      }
      setFlowFeedback(
        isEn
          ? `Last frame extracted (${lastFrame.width}×${lastFrame.height}). Write the prompt for Scene ${(video.sceneNumber || 1) + 1}!`
          : `Último fotograma extraído (${lastFrame.width}×${lastFrame.height}). ¡Escribe el prompt para la Escena ${(video.sceneNumber || 1) + 1}!`
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isEn
          ? "Could not extract final frame."
          : "No se pudo extraer el último fotograma."
      );
    } finally {
      setIsExtractingFrame(false);
    }
  };

  const handleStitchChain = async (scenes: GeneratedAsset[]) => {
    if (scenes.length < 2) return;
    setIsStitching(true);
    setStitchProgress(0);
    setError(null);
    try {
      const merged = await stitchVideoClipsToWebm(scenes, (pct) => setStitchProgress(pct));
      const fullAsset: GeneratedAsset = {
        id: `flow-full-${Date.now()}`,
        kind: "video",
        name: `clearcut-flow-${scenes.length}scenes`,
        dataUrl: merged.dataUrl,
        mimeType: merged.mimeType,
        prompt: `Flow Sequence (${scenes.length} scenes · ${merged.totalDurationSec}s)`,
        provider: "local",
        model: "flow-stitcher",
        durationSec: merged.totalDurationSec,
        sizeBytes: merged.sizeBytes,
        createdAt: Date.now(),
      };
      onAddAsset(fullAsset);
      await downloadSingleAsset(fullAsset);
      setFlowFeedback(
        isEn
          ? `Full ${merged.totalDurationSec}s video stitched (${scenes.length} scenes) and downloaded!`
          : `¡Video completo de ${merged.totalDurationSec}s unido (${scenes.length} escenas) y descargado!`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to stitch scenes");
    } finally {
      setIsStitching(false);
    }
  };

  const handleDurationSliderChange = (rawVal: number) => {
    if (spec.allowedDurations && spec.allowedDurations.length > 0) {
      // Snap to nearest allowed discrete duration
      const nearest = spec.allowedDurations.reduce((best, curr) =>
        Math.abs(curr - rawVal) < Math.abs(best - rawVal) ? curr : best
      );
      setDurationSec(nearest);
    } else {
      setDurationSec(
        Math.max(spec.minDurationSec, Math.min(spec.maxDurationSec, rawVal))
      );
    }
  };

  const handleUploadSingleFrame = async (
    file: File | undefined,
    target: "start" | "end"
  ) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = await blobToDataUrl(file);
    if (target === "start") setStartFrame(url);
    else setEndFrame(url);
  };

  const handleUploadOmniRefs = async (files: FileList | null) => {
    if (!files) return;
    const next = [...omniReferences];
    for (const file of Array.from(files).slice(0, 4 - next.length)) {
      if (!file.type.startsWith("image/")) continue;
      next.push(await blobToDataUrl(file));
    }
    setOmniReferences(next);
  };

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) return;
    if (!providerReady) {
      onOpenApiVault();
      return;
    }

    setError(null);
    setIsGenerating(true);
    // One controller per render, so cancelling and starting again cannot revive the old polling
    const renderAbort = new AbortController();
    renderAbortRef.current = renderAbort;
    const studioSignal = studioLifetimeRef.current?.signal;
    // Chained by hand: AbortSignal.any is missing in Safari before 17.4
    const abortWithStudio = () => renderAbort.abort();
    studioSignal?.addEventListener("abort", abortWithStudio);
    const { signal } = renderAbort;
    setStatusLabel(
      isEn ? "Submitting video render job..." : "Enviando trabajo de render de video..."
    );

    const chainId = extendingFrom
      ? extendingFrom.sceneChainId || `flow-${extendingFrom.id}`
      : `flow-${Date.now()}`;
    const nextSceneNumber = extendingFrom ? (extendingFrom.sceneNumber || 1) + 1 : 1;

    // Immutably tag the parent clip with chainId + sceneNumber 1 on its first extension
    if (extendingFrom && !extendingFrom.sceneChainId) {
      onUpdateAsset?.(extendingFrom.id, {
        sceneChainId: chainId,
        sceneNumber: 1,
      });
    }

    try {
      const entry = vault[selectedModel.provider];
      const startRes = await fetch("/api/ai/video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-billing-mode": billingMode,
          ...(billingMode !== "credits" ? { "x-api-key": entry.apiKey.trim() } : {}),
        },
        body: JSON.stringify({
          action: "start",
          provider: selectedModel.provider,
          model: selectedModel.id,
          prompt: prompt.trim(),
          inputMode,
          aspectRatio,
          resolution,
          bitrate,
          durationSec,
          generateAudio: spec.supportsAudio ? generateAudio : false,
          referenceImage:
            inputMode === "start-end"
              ? startFrame || undefined
              : inputMode === "omni-ref"
              ? omniReferences[0] || undefined
              : undefined,
          endReferenceImage: inputMode === "start-end" ? endFrame || undefined : undefined,
          referenceImages:
            inputMode === "omni-ref" && omniReferences.length > 0
              ? omniReferences
              : undefined,
          customBaseUrl: entry.baseUrl,
          customModel: entry.customModel,
        }),
      });

      // A finished video arrives as the response body; everything else is JSON
      const isVideo = (res: Response) => res.headers.get("content-type")?.startsWith("video/");
      const startedWithVideo = startRes.ok && isVideo(startRes);
      const startData = startedWithVideo ? {} : await startRes.json();
      if (!startRes.ok || startData.error) {
        throw new Error(startData.error || `HTTP ${startRes.status}`);
      }
      const creditsRemaining = startedWithVideo
        ? Number(startRes.headers.get("x-credits-remaining") ?? NaN)
        : startData.creditsRemaining;
      if (Number.isFinite(creditsRemaining)) {
        onBalanceUpdated?.(creditsRemaining);
      }

      const saveCompletedVideo = (dataUrl: string, mimeType: string, sizeBytes?: number) => {
        onAddAsset({
          id: `video-${Date.now()}`,
          kind: "video",
          name: `clearcut-${selectedModel.provider}-s${nextSceneNumber}`,
          dataUrl,
          mimeType: mimeType || "video/mp4",
          prompt: prompt.trim(),
          provider: selectedModel.provider,
          model: selectedModel.id,
          aspectRatio: `${aspectRatio} · ${resolution}`,
          durationSec,
          sizeBytes,
          sceneChainId: chainId,
          sceneNumber: nextSceneNumber,
          createdAt: Date.now(),
        });
        setExtendingFrom(null);
      };

      const saveVideoResponse = async (res: Response) => {
        const video = await res.blob();
        saveCompletedVideo(await readAsDataUrl(video), video.type, video.size);
      };

      if (startedWithVideo) {
        await saveVideoResponse(startRes);
        setIsGenerating(false);
        return;
      }

      const pollUrl = startData.pollUrl;
      if (!pollUrl) {
        throw new Error(
          isEn
            ? "Provider did not return a status polling URL."
            : "El proveedor no devolvió URL de estado."
        );
      }

      let throttled = 0;
      for (let attempt = 1; attempt <= 60; attempt++) {
        if (signal.aborted) return;
        setStatusLabel(
          isEn
            ? `Rendering ${resolution} (${durationSec}s · ${bitrate}) on ${providerMeta.shortName}... (${attempt}/60)`
            : `Renderizando ${resolution} (${durationSec}s · ${bitrate}) en ${providerMeta.shortName}... (${attempt}/60)`
        );
        await new Promise((r) => setTimeout(r, 4000));
        if (signal.aborted) return;

        const pollRes = await fetch("/api/ai/video", {
          method: "POST",
          signal,
          headers: {
            "Content-Type": "application/json",
            "x-billing-mode": billingMode,
            ...(billingMode !== "credits" ? { "x-api-key": entry.apiKey.trim() } : {}),
          },
          body: JSON.stringify({
            action: "poll",
            provider: selectedModel.provider,
            model: selectedModel.id,
            operationId: startData.operationId,
            pollUrl,
          }),
        });

        // Throttling must not use up attempts for a render that is already paid for
        if (pollRes.status === 429) {
          if (++throttled <= 30) attempt--;
          continue;
        }

        if (pollRes.ok && isVideo(pollRes)) {
          try {
            await saveVideoResponse(pollRes);
          } catch {
            // The download was cut off: the render is finished and paid for, so ask again
            continue;
          }
          setStatusLabel("");
          setIsGenerating(false);
          return;
        }

        const pollData = await pollRes.json();
        if (pollData.error) throw new Error(pollData.error);
        if (pollData.status === "failed") {
          throw new Error(pollData.error || "Video rendering failed");
        }
      }

      throw new Error(
        isEn
          ? "Video generation is taking longer than expected. Check your provider dashboard."
          : "La generación de video tardó más de lo esperado. Verifica el estado en tu proveedor."
      );
    } catch (err) {
      if (!signal.aborted) setError(err instanceof Error ? err.message : "Video error");
    } finally {
      studioSignal?.removeEventListener("abort", abortWithStudio);
      // A newer render may already own the UI state
      if (renderAbortRef.current === renderAbort) {
        setIsGenerating(false);
        setStatusLabel("");
      }
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 tactile-surface space-y-5">
        {/* Header + Grouped Model Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/80">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0f766e]">
              <Film className="w-3.5 h-3.5" />
              <span>
                MOTION ENGINE // {spec.resolutions[spec.resolutions.length - 1]} MAX ·{" "}
                {spec.minDurationSec}–{spec.maxDurationSec}s
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground mt-0.5">
              {isEn ? "AI Video Generator & Flow Sequencer" : "Generador de Video IA y Secuenciador Flow"}
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <ModelSelector
              models={videoModels}
              selectedModelId={selectedModelId}
              onSelect={setSelectedModelId}
              vault={vault}
              onOpenApiVault={onOpenApiVault}
              lang={lang}
              align="right"
            />

            {!providerReady && (
              <button
                type="button"
                onClick={onOpenApiVault}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ff4d00]/12 border border-[#ff4d00]/30 text-[#b83700] text-xs font-mono font-bold cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? `Add ${providerMeta.shortName} Key`
                    : `Añadir Key ${providerMeta.shortName}`}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Active Flow Scene Extension Banner */}
        {extendingFrom && (
          <div className="p-3.5 rounded-xl bg-[#0c0e12] text-white border border-[#1e40ff]/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {startFrame && (
                <img
                  src={startFrame}
                  alt="Continuity frame"
                  className="w-14 h-10 object-cover rounded-lg border border-white/20 shrink-0"
                />
              )}
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#60a5fa] uppercase">
                  <GitBranchPlus className="w-3.5 h-3.5" />
                  <span>
                    FLOW CONTINUITY // {isEn ? "SCENE" : "ESCENA"}{" "}
                    {String((extendingFrom.sceneNumber || 1) + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs text-slate-300 truncate">
                  {isEn
                    ? `Continuing seamlessly from last frame of "${extendingFrom.name}"`
                    : `Continuando desde el último fotograma de "${extendingFrom.name}"`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setExtendingFrom(null);
                setStartFrame(null);
              }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{isEn ? "Cancel extension" : "Salir de extensión"}</span>
            </button>
          </div>
        )}

        {/* Input Mode Selector Bar (Model-Aware Locking) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-background border border-border">
            <button
              type="button"
              onClick={() => setInputMode("text")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                inputMode === "text"
                  ? "bg-[#0c0e12] text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{isEn ? "Text to Video" : "Texto a Video"}</span>
            </button>

            <button
              type="button"
              disabled={!spec.supportsStartEnd}
              title={
                !spec.supportsStartEnd
                  ? isEn
                    ? `${selectedModel.name} does not support Start/End frames`
                    : `${selectedModel.name} no soporta fotogramas Inicio/Fin`
                  : undefined
              }
              onClick={() => setInputMode("start-end")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                !spec.supportsStartEnd
                  ? "opacity-40 cursor-not-allowed text-muted-foreground"
                  : inputMode === "start-end"
                  ? "bg-[#0c0e12] text-white cursor-pointer"
                  : "text-muted-foreground hover:text-foreground cursor-pointer"
              }`}
            >
              {!spec.supportsStartEnd ? (
                <Lock className="w-3 h-3" />
              ) : (
                <ArrowRightLeft className="w-3.5 h-3.5" />
              )}
              <span>{isEn ? "Start / End Frames" : "Fotogramas Inicio / Fin"}</span>
            </button>

            <button
              type="button"
              disabled={!spec.supportsOmniRef}
              title={
                !spec.supportsOmniRef
                  ? isEn
                    ? `${selectedModel.name} does not support Omni Reference`
                    : `${selectedModel.name} no soporta Omni Referencia`
                  : undefined
              }
              onClick={() => setInputMode("omni-ref")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                !spec.supportsOmniRef
                  ? "opacity-40 cursor-not-allowed text-muted-foreground"
                  : inputMode === "omni-ref"
                  ? "bg-[#0c0e12] text-white cursor-pointer"
                  : "text-muted-foreground hover:text-foreground cursor-pointer"
              }`}
            >
              {!spec.supportsOmniRef ? (
                <Lock className="w-3 h-3" />
              ) : (
                <Layers className="w-3.5 h-3.5" />
              )}
              <span>{isEn ? "Omni Reference (4×)" : "Omni Referencia (4×)"}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={!spec.supportsAudio}
            title={
              !spec.supportsAudio
                ? isEn
                  ? `${selectedModel.name} generates silent video only`
                  : `${selectedModel.name} solo genera video sin audio nativo`
                : undefined
            }
            onClick={() => setGenerateAudio((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-mono font-semibold transition-colors ${
              !spec.supportsAudio
                ? "opacity-45 cursor-not-allowed bg-background border-border text-muted-foreground"
                : generateAudio
                ? "bg-emerald-500/12 border-emerald-600/25 text-emerald-900 cursor-pointer"
                : "bg-background border-border text-muted-foreground cursor-pointer"
            }`}
          >
            {!spec.supportsAudio ? (
              <Lock className="w-3 h-3" />
            ) : generateAudio ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span>
              {!spec.supportsAudio
                ? isEn
                  ? "No Native Audio"
                  : "Sin Audio Nativo"
                : isEn
                ? `Native Audio: ${generateAudio ? "ON" : "OFF"}`
                : `Audio Nativo: ${generateAudio ? "ON" : "OFF"}`}
            </span>
          </button>
        </div>

        {/* Prompt + Mode-Specific Reference Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className={inputMode === "text" ? "lg:col-span-12" : "lg:col-span-7"}>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              placeholder={
                extendingFrom
                  ? isEn
                    ? "Describe what happens NEXT in this scene (camera movement, lighting change, new action)..."
                    : "Describe qué ocurre A CONTINUACIÓN en esta escena (movimiento de cámara, nueva acción, transición)..."
                  : isEn
                  ? "Describe camera motion, lighting transitions, subject action, sound cues, and pacing..."
                  : "Describe el movimiento de cámara, acción del sujeto, atmósfera, sonido e iluminación cinematográfica..."
              }
              className="w-full p-3.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:border-primary"
            />
          </div>

          {/* Start / End Frames UI */}
          {inputMode === "start-end" && (
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {/* Start Frame */}
              <div className="p-3 rounded-xl bg-[#faf9f5] border border-dashed border-border flex flex-col justify-between gap-2">
                <input
                  ref={startInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadSingleFrame(e.target.files?.[0], "start")}
                  className="hidden"
                />
                <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-muted-foreground">
                  <span>{isEn ? "Start Frame" : "Inicio (Start)"}</span>
                  {startFrame && (
                    <button
                      type="button"
                      onClick={() => setStartFrame(null)}
                      className="text-destructive cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {startFrame ? (
                  <img
                    src={startFrame}
                    alt="Start"
                    className="h-20 w-full object-cover rounded-lg bg-[#0c0e12]"
                  />
                ) : (
                  <div className="h-20 flex items-center justify-center text-muted-foreground">
                    <ImagePlus className="w-5 h-5" />
                  </div>
                )}
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => startInputRef.current?.click()}
                    className="flex-1 py-1 rounded-lg bg-card hover:bg-muted border border-border text-[10px] font-semibold cursor-pointer"
                  >
                    + {isEn ? "Upload" : "Subir"}
                  </button>
                  {sessionImages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setStartFrame(sessionImages[0].dataUrl)}
                      className="px-2 py-1 rounded-lg bg-card border border-border text-[10px] font-semibold text-primary cursor-pointer"
                    >
                      {isEn ? "Last" : "Última"}
                    </button>
                  )}
                </div>
              </div>

              {/* End Frame */}
              <div className="p-3 rounded-xl bg-[#faf9f5] border border-dashed border-border flex flex-col justify-between gap-2">
                <input
                  ref={endInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadSingleFrame(e.target.files?.[0], "end")}
                  className="hidden"
                />
                <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-muted-foreground">
                  <span>{isEn ? "End Frame" : "Fin (End)"}</span>
                  {endFrame && (
                    <button
                      type="button"
                      onClick={() => setEndFrame(null)}
                      className="text-destructive cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {endFrame ? (
                  <img
                    src={endFrame}
                    alt="End"
                    className="h-20 w-full object-cover rounded-lg bg-[#0c0e12]"
                  />
                ) : (
                  <div className="h-20 flex items-center justify-center text-muted-foreground">
                    <ImagePlus className="w-5 h-5 opacity-60" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => endInputRef.current?.click()}
                  className="w-full py-1 rounded-lg bg-card hover:bg-muted border border-border text-[10px] font-semibold cursor-pointer"
                >
                  + {isEn ? "Optional End" : "Fin (Opcional)"}
                </button>
              </div>
            </div>
          )}

          {/* Omni Reference Multi-Image UI */}
          {inputMode === "omni-ref" && (
            <div className="lg:col-span-5 p-3 rounded-xl bg-[#faf9f5] border border-dashed border-border flex flex-col justify-between gap-2">
              <input
                ref={omniInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleUploadOmniRefs(e.target.files)}
                className="hidden"
              />
              <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-muted-foreground">
                <span>OMNI REFERENCES ({omniReferences.length}/4)</span>
                {omniReferences.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOmniReferences([])}
                    className="text-destructive hover:underline cursor-pointer"
                  >
                    {isEn ? "Clear" : "Limpiar"}
                  </button>
                )}
              </div>
              {omniReferences.length > 0 ? (
                <div className="grid grid-cols-4 gap-1.5">
                  {omniReferences.map((src, i) => (
                    <div
                      key={i}
                      className="relative h-16 rounded-lg overflow-hidden border border-border"
                    >
                      <img src={src} alt={`Ref ${i + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setOmniReferences((prev) => prev.filter((_, idx) => idx !== i))
                        }
                        className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/75 text-white flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-4 text-center text-[11px] text-muted-foreground">
                  {isEn
                    ? "Attach up to 4 character, object, or scene references"
                    : "Adjunta hasta 4 referencias de personaje, objeto o escena"}
                </div>
              )}
              <button
                type="button"
                disabled={omniReferences.length >= 4}
                onClick={() => omniInputRef.current?.click()}
                className="w-full py-1.5 rounded-lg bg-card hover:bg-muted border border-border text-[11px] font-semibold disabled:opacity-40 cursor-pointer"
              >
                + {isEn ? "Add Reference Images" : "Agregar imágenes de referencia"}
              </button>
            </div>
          )}
        </div>

        {/* Model-Aware Technical Parameters: Resolution (with Locks), Bitrate (with Locks), Aspect Ratio & Duration Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 border-t border-border/70">
          {/* Resolution (Locked per Model!) */}
          <div className="lg:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-muted-foreground">
              <span>{isEn ? "Resolution (Model Limits)" : "Resolución (Según Modelo)"}</span>
              <span className="text-primary">
                MAX {spec.resolutions[spec.resolutions.length - 1]}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-background border border-border">
              {ALL_RESOLUTIONS.map((res) => {
                const supported = spec.resolutions.includes(res);
                const active = resolution === res;
                return (
                  <button
                    key={res}
                    type="button"
                    disabled={!supported}
                    title={
                      !supported
                        ? isEn
                          ? `${selectedModel.name} does not support ${res}`
                          : `${selectedModel.name} no soporta ${res}`
                        : res
                    }
                    onClick={() => supported && setResolution(res)}
                    className={`py-1.5 rounded-lg text-[11px] font-mono font-bold inline-flex items-center justify-center gap-1 transition-colors ${
                      !supported
                        ? "opacity-35 cursor-not-allowed text-muted-foreground line-through"
                        : active
                        ? "bg-[#0c0e12] text-white cursor-pointer"
                        : "text-foreground hover:bg-muted cursor-pointer"
                    }`}
                  >
                    {!supported && <Lock className="w-2.5 h-2.5 shrink-0" />}
                    <span>{res}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bitrate / Quality (Locked per Model!) */}
          <div className="lg:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-muted-foreground">
              <span>{isEn ? "Bitrate / Encoding Tier" : "Bitrate / Calidad"}</span>
              <span className="text-foreground">
                {ALL_BITRATES.find((b) => b.id === bitrate)?.mbps}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-background border border-border">
              {ALL_BITRATES.map((tier) => {
                const supported = spec.bitrates.includes(tier.id);
                const active = bitrate === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    disabled={!supported}
                    title={
                      !supported
                        ? isEn
                          ? `Not available on ${selectedModel.name}`
                          : `No disponible en ${selectedModel.name}`
                        : tier.mbps
                    }
                    onClick={() => supported && setBitrate(tier.id)}
                    className={`py-1.5 rounded-lg text-[11px] font-mono font-bold inline-flex items-center justify-center gap-1 transition-colors ${
                      !supported
                        ? "opacity-35 cursor-not-allowed text-muted-foreground"
                        : active
                        ? "bg-primary text-white cursor-pointer"
                        : "text-foreground hover:bg-muted cursor-pointer"
                    }`}
                  >
                    {!supported && <Lock className="w-2.5 h-2.5 shrink-0" />}
                    <span>{isEn ? tier.shortEn : tier.shortEs}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Aspect Ratio */}
          <div className="lg:col-span-2 space-y-1.5">
            <label
              htmlFor="video-ratio-select"
              className="block text-[10px] font-mono font-bold uppercase text-muted-foreground"
            >
              {isEn ? "Aspect Ratio" : "Tamaño"}
            </label>
            <select
              id="video-ratio-select"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full h-[38px] px-2.5 rounded-xl bg-background border border-border text-xs font-mono font-bold cursor-pointer"
            >
              {VIDEO_RATIOS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Duration Slider Row + Primary Generate CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-2 border-t border-border/60">
          <div className="lg:col-span-9 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-bold uppercase text-muted-foreground">
                {isEn ? "Clip Duration" : "Duración del Clip"}
                {spec.allowedDurations ? ` (${spec.allowedDurations.join(" / ")}s)` : ""}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                {durationSec}s ·{" "}
                {isEn
                  ? `Range ${spec.minDurationSec}s–${spec.maxDurationSec}s`
                  : `Rango ${spec.minDurationSec}s–${spec.maxDurationSec}s`}
              </span>
            </div>

            <input
              type="range"
              aria-label={isEn ? "Clip duration in seconds" : "Duración del clip en segundos"}
              min={spec.minDurationSec}
              max={spec.maxDurationSec}
              step={1}
              value={durationSec}
              onChange={(e) => handleDurationSliderChange(Number(e.target.value))}
            />

            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
              <span>{spec.minDurationSec}s</span>
              {spec.allowedDurations ? (
                <div className="flex items-center gap-1.5">
                  {spec.allowedDurations.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setDurationSec(sec)}
                      className={`px-2 py-0.5 rounded border text-[10px] font-bold cursor-pointer ${
                        durationSec === sec
                          ? "bg-foreground text-white border-foreground"
                          : "bg-background border-border hover:border-primary"
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-[10px]">
                  {isEn
                    ? "Need longer? Chain scenes with Flow Extension below"
                    : "¿Más largo? Encadena escenas con Extender Escena (Flow)"}
                </span>
              )}
              <span>{spec.maxDurationSec}s</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            {isGenerating ? (
              <button
                type="button"
                onClick={() => {
                  renderAbortRef.current?.abort();
                  setIsGenerating(false);
                }}
                className="w-full h-11 rounded-full bg-destructive text-white text-xs font-bold cursor-pointer"
              >
                {isEn ? "Cancel Render" : "Cancelar Render"}
              </button>
            ) : (
              <button
                type="button"
                disabled={!prompt.trim()}
                onClick={handleGenerateVideo}
                className="w-full h-11 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-45 text-white text-xs font-bold inline-flex items-center justify-center gap-2 tactile-button cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {extendingFrom
                    ? isEn
                      ? `Generate Scene ${(extendingFrom.sceneNumber || 1) + 1}`
                      : `Generar Escena ${(extendingFrom.sceneNumber || 1) + 1}`
                    : isEn
                    ? `Generate Video (${durationSec}s)`
                    : `Generar Video (${durationSec}s)`}
                </span>
              </button>
            )}
          </div>
        </div>

        {flowFeedback && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-600/25 text-xs text-emerald-900 font-medium flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {flowFeedback}
            </span>
            <button
              type="button"
              onClick={() => setFlowFeedback(null)}
              className="text-emerald-800 hover:text-emerald-950 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {isGenerating && (
          <div className="p-3.5 rounded-xl bg-[#0c0e12] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-mono">
              <Loader2 className="w-4 h-4 text-[#60a5fa] animate-spin shrink-0" />
              <span>{statusLabel}</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              {resolution} · {durationSec}s
            </span>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/25 text-xs text-destructive flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </section>

      {/* Google Flow-Style Chained Storyboard Sequences */}
      {flowChains.map((chain) => {
        const totalDur = chain.scenes.reduce((acc, s) => acc + (s.durationSec || 5), 0);
        return (
          <section
            key={chain.chainId}
            className="rounded-2xl border border-[#242936] bg-[#0c0e12] text-white p-5 space-y-4 darkroom-chassis"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#242936]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#60a5fa] uppercase tracking-wider">
                  <GitBranchPlus className="w-3.5 h-3.5" />
                  <span>
                    FLOW SEQUENCE // {chain.scenes.length}{" "}
                    {isEn ? "CHAINED SCENES" : "ESCENAS ENCADENADAS"} · ~{totalDur}s
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-white mt-0.5">
                  {isEn ? "Extended Multi-Scene Video" : "Video Extendido Escena por Escena"}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isExtractingFrame}
                  onClick={() =>
                    handleStartSceneExtension(chain.scenes[chain.scenes.length - 1])
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1d2230] hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <GitBranchPlus className="w-3.5 h-3.5 text-[#60a5fa]" />
                  <span>+ {isEn ? "Add Next Scene" : "Extender Escena"}</span>
                </button>
                <button
                  type="button"
                  disabled={isStitching}
                  onClick={() => handleStitchChain(chain.scenes)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1e40ff] hover:bg-[#1530cc] text-white text-xs font-bold cursor-pointer"
                >
                  {isStitching ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Combine className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isStitching
                      ? `${stitchProgress}%`
                      : isEn
                      ? "Stitch Full Video (.WebM)"
                      : "Unir Video Completo (.WebM)"}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {chain.scenes.map((scene, idx) => (
                <div
                  key={scene.id}
                  className="rounded-xl border border-[#242936] bg-[#14171f] overflow-hidden"
                >
                  <div className="aspect-video bg-black relative">
                    <video
                      src={scene.dataUrl}
                      controls
                      playsInline
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-black/80 text-[9px] font-mono font-bold text-[#60a5fa]">
                      ESCENA {String(idx + 1).padStart(2, "0")} · {scene.durationSec || 5}s
                    </span>
                  </div>
                  <p className="p-2.5 text-[11px] text-slate-300 line-clamp-2">{scene.prompt}</p>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* Generated Video Gallery */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-base text-foreground">
            {isEn
              ? `Generated Videos (${videoAssets.length})`
              : `Videos Generados (${videoAssets.length})`}
          </h3>
          {videoAssets.length > 0 && (
            <button
              type="button"
              onClick={() => onDownloadBatchZip(videoAssets)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card hover:bg-muted border border-border text-xs font-semibold cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5 text-primary" />
              <span>{isEn ? "Download All ZIP" : "Descargar videos (.ZIP)"}</span>
            </button>
          )}
        </div>

        {videoAssets.length === 0 ? (
          <div className="bg-card border border-dashed border-border rounded-2xl p-10 text-center space-y-2 studio-grid">
            <Film className="w-8 h-8 text-muted-foreground mx-auto" />
            <p className="text-sm font-semibold text-foreground">
              {isEn ? "No AI videos generated yet" : "Aún no hay videos generados en esta sesión"}
            </p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              {isEn
                ? "Resolution, bitrate, duration range, and input modes adapt automatically to each selected model. After generating a clip, click 'Extend Scene (Flow)' to chain scenes into a longer movie."
                : "La resolución, bitrate, rango de duración y modos de entrada se ajustan y bloquean automáticamente según las capacidades reales de cada modelo. Al generar un clip, pulsa 'Extender Escena (Flow)' para continuar la historia."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videoAssets.map((video) => (
              <div
                key={video.id}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-soft"
              >
                <div className="bg-[#0c0e12] aspect-video relative">
                  <video
                    src={video.dataUrl}
                    controls
                    playsInline
                    className="w-full h-full object-contain"
                  />
                  {video.sceneNumber && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 text-[10px] font-mono text-[#60a5fa] font-bold">
                      ESCENA {String(video.sceneNumber).padStart(2, "0")}
                    </span>
                  )}
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-foreground line-clamp-2">
                      {video.prompt || video.name}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground mt-1">
                      {video.model} · {video.aspectRatio || "16:9"}
                      {video.durationSec ? ` · ${video.durationSec}s` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/70">
                    <button
                      type="button"
                      disabled={isExtractingFrame}
                      onClick={() => handleStartSceneExtension(video)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-semibold cursor-pointer"
                    >
                      <GitBranchPlus className="w-3.5 h-3.5" />
                      <span>{isEn ? "Extend Scene (Flow)" : "Extender Escena (Flow)"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadSingleAsset(video)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-foreground hover:bg-primary text-white text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isEn ? "Download" : "Descargar"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSendToEditVideo(video)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background hover:bg-muted border border-border text-xs font-semibold cursor-pointer"
                    >
                      <Scissors className="w-3.5 h-3.5 text-primary" />
                      <span>{isEn ? "Edit" : "Editar"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSaveToDrive(video)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-800 border border-emerald-600/20 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <CloudUpload className="w-3.5 h-3.5" />
                      <span>{video.driveFileId ? "Drive ✓" : "Drive"}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
