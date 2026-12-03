"use client";

import { ToolUploadShell } from "@/components/studio/tool-upload-shell";
import { resolveIsEnglish, t } from "@/lib/i18n";

interface UploadSectionProps {
  onFileSelect: (file: File) => void;
  onSampleSelect: (src: string) => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
  errorMessage?: string | null;
}

export function UploadSection({
  onFileSelect,
  onSampleSelect,
  onClose,
  dict,
  lang = "es",
  errorMessage,
}: UploadSectionProps) {
  const isEn = resolveIsEnglish(lang, dict);

  return (
    <ToolUploadShell
      slug="background-remover"
      lang={lang}
      onClose={onClose}
      errorMessage={errorMessage}
      subtitle={t(
        isEn,
        "Segmentación automática de sujetos y retoque con pincel",
        "Automatic subject segmentation & brush refinement"
      )}
      badgeText={t(isEn, "Motor IA en navegador", "In-Browser AI Engine")}
      title={t(
        isEn,
        "Elimina el fondo de tus imágenes con precisión",
        "Remove image backgrounds with precision"
      )}
      description={t(
        isEn,
        "Sube tu imagen para aislar el sujeto automáticamente con nuestro modelo local ONNX/WebAssembly y retoca detalles con el pincel.",
        "Drop your image to isolate subjects automatically using our local ONNX/WebAssembly model, then refine edges with the recovery brush."
      )}
      formats={["JPG", "PNG", "WebP", "AVIF"]}
      maxSizeLabel={t(isEn, "hasta 25 MB", "up to 25 MB")}
      privacyNote={t(
        isEn,
        "La primera ejecución guarda el modelo IA (~40 MB) en caché local; tu imagen nunca sale de tu dispositivo.",
        "First run caches the AI model (~40 MB) in your browser; your image never leaves your device."
      )}
      onFileSelect={onFileSelect}
      samples={["/demos/shoes.jpg", "/demos/coffee.jpg", "/demos/car.jpg", "/demos/cat.jpg"]}
      onSampleSelect={onSampleSelect}
    />
  );
}
