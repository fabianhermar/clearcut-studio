"use client";

import { ToolUploadShell } from "@/components/studio/tool-upload-shell";
import { resolveIsEnglish, t } from "@/lib/i18n";

interface UploadSectionProps {
  onUpload: (files: File[]) => void;
  onSampleSelect?: (src: string) => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

export function UploadSection({
  onUpload,
  onSampleSelect,
  onClose,
  dict,
  lang = "es",
}: UploadSectionProps) {
  const isEn = resolveIsEnglish(lang, dict);

  return (
    <ToolUploadShell
      slug="batch-watermarker"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Aplica marcas de agua de texto o logo PNG a múltiples fotos y exporta en ZIP",
        "Apply text or PNG logo watermarks to multiple photos and export as ZIP"
      )}
      badgeText={t(isEn, "Motor de marca de agua por lotes", "Batch Watermark Engine")}
      title={t(
        isEn,
        "Protege tus fotografías con marca de agua por lotes",
        "Protect your images with batch watermarks"
      )}
      description={t(
        isEn,
        "Selecciona una o varias imágenes a la vez, configura tu texto o logotipo PNG en una cuadrícula de 9 puntos y descarga todo el lote en un archivo ZIP.",
        "Select one or multiple images at once, configure your custom text or PNG logo across a 9-point anchor grid, and download the entire batch as a ZIP archive."
      )}
      formats={["JPG", "PNG", "WebP"]}
      maxSizeLabel={t(isEn, "Soporta múltiples archivos simultáneos", "Multiple files supported")}
      multiple
      onFileSelect={(file) => onUpload([file])}
      onFilesSelect={onUpload}
      samples={["/demos/shoes.jpg", "/demos/coffee.jpg", "/demos/car.jpg"]}
      onSampleSelect={onSampleSelect}
    />
  );
}
