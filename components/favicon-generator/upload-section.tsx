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
      slug="favicon-generator"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Iconos web multiplataforma, ICO, Apple Touch, Android y manifest",
        "Multi-platform web icons, ICO, Apple Touch, Android & manifest"
      )}
      badgeText={t(isEn, "Suite completa de Favicons", "Multi-Size Favicon Suite")}
      title={t(
        isEn,
        "Genera favicons e iconos de aplicación para cada plataforma",
        "Generate favicons and app icons for every platform"
      )}
      description={t(
        isEn,
        "Sube tu logotipo o símbolo para previsualizar cómo luce en pestañas del navegador, Google, iOS y Android, y descarga el paquete ZIP con el código HTML.",
        "Upload your logo or symbol to preview how it appears on browser tabs, Google search results, iOS, and Android, and export a complete ZIP bundle with HTML tags."
      )}
      formats={["PNG", "SVG", "WebP", "JPG"]}
      maxSizeLabel={t(isEn, "Recomendado 512×512 px cuadrado", "Square 512×512px recommended")}
      onFileSelect={(file) => readFileAsDataUrl(file).then(onUpload).catch(console.error)}
      samples={["/logos/ClearCut-logo.avif", "/demos/coffee.jpg"]}
      onSampleSelect={onUpload}
    />
  );
}
