"use client";

import { ToolUploadShell } from "@/components/studio/tool-upload-shell";
import { readFileAsDataUrl } from "@/lib/download-utils";
import { resolveIsEnglish, t } from "@/lib/i18n";

interface UploadSectionProps {
  onUpload: (src: string) => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

export function UploadSection({ onUpload, onClose, dict, lang = "es" }: UploadSectionProps) {
  const isEn = resolveIsEnglish(lang, dict);

  return (
    <ToolUploadShell
      slug="aspect-ratio-fitter"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Adapta imágenes a proporciones 1:1, 4:5, 9:16 o 16:9 sin recortar",
        "Fit images to 1:1, 4:5, 9:16, or 16:9 without cropping"
      )}
      badgeText={t(isEn, "Ajuste de proporción sin recorte", "Non-Destructive Aspect Fitter")}
      title={t(
        isEn,
        "Adapta tus imágenes a cualquier formato y proporción",
        "Fit your image to any aspect ratio"
      )}
      description={t(
        isEn,
        "Adapta fotografías para Instagram, Stories, Reels, YouTube o catálogos usando relleno desenfocado, color sólido o transparencia.",
        "Reframe photos for Instagram, Stories, Reels, YouTube, or e-commerce catalogs using ambient blur, solid color, or transparent backdrops."
      )}
      formats={["JPG", "PNG", "WebP", "AVIF"]}
      maxSizeLabel={t(isEn, "hasta 25 MB", "up to 25 MB")}
      onFileSelect={(file) => readFileAsDataUrl(file).then(onUpload).catch(console.error)}
      samples={["/demos/shoes.jpg", "/demos/coffee.jpg", "/demos/car.jpg"]}
      onSampleSelect={onUpload}
    />
  );
}
