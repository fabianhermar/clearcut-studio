import type { AiProviderId, ApiKeyVault, ProviderMeta } from "../types";
import { API_VAULT_STORAGE_KEY } from "./presets";

export const PROVIDERS: ProviderMeta[] = [
  {
    id: "gemini",
    name: "Google AI Studio (Gemini)",
    shortName: "Gemini",
    taglineEs: "Nano Banana 2/Pro, Gemini Omni, Veo 3.1, TTS y Lyria 3.5 Música",
    taglineEn: "Nano Banana 2/Pro, Gemini Omni, Veo 3.1, TTS & Lyria 3.5 Music",
    capabilities: ["image", "edit", "video", "audio"],
    keyPlaceholder: "AIzaSy...",
    docsUrl: "https://aistudio.google.com/apikey",
    accentHex: "#1e40ff",
  },
  {
    id: "openai",
    name: "OpenAI (ChatGPT)",
    shortName: "OpenAI",
    taglineEs: "GPT Image 1.5, Edición con máscara, Sora Video y TTS",
    taglineEn: "GPT Image 1.5, Masked Edits, Sora Video & TTS",
    capabilities: ["image", "edit", "video", "audio"],
    keyPlaceholder: "sk-proj-...",
    docsUrl: "https://platform.openai.com/api-keys",
    accentHex: "#0f766e",
  },
  {
    id: "xai",
    name: "xAI Grok",
    shortName: "Grok",
    taglineEs: "Grok Imagine para imágenes y video rápido",
    taglineEn: "Grok Imagine for fast images & video",
    capabilities: ["image", "video"],
    keyPlaceholder: "xai-...",
    docsUrl: "https://console.x.ai/",
    accentHex: "#0c0e12",
  },
  {
    id: "bfl",
    name: "Black Forest Labs (Flux)",
    shortName: "Flux BFL",
    taglineEs: "FLUX 1.1 Pro Ultra, FLUX Kontext y FLUX 3 Video",
    taglineEn: "FLUX 1.1 Pro Ultra, FLUX Kontext & FLUX 3 Video",
    capabilities: ["image", "edit", "video"],
    keyPlaceholder: "bfl_...",
    docsUrl: "https://dashboard.bfl.ai/",
    accentHex: "#ff4d00",
  },
  {
    id: "fal",
    name: "Fal.ai Gateway",
    shortName: "Fal.ai",
    taglineEs: "Flux, Seedream, Ideogram, Kling, Luma y Stable Audio",
    taglineEn: "Flux, Seedream, Ideogram, Kling, Luma & Stable Audio",
    capabilities: ["image", "edit", "video", "audio"],
    keyPlaceholder: "fal_key_...",
    docsUrl: "https://fal.ai/dashboard/keys",
    accentHex: "#6d28d9",
  },
  {
    id: "stability",
    name: "Stability AI",
    shortName: "Stability",
    taglineEs: "Stable Diffusion 3.5 Large y Stable Image Ultra",
    taglineEn: "Stable Diffusion 3.5 Large & Stable Image Ultra",
    capabilities: ["image"],
    keyPlaceholder: "sk-...",
    docsUrl: "https://platform.stability.ai/account/keys",
    accentHex: "#b45309",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    shortName: "ElevenLabs",
    taglineEs: "Voces neuronales multilingües y efectos de sonido (SFX)",
    taglineEn: "Multilingual neural voices & Sound Effects (SFX)",
    capabilities: ["audio"],
    keyPlaceholder: "sk_...",
    docsUrl: "https://elevenlabs.io/app/settings/api-keys",
    accentHex: "#0284c7",
  },
  {
    id: "custom",
    name: "API Personalizada (OpenAI-Compatible)",
    shortName: "Custom API",
    taglineEs: "Conecta Together, Fireworks, OpenRouter o tu propio endpoint",
    taglineEn: "Connect Together, Fireworks, OpenRouter, or your own endpoint",
    capabilities: ["image", "video", "audio"],
    keyPlaceholder: "sk-... / token",
    docsUrl: "https://openrouter.ai/keys",
    accentHex: "#4e525e",
    supportsCustomBaseUrl: true,
  },
];

export function createEmptyVault(): ApiKeyVault {
  return {
    gemini: { apiKey: "" },
    openai: { apiKey: "" },
    xai: { apiKey: "" },
    bfl: { apiKey: "" },
    fal: { apiKey: "" },
    stability: { apiKey: "" },
    elevenlabs: { apiKey: "" },
    custom: { apiKey: "", baseUrl: "", customModel: "" },
  };
}

export function loadApiVault(): ApiKeyVault {
  const empty = createEmptyVault();
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(API_VAULT_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<ApiKeyVault>;
    const merged = { ...empty };
    for (const provider of PROVIDERS) {
      if (parsed[provider.id]) {
        merged[provider.id] = {
          ...empty[provider.id],
          ...parsed[provider.id],
        };
      }
    }
    return merged;
  } catch {
    return empty;
  }
}

export function saveApiVault(vault: ApiKeyVault): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(API_VAULT_STORAGE_KEY, JSON.stringify(vault));
  } catch {
    // Ignore storage quota errors
  }
}

export function countConfiguredKeys(vault: ApiKeyVault): number {
  return PROVIDERS.filter((p) => vault[p.id]?.apiKey?.trim().length > 0).length;
}

export function hasProviderKey(vault: ApiKeyVault, provider: AiProviderId): boolean {
  const entry = vault[provider];
  if (!entry || !entry.apiKey.trim()) return false;
  if (provider === "custom" && !entry.baseUrl?.trim()) return false;
  return true;
}

export function getProviderMeta(provider: AiProviderId): ProviderMeta {
  return PROVIDERS.find((p) => p.id === provider) || PROVIDERS[0];
}
