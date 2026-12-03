"use client";

import { Layers, Sparkles, Palette, Download } from "lucide-react";
import { ToolUploadShell } from "@/components/studio/tool-upload-shell";
import { resolveIsEnglish, t } from "@/lib/i18n";

interface UploadSectionProps {
  onFileSelect: (file: File) => void;
  onSampleSelect: (src: string) => void;
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

/** Capability cards shown under the dropzone. Data-driven to avoid duplicated ES/EN JSX. */
const CAPABILITIES = [
  {
    icon: Layers,
    es: ["Marcos de dispositivos", "iPhone, iPad, Android, ventana macOS y navegador web."],
    en: ["Device Frames", "iPhone, iPad, Android, macOS, and Browser window chrome."],
  },
  {
    icon: Sparkles,
    es: ["Perspectiva 3D y sombras", "Ajusta inclinación X/Y, sombras ambientales y márgenes."],
    en: ["3D Perspective & Shadows", "Adjust X/Y tilt, ambient spread shadows, and padding."],
  },
  {
    icon: Palette,
    es: ["Fondos curados", "Más de 30 degradados mesh, colores sólidos y fondos de estudio."],
    en: ["Curated Backdrops", "30+ mesh gradients, solid colors, and studio backgrounds."],
  },
  {
    icon: Download,
    es: ["Exportación hasta 3×", "Descarga en PNG, JPG de alta densidad o copia al portapapeles."],
    en: ["Up to 3× Export", "High-DPI PNG, JPG, or direct clipboard copy."],
  },
] as const;

export function UploadSection({
  onFileSelect,
  onSampleSelect,
  onClose,
  dict,
  lang = "es",
}: UploadSectionProps) {
  const isEn = resolveIsEnglish(lang, dict);

  return (
    <ToolUploadShell
      slug="mockup-generator"
      lang={lang}
      onClose={onClose}
      subtitle={t(
        isEn,
        "Marcos de dispositivos, rotación 3D, fondos de estudio y exportación 3×",
        "Device frames, 3D tilt, studio backdrops & 3× export"
      )}
      badgeText={t(isEn, "Estudio de Mockups Framed", "Framed Mockup Studio")}
      title={t(
        isEn,
        "Enmarca capturas en mockups de dispositivos profesionales",
        "Frame screenshots in polished device mockups"
      )}
      description={t(
        isEn,
        "Sube cualquier captura de interfaz o imagen, elige un marco de dispositivo (iPhone, macOS, Navegador, Android), personaliza fondos y exporta hasta en 3×.",
        "Drop any UI screenshot or photograph, choose a device frame (iPhone, macOS, Browser, Android), customize 3D tilt and backdrops, and export at up to 3× resolution."
      )}
      formats={["PNG", "JPG", "WebP", "AVIF"]}
      maxSizeLabel={t(isEn, "Exportación Retina 1x / 2x / 3x", "1x / 2x / 3x Retina export")}
      onFileSelect={onFileSelect}
      samples={["/demos/car.jpg", "/demos/coffee.jpg", "/demos/shoes.jpg"]}
      onSampleSelect={onSampleSelect}
      footer={
        <div className="w-full max-w-4xl px-4 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CAPABILITIES.map(({ icon: Icon, es, en }) => {
            const [title, desc] = isEn ? en : es;
            return (
              <div key={title} className="p-4 rounded-xl bg-card border border-border flex flex-col gap-1.5">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-1">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-xs font-bold font-heading text-foreground">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </div>
      }
    />
  );
}
