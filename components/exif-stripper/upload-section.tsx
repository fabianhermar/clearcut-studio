"use client";

import { ToolUploadShell } from "@/components/studio/tool-upload-shell";
import { resolveIsEnglish, t } from "@/lib/i18n";

interface UploadSectionProps {
  onUpload: (file: File) => void;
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
      slug="exif-stripper"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Inspecciona y elimina metadatos GPS, cámara y fecha de captura",
        "Inspect and strip GPS, camera, and timestamp metadata"
      )}
      badgeText={t(isEn, "Limpiador de privacidad EXIF y GPS", "EXIF & GPS Privacy Sanitizer")}
      title={t(
        isEn,
        "Elimina los metadatos ocultos de tus fotografías",
        "Remove hidden metadata from your photos"
      )}
      description={t(
        isEn,
        "Las fotos suelen incluir coordenadas GPS exactas, modelo de dispositivo y fecha de captura. Inspecciona qué revela tu archivo y descarga una copia limpia localmente.",
        "Photos often embed exact GPS coordinates, device serials, and capture dates. Inspect what your file reveals and export a clean copy locally."
      )}
      formats={["JPEG", "PNG", "WebP", "TIFF"]}
      maxSizeLabel={t(isEn, "hasta 25 MB", "up to 25 MB")}
      onFileSelect={onUpload}
      samples={["/demos/car.jpg", "/demos/coffee.jpg", "/demos/shoes.jpg"]}
      onSampleSelect={onSampleSelect}
    />
  );
}
