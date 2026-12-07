import React from "react";
import {
  Scissors,
  Zap,
  ShieldCheck,
  Maximize2,
  Palette,
  AppWindow,
  Stamp,
  Monitor,
  Sparkles,
  Eraser,
  Crop,
  FileCode,
  Files,
  Aperture,
  ImagePlus,
  SwatchBook,
  UserSquare2,
  EyeOff,
  FileText,
  Smile,
  LayoutGrid,
  Pencil,
  RefreshCw,
  Smartphone,
  ScanLine,
  ScanText,
  Gauge,
  Mic,
  Video,
  Presentation,
  Printer,
  ShoppingBag,
  Columns3,
  QrCode,
  PlaySquare,
  Tag,
  Contact,
  Sliders,
  Focus,
  Frame,
  Film,
  Clapperboard,
  FolderKanban,
  AudioLines,
  PenTool,
  Eye,
  Grid2x2,
  Layers,
  Type,
  LayoutDashboard,
  Share2,
  Terminal,
  GitCompare,
  Boxes,
  Binary,
  Shapes,
} from "lucide-react";
import type { ToolSlug } from "@/lib/tools-catalog";

export function ToolIcon({
  slug,
  className = "w-5 h-5",
}: {
  slug: ToolSlug;
  className?: string;
}) {
  switch (slug) {
    case "background-remover":
      return <Scissors className={className} />;
    case "image-optimizer":
      return <Zap className={className} />;
    case "exif-stripper":
      return <ShieldCheck className={className} />;
    case "aspect-ratio-fitter":
      return <Maximize2 className={className} />;
    case "gradient-extractor":
      return <Palette className={className} />;
    case "favicon-generator":
      return <AppWindow className={className} />;
    case "batch-watermarker":
      return <Stamp className={className} />;
    case "mockup-generator":
      return <Monitor className={className} />;
    case "ai-image-streamer":
      return <Sparkles className={className} />;
    case "magic-eraser":
      return <Eraser className={className} />;
    case "crop-upscale":
      return <Crop className={className} />;
    case "svg-optimizer":
      return <FileCode className={className} />;
    case "heic-converter":
      return <Files className={className} />;
    case "raw-converter":
      return <Aperture className={className} />;
    case "responsive-images":
      return <ImagePlus className={className} />;
    case "color-palette":
      return <SwatchBook className={className} />;
    // Everyday & Privacy
    case "id-photo-studio":
      return <UserSquare2 className={className} />;
    case "privacy-redactor":
      return <EyeOff className={className} />;
    case "pdf-suite":
      return <FileText className={className} />;
    case "sticker-avatar-maker":
      return <Smile className={className} />;
    case "photo-collage":
      return <LayoutGrid className={className} />;
    case "screenshot-annotator":
      return <Pencil className={className} />;
    case "universal-media-converter":
      return <RefreshCw className={className} />;
    case "wallpaper-studio":
      return <Smartphone className={className} />;
    case "qr-barcode-reader":
      return <ScanLine className={className} />;
    // Study & Documents
    case "doc-scanner":
      return <ScanLine className={className} />;
    case "local-ocr":
      return <ScanText className={className} />;
    case "target-size-compressor":
      return <Gauge className={className} />;
    case "class-audio-studio":
      return <Mic className={className} />;
    case "screen-recorder":
      return <Video className={className} />;
    case "notes-to-slides":
      return <Presentation className={className} />;
    case "poster-booklet-maker":
      return <Printer className={className} />;
    // Commerce & Social
    case "ecommerce-product-studio":
      return <ShoppingBag className={className} />;
    case "carousel-splitter":
      return <Columns3 className={className} />;
    case "brand-qr-generator":
      return <QrCode className={className} />;
    case "thumbnail-cover-studio":
      return <PlaySquare className={className} />;
    case "promo-badge-studio":
      return <Tag className={className} />;
    case "vcard-contact-studio":
      return <Contact className={className} />;
    // Darkroom & Media
    case "lut-color-lab":
      return <Sliders className={className} />;
    case "photo-culling-loupe":
      return <Focus className={className} />;
    case "exif-polaroid-frames":
      return <Frame className={className} />;
    case "short-video-studio":
      return <Film className={className} />;
    case "video-frame-grabber":
      return <Clapperboard className={className} />;
    case "exif-batch-renamer":
      return <FolderKanban className={className} />;
    case "audio-quick-editor":
      return <AudioLines className={className} />;
    // Design Atelier
    case "image-vectorizer":
      return <PenTool className={className} />;
    case "accessibility-simulator":
      return <Eye className={className} />;
    case "pattern-dither-studio":
      return <Grid2x2 className={className} />;
    case "shadow-glass-studio":
      return <Layers className={className} />;
    case "font-inspector-studio":
      return <Type className={className} />;
    case "moodboard-brand-sheet":
      return <LayoutDashboard className={className} />;
    // Engineering & Web
    case "og-social-cards":
      return <Share2 className={className} />;
    case "code-snapshot-studio":
      return <Terminal className={className} />;
    case "visual-diff-tool":
      return <GitCompare className={className} />;
    case "sprite-atlas-packer":
      return <Boxes className={className} />;
    case "base64-svg-inspector":
      return <Binary className={className} />;
    case "placeholder-avatar-gen":
      return <Shapes className={className} />;
    default:
      return <Scissors className={className} />;
  }
}
