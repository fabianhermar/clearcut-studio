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
      slug="gradient-extractor"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Extracción de colores dominantes HEX/RGB y generador CSS",
        "Dominant HEX/RGB color extraction & CSS gradient builder"
      )}
      badgeText={t(isEn, "Paleta y Generador CSS", "Palette & CSS Generator")}
      title={t(
        isEn,
        "Extrae colores dominantes y degradados CSS",
        "Extract dominant colors and CSS gradients"
      )}
      description={t(
        isEn,
        "Carga cualquier imagen para obtener su paleta cromática principal, copiar códigos HEX o RGB y generar degradados CSS lineales o radiales.",
        "Load any image to sample its primary color palette, copy individual HEX or RGB values, and generate linear or radial CSS gradients."
      )}
      formats={["JPG", "PNG", "WebP", "AVIF"]}
      maxSizeLabel={t(isEn, "hasta 20 MB", "up to 20 MB")}
      onFileSelect={(file) => readFileAsDataUrl(file).then(onUpload).catch(console.error)}
      samples={["/demos/coffee.jpg", "/demos/shoes.jpg", "/demos/car.jpg", "/demos/cat.jpg"]}
      onSampleSelect={onUpload}
    />
  );
}
