import {
  ShoppingBag,
  GraduationCap,
  Camera,
  Layers,
  Code2,
  ShieldAlert,
} from "lucide-react";

interface TestimonialsSectionProps {
  dict?: any;
  lang?: string;
}

export function TestimonialsSection({ dict, lang }: TestimonialsSectionProps) {
  const isEn = lang === "en" || dict?.header?.features === "Features";

  const useCases = isEn
    ? [
        {
          index: "CASE 01",
          icon: ShoppingBag,
          tag: "Commerce & Social",
          title: "Product catalogs & social campaigns",
          description:
            "Isolate product shots onto pure white or transparent backdrops, adapt ratios without cropping, and export lightweight WebP assets for fast storefronts.",
          metrics: ["AI Cutout + Brush", "Ratio 1:1 / 4:5 / 9:16", "Transparent PNG & WebP"],
        },
        {
          index: "CASE 02",
          icon: GraduationCap,
          tag: "Study & Documents",
          title: "Coursework, scans & private paperwork",
          description:
            "Prepare clean documents, compress heavy submissions to strict portal limits, and handle sensitive academic or personal files 100% locally.",
          metrics: ["Zero-Upload RAM", "PDF & OCR Roadmap", "Offline PWA Ready"],
        },
        {
          index: "CASE 03",
          icon: Camera,
          tag: "Darkroom & Media",
          title: "Photography & high-res asset delivery",
          description:
            "Inspect camera metadata, preserve visual fidelity with perceptual MozJPEG/AVIF codecs, and prepare calibrated gallery frames without heavy desktop suites.",
          metrics: ["EXIF Inspector", "libavif & MozJPEG", "Batch Workflows"],
        },
        {
          index: "CASE 04",
          icon: Layers,
          tag: "Design Atelier",
          title: "Brand palettes, mockups & UI systems",
          description:
            "Extract dominant HEX/RGB palettes with WCAG contrast checks, generate CSS/Tailwind gradients, and frame screenshots for client presentations.",
          metrics: ["HEX/RGB + CSS v4", "Mesh & Blur Backdrops", "One-Click Export"],
        },
        {
          index: "CASE 05",
          icon: Code2,
          tag: "Engineering & Web",
          title: "Production assets & Core Web Vitals",
          description:
            "Compress hero assets up to 90% in-browser via WebAssembly workers and bundle complete multi-platform PWA favicons with manifest markup.",
          metrics: ["libavif & libwebp Worker", "12-File PWA Bundle", "Real-Time Byte Delta"],
        },
        {
          index: "CASE 06",
          icon: ShieldAlert,
          tag: "Everyday & Privacy",
          title: "Safe sharing & metadata sanitization",
          description:
            "Strip hidden GPS coordinates, device serials, and timestamps locally before publishing photos or sending everyday documents online.",
          metrics: ["GPS & EXIF Sanitizer", "Clean Canvas Re-Encode", "0 Bytes Uploaded"],
        },
      ]
    : [
        {
          index: "CASO 01",
          icon: ShoppingBag,
          tag: "Comercio y Redes",
          title: "Catálogos de producto y contenido social",
          description:
            "Aísla productos sobre fondo transparente o blanco puro, adapta proporciones sin recortar y exporta en WebP ligero para tiendas rápidas.",
          metrics: ["Recorte IA + Pincel", "Formato 1:1 / 4:5 / 9:16", "PNG y WebP sin marcas"],
        },
        {
          index: "CASO 02",
          icon: GraduationCap,
          tag: "Academia y Documentos",
          title: "Entregas escolares, apuntes y trámites",
          description:
            "Prepara documentos limpios, ajusta el peso de archivos a límites estrictos de portales y procesa material sensible 100% en tu equipo.",
          metrics: ["0 Bytes Subidos", "Expansión PDF & OCR", "PWA Lista Offline"],
        },
        {
          index: "CASO 03",
          icon: Camera,
          tag: "Cuarto Oscuro y Medios",
          title: "Fotografía y entregas en alta resolución",
          description:
            "Inspecciona metadatos de cámara, conserva nitidez con códecs perceptuales AVIF/MozJPEG y prepara entregas limpias sin abrir software pesado.",
          metrics: ["Inspector EXIF", "libavif y MozJPEG", "Flujos por Lotes"],
        },
        {
          index: "CASO 04",
          icon: Layers,
          tag: "Taller de Diseño",
          title: "Paletas de marca, mockups y sistemas UI",
          description:
            "Extrae paletas HEX/RGB con contraste WCAG, sintetiza degradados CSS/Tailwind y presenta capturas en marcos limpios para clientes.",
          metrics: ["HEX/RGB + CSS v4", "Fondos Mesh y Blur", "Copia Instantánea"],
        },
        {
          index: "CASO 05",
          icon: Code2,
          tag: "Ingeniería y Web",
          title: "Activos de producción y Core Web Vitals",
          description:
            "Comprime activos hasta un 90% con codificadores WebAssembly locales y genera paquetes completos de favicons PWA con manifiesto HTML.",
          metrics: ["libavif & libwebp Worker", "Paquete PWA 12 Archivos", "Ahorro en Tiempo Real"],
        },
        {
          index: "CASO 06",
          icon: ShieldAlert,
          tag: "Uso Diario y Privacidad",
          title: "Limpieza de datos antes de compartir",
          description:
            "Elimina coordenadas GPS ocultas, serie de cámara y fechas localmente antes de publicar fotografías o compartir archivos cotidianos.",
          metrics: ["Limpieza GPS y EXIF", "Re-codificación Canvas", "0 Bytes Enviados"],
        },
      ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background border-b border-border studio-grid">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary font-semibold mb-3">
              {isEn ? "05 // PRODUCTION WORKFLOWS" : "05 // FLUJOS DE PRODUCCIÓN"}
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground font-heading tracking-tight leading-[1.06]">
              {isEn
                ? "Built for students, creators, teams, and everyday workflows"
                : "Diseñado para estudiantes, creadores, equipos y uso diario"}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              {isEn
                ? "Combine ClearCut Studio disciplines to take images, documents, and digital assets from raw capture to final delivery without leaving your browser."
                : "Combina las disciplinas de ClearCut Studio para llevar imágenes, documentos y activos digitales desde su origen hasta la entrega final sin salir del navegador."}
            </p>
          </div>
        </div>

        {/* Swiss Architectural Index Grid (6-discipline hairline cell partitions) */}
        <div className="rounded-3xl border border-border bg-card overflow-hidden grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 border-collapse">
          {useCases.map((item, idx) => {
            const Icon = item.icon;
            const isBottomRowLg = idx >= 3;
            const isRightEdgeLg = (idx + 1) % 3 === 0;
            const isRightEdgeMd = (idx + 1) % 2 === 0;
            const isBottomRowMd = idx >= 4;

            return (
              <div
                key={item.index}
                className={`p-7 sm:p-8 flex flex-col justify-between gap-6 hover:bg-muted/30 transition-colors border-border ${
                  !isBottomRowMd ? "md:border-b" : "md:border-b-0"
                } ${!isBottomRowLg ? "lg:border-b" : "lg:border-b-0"} ${
                  !isRightEdgeMd ? "md:border-r" : "md:border-r-0"
                } ${!isRightEdgeLg ? "lg:border-r" : "lg:border-r-0"}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-primary shrink-0">
                        {item.index}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-border shrink-0" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground truncate">
                        {item.tag}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-foreground font-heading tracking-tight mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-accent">
                    {item.description}
                  </p>
                </div>

                {/* Technical output chips */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/80">
                  {item.metrics.map((metric, mIdx) => (
                    <span
                      key={mIdx}
                      className="inline-flex items-center px-2.5 py-1 rounded-md bg-background border border-border font-mono text-[10px] text-foreground"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
