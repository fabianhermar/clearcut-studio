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
  | "color-palette"
  // Everyday & Privacy
  | "id-photo-studio"
  | "privacy-redactor"
  | "pdf-suite"
  | "sticker-avatar-maker"
  | "photo-collage"
  | "screenshot-annotator"
  | "universal-media-converter"
  | "wallpaper-studio"
  | "qr-barcode-reader"
  // Study & Documents
  | "doc-scanner"
  | "local-ocr"
  | "target-size-compressor"
  | "class-audio-studio"
  | "screen-recorder"
  | "notes-to-slides"
  | "poster-booklet-maker"
  // Commerce & Social
  | "ecommerce-product-studio"
  | "carousel-splitter"
  | "brand-qr-generator"
  | "thumbnail-cover-studio"
  | "promo-badge-studio"
  | "vcard-contact-studio"
  // Darkroom & Media
  | "lut-color-lab"
  | "photo-culling-loupe"
  | "exif-polaroid-frames"
  | "short-video-studio"
  | "video-frame-grabber"
  | "exif-batch-renamer"
  | "audio-quick-editor"
  // Design Atelier
  | "image-vectorizer"
  | "accessibility-simulator"
  | "pattern-dither-studio"
  | "shadow-glass-studio"
  | "font-inspector-studio"
  | "moodboard-brand-sheet"
  // Engineering & Web
  | "og-social-cards"
  | "code-snapshot-studio"
  | "visual-diff-tool"
  | "sprite-atlas-packer"
  | "base64-svg-inspector"
  | "placeholder-avatar-gen";

export type ToolCategory = "core" | "privacy-compression" | "design-social";

export type ToolAudience =
  | "everyday"
  | "students"
  | "commerce"
  | "photographers"
  | "designers"
  | "developers";

export interface AudienceGroupMeta {
  id: ToolAudience;
  code: string;
  es: {
    title: string;
    subtitle: string;
  };
  en: {
    title: string;
    subtitle: string;
  };
}

export const AUDIENCE_GROUPS: AudienceGroupMeta[] = [
  {
    id: "everyday",
    code: "01",
    es: {
      title: "Uso Diario & Privacidad",
      subtitle: "Trámites, capturas y archivos cotidianos",
    },
    en: {
      title: "Everyday & Privacy",
      subtitle: "IDs, redaction, captures & daily files",
    },
  },
  {
    id: "students",
    code: "02",
    es: {
      title: "Academia & Documentos",
      subtitle: "Apuntes, escáner, OCR y entregas",
    },
    en: {
      title: "Study & Documents",
      subtitle: "Notes, scanning, OCR & coursework",
    },
  },
  {
    id: "commerce",
    code: "03",
    es: {
      title: "Comercio & Redes",
      subtitle: "Catálogos, carruseles y marca",
    },
    en: {
      title: "Commerce & Social",
      subtitle: "Products, carousels & brand assets",
    },
  },
  {
    id: "photographers",
    code: "04",
    es: {
      title: "Cuarto Oscuro & Medios",
      subtitle: "Foto, color, video corto y audio",
    },
    en: {
      title: "Darkroom & Media",
      subtitle: "Photo, color, short video & audio",
    },
  },
  {
    id: "designers",
    code: "05",
    es: {
      title: "Taller de Diseño",
      subtitle: "Vectores, tipografía y sistemas visuales",
    },
    en: {
      title: "Design Atelier",
      subtitle: "Vectors, type & visual systems",
    },
  },
  {
    id: "developers",
    code: "06",
    es: {
      title: "Ingeniería & Web",
      subtitle: "Código, Open Graph, SVG y assets",
    },
    en: {
      title: "Engineering & Web",
      subtitle: "Code, Open Graph, SVG & web assets",
    },
  },
];

export interface StudioTool {
  slug: ToolSlug;
  aliases: string[];
  category: ToolCategory;
  audience?: ToolAudience;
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
