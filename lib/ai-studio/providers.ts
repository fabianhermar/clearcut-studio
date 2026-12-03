import type { AiMediaKind, AiModelSpec, AiProviderId } from "./types";
import { IMAGE_MODELS } from "./catalog/image-models";
import { VIDEO_MODELS } from "./catalog/video-models";
import { AUDIO_MODELS } from "./catalog/audio-models";

export * from "./catalog/presets";
export * from "./catalog/provider-meta";
export {
  IMAGE_MODELS,
  DEFAULT_IMAGE_SPEC,
  getImageModelSpec,
} from "./catalog/image-models";
export {
  VIDEO_MODELS,
  DEFAULT_VIDEO_SPEC,
  getVideoModelSpec,
} from "./catalog/video-models";
export { AUDIO_MODELS } from "./catalog/audio-models";

export const AI_MODELS: AiModelSpec[] = [
  ...IMAGE_MODELS,
  ...VIDEO_MODELS,
  ...AUDIO_MODELS,
];

export interface ModelFamilyGroup {
  family: string;
  provider: AiProviderId;
  models: AiModelSpec[];
}

export function groupModelsByFamily(models: AiModelSpec[]): ModelFamilyGroup[] {
  const map = new Map<string, ModelFamilyGroup>();
  for (const model of models) {
    const existing = map.get(model.family);
    if (existing) {
      existing.models.push(model);
    } else {
      map.set(model.family, {
        family: model.family,
        provider: model.provider,
        models: [model],
      });
    }
  }
  return Array.from(map.values());
}

export function getModelsByKind(kind: AiMediaKind): AiModelSpec[] {
  return AI_MODELS.filter((m) => m.kinds.includes(kind));
}

export function getEditCapableModels(): AiModelSpec[] {
  return AI_MODELS.filter((m) => m.supportsEdit);
}

export function getModelById(id: string): AiModelSpec | undefined {
  return AI_MODELS.find((m) => m.id === id);
}
