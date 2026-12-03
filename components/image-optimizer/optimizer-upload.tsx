"use client";

import { ToolUploadShell } from "@/components/studio/tool-upload-shell";
import { resolveIsEnglish, t } from "@/lib/i18n";

interface OptimizerUploadProps {
  onFileSelect: (file: File) => void;
  onSampleSelect?: (src: string) => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

export function OptimizerUpload({
  onFileSelect,
  onSampleSelect,
  onClose,
  dict,
  lang = "es",
}: OptimizerUploadProps) {
  const isEn = resolveIsEnglish(lang, dict);

  return (
    <ToolUploadShell
      slug="image-optimizer"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Compresión WASM y conversión de formatos (libavif, libwebp, MozJPEG)",
        "WASM compression & format conversion (libavif, libwebp, MozJPEG)"
      )}
      badgeText={t(isEn, "Códecs WASM en Web Worker", "WASM Web Worker Codecs")}
      title={t(
        isEn,
        "Optimiza y convierte tus imágenes para la web",
        "Optimize and convert images for the web"
      )}
      description={t(
        isEn,
        "Comprime imágenes a AVIF, WebP, MozJPEG o PNG sin pérdida con comparador visual en tiempo real y control exacto de peso.",
        "Compress images into AVIF, WebP, MozJPEG, or lossless PNG with real-time visual comparison and byte-level savings inspection."
      )}
      formats={["JPG", "PNG", "WebP", "AVIF", "GIF", "BMP"]}
      maxSizeLabel={t(isEn, "Procesado localmente en RAM", "Processed locally in RAM")}
      onFileSelect={onFileSelect}
      samples={["/demos/cat.jpg", "/demos/shoes.jpg", "/demos/coffee.jpg", "/demos/car.jpg"]}
      onSampleSelect={onSampleSelect}
    />
  );
}
