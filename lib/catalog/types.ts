export type ToolSlug =
  | "background-remover"
  | "image-optimizer"
  | "exif-stripper"
  | "favicon-generator"
  | "gradient-extractor"
  | "aspect-ratio-fitter"
  | "batch-watermarker"
  | "mockup-generator"
  | "ai-image-streamer"
  | "magic-eraser"
  | "crop-upscale"
  | "svg-optimizer"
  | "heic-converter"
  | "raw-converter"
  | "responsive-images"
  | "color-palette";

export type ToolCategory = "core" | "privacy-compression" | "design-social";

export interface StudioTool {
  slug: ToolSlug;
  aliases: string[];
  category: ToolCategory;
  featured?: boolean;
  comingSoon?: boolean;
  isCloudAi?: boolean;
  executionBadge: {
    es: string;
    en: string;
  };
  formats: string[];
  es: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    benefit: string;
    cta: string;
  };
  en: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    benefit: string;
    cta: string;
  };
}
