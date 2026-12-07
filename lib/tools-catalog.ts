import type { StudioTool, ToolSlug } from "./catalog/types";
import { STUDIO_TOOLS } from "./catalog/active-tools";
import { UPCOMING_TOOLS } from "./catalog/upcoming-tools";

export type {
  ToolSlug,
  ToolCategory,
  ToolAudience,
  AudienceGroupMeta,
  StudioTool,
} from "./catalog/types";
export { AUDIENCE_GROUPS } from "./catalog/types";
export { STUDIO_TOOLS } from "./catalog/active-tools";
export { UPCOMING_TOOLS } from "./catalog/upcoming-tools";

export const ALL_STUDIO_TOOLS: StudioTool[] = [...STUDIO_TOOLS, ...UPCOMING_TOOLS];

const IMPLEMENTED_SLUGS: ToolSlug[] = [
  "ai-image-streamer",
  "background-remover",
  "image-optimizer",
  "exif-stripper",
  "favicon-generator",
  "gradient-extractor",
  "aspect-ratio-fitter",
  "batch-watermarker",
  "mockup-generator",
];

export function resolveToolSlug(param: string | null): ToolSlug | null {
  if (!param) return null;
  const normalized = param.trim().toLowerCase();
  for (const tool of ALL_STUDIO_TOOLS) {
    if (
      IMPLEMENTED_SLUGS.includes(tool.slug) &&
      (tool.slug === normalized || tool.aliases.includes(normalized))
    ) {
      return tool.slug;
    }
  }
  return null;
}

export function getToolBySlug(slug: ToolSlug): StudioTool {
  return ALL_STUDIO_TOOLS.find((t) => t.slug === slug) || STUDIO_TOOLS[0];
}
