import type {
  AspectRatioPreset,
  BatchCount,
  ResolutionTier,
} from "../types";

export const API_VAULT_STORAGE_KEY = "clearcut_ai_studio_vault_v1";

export const BATCH_COUNTS: BatchCount[] = [1, 2, 4, 6, 8];

export const RESOLUTION_TIERS: Array<{
  id: ResolutionTier;
  label: string;
  pxHint: string;
}> = [
  { id: "0.5K", label: "0.5K", pxHint: "512px" },
  { id: "1K", label: "1K", pxHint: "1024px" },
  { id: "2K", label: "2K", pxHint: "2048px" },
  { id: "4K", label: "4K", pxHint: "4096px" },
  { id: "8K", label: "8K", pxHint: "8192px" },
];

export const ASPECT_RATIO_OPTIONS: Array<{
  id: AspectRatioPreset;
  labelEs: string;
  labelEn: string;
  w: number;
  h: number;
  openAiSize: "1024x1024" | "1536x1024" | "1024x1536";
}> = [
  { id: "1:1", labelEs: "Cuadrado", labelEn: "Square", w: 1024, h: 1024, openAiSize: "1024x1024" },
  { id: "16:9", labelEs: "Panorámico", labelEn: "Widescreen", w: 1344, h: 768, openAiSize: "1536x1024" },
  { id: "9:16", labelEs: "Vertical Reels", labelEn: "Vertical Reels", w: 768, h: 1344, openAiSize: "1024x1536" },
  { id: "4:5", labelEs: "Retrato Social", labelEn: "Social Portrait", w: 896, h: 1120, openAiSize: "1024x1536" },
  { id: "3:2", labelEs: "Editorial 35mm", labelEn: "Editorial 35mm", w: 1248, h: 832, openAiSize: "1536x1024" },
  { id: "2:3", labelEs: "Póster", labelEn: "Poster", w: 832, h: 1248, openAiSize: "1024x1536" },
  { id: "4:3", labelEs: "Clásico 4:3", labelEn: "Classic 4:3", w: 1152, h: 896, openAiSize: "1536x1024" },
  { id: "3:4", labelEs: "Revista 3:4", labelEn: "Magazine 3:4", w: 896, h: 1152, openAiSize: "1024x1536" },
  { id: "21:9", labelEs: "Cinemascope", labelEn: "Ultrawide", w: 1536, h: 640, openAiSize: "1536x1024" },
];

export interface StylePreset {
  id: string;
  labelEs: string;
  labelEn: string;
  promptSuffix: string;
}

export const STYLE_PRESETS: StylePreset[] = [
  { id: "none", labelEs: "Sin filtro", labelEn: "Raw / Natural", promptSuffix: "" },
  {
    id: "optical-studio",
    labelEs: "Fotografía Estudio",
    labelEn: "Optical Studio",
    promptSuffix:
      "shot on medium format camera, calibrated studio lighting, sharp micro-contrast, crisp depth of field, photorealistic editorial photography",
  },
  {
    id: "cinematic",
    labelEs: "Cinematográfico",
    labelEn: "Cinematic Film",
    promptSuffix:
      "anamorphic 35mm film still, atmospheric volumetric light, subtle film grain, rich color grading, cinema composition",
  },
  {
    id: "product-3d",
    labelEs: "Producto 3D",
    labelEn: "3D Product",
    promptSuffix:
      "ultra-clean industrial design render, tactile anodized materials, soft global illumination, minimalist pedestal, octane studio render",
  },
  {
    id: "editorial-swiss",
    labelEs: "Editorial Suizo",
    labelEn: "Swiss Editorial",
    promptSuffix:
      "minimalist Swiss architectural aesthetic, clean geometry, warm daylight, tactile paper tones, balanced negative space",
  },
  {
    id: "illustration",
    labelEs: "Ilustración / Arte",
    labelEn: "Fine Illustration",
    promptSuffix:
      "expressive contemporary editorial illustration, cohesive palette, refined brushwork, crisp linework, art print quality",
  },
  {
    id: "anime",
    labelEs: "Anime / Estilizado",
    labelEn: "Anime / Stylized",
    promptSuffix:
      "high-detail modern anime key visual, dramatic rim lighting, vibrant cel shading, expressive framing",
  },
];

export const AUDIO_VOICES: Record<
  "openai" | "elevenlabs" | "gemini",
  Array<{ id: string; label: string; toneEs: string; toneEn: string }>
> = {
  openai: [
    { id: "nova", label: "Nova", toneEs: "Clara y cálida", toneEn: "Clear & warm" },
    { id: "alloy", label: "Alloy", toneEs: "Neutra editorial", toneEn: "Editorial neutral" },
    { id: "coral", label: "Coral", toneEs: "Expresiva", toneEn: "Expressive" },
    { id: "onyx", label: "Onyx", toneEs: "Profunda cine", toneEn: "Deep cinema" },
    { id: "shimmer", label: "Shimmer", toneEs: "Brillante", toneEn: "Bright" },
    { id: "sage", label: "Sage", toneEs: "Serena", toneEn: "Calm" },
  ],
  elevenlabs: [
    { id: "21m00Tcm4TlvDq8ikWAM", label: "Rachel", toneEs: "Narración versátil", toneEn: "Versatile narration" },
    { id: "EXAVITQu4vr4xnSDxMaL", label: "Bella", toneEs: "Cálida y suave", toneEn: "Warm & smooth" },
    { id: "ErXwobaYiN019PkySvjV", label: "Antoni", toneEs: "Documental", toneEn: "Documentary" },
    { id: "TxGEqnHWrfWFTfGW9XjX", label: "Josh", toneEs: "Dinámica", toneEn: "Dynamic" },
    { id: "pNInz6obpgDQGcFmaJgB", label: "Adam", toneEs: "Profunda", toneEn: "Deep narrator" },
  ],
  gemini: [
    { id: "Kore", label: "Kore", toneEs: "Firme y clara", toneEn: "Firm & clear" },
    { id: "Puck", label: "Puck", toneEs: "Animada", toneEn: "Upbeat" },
    { id: "Zephyr", label: "Zephyr", toneEs: "Brillante", toneEn: "Bright" },
    { id: "Aoede", label: "Aoede", toneEs: "Cálida", toneEn: "Warm" },
    { id: "Fenrir", label: "Fenrir", toneEs: "Excitante", toneEn: "Excitable" },
  ],
};

export function getDimensionsForRatio(
  ratio: AspectRatioPreset,
  resolution: ResolutionTier
): { width: number; height: number } {
  const found = ASPECT_RATIO_OPTIONS.find((r) => r.id === ratio) || ASPECT_RATIO_OPTIONS[0];
  const scale =
    resolution === "0.5K"
      ? 0.5
      : resolution === "2K"
      ? 2
      : resolution === "4K"
      ? 4
      : resolution === "8K"
      ? 8
      : 1;
  return {
    width: Math.round((found.w * scale) / 64) * 64,
    height: Math.round((found.h * scale) / 64) * 64,
  };
}
