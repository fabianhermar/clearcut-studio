import type { StudioTool } from "./types";

export const UPCOMING_TOOLS: StudioTool[] = [
  {
    slug: "mockup-generator",
    aliases: ["mockup", "framed"],
    category: "design-social",
    comingSoon: true,
    executionBadge: {
      es: "En pruebas · Próximamente",
      en: "In testing · Coming soon",
    },
    formats: ["PNG", "JPG", "WebP"],
    es: {
      name: "Framed — Generador de Mockups",
      shortName: "Framed",
      tagline: "Marcos macOS, navegador, iPhone, iPad y 3D",
      description:
        "Generador de mockups y marcos de dispositivos para transformar capturas de pantalla en presentaciones profesionales.",
      benefit: "En fase de pruebas para su próxima incorporación al estudio.",
      cta: "Próximamente",
    },
    en: {
      name: "Framed — Mockup & Device Framer",
      shortName: "Framed",
      tagline: "macOS, browser, iPhone, iPad & 3D frames",
      description:
        "Mockup and device framer to turn raw screenshots into polished product presentations.",
      benefit: "Currently in testing for upcoming studio release.",
      cta: "Coming soon",
    },
  },
  {
    slug: "batch-watermarker",
    aliases: ["watermark"],
    category: "privacy-compression",
    comingSoon: true,
    executionBadge: {
      es: "En pruebas · Próximamente",
      en: "In testing · Coming soon",
    },
    formats: ["JPEG", "PNG", "WebP", "ZIP"],
    es: {
      name: "Marca de Agua por Lotes",
      shortName: "Batch Watermarker",
      tagline: "Texto o logotipo PNG masivamente",
      description:
        "Aplica firmas tipográficas o logotipos PNG a múltiples fotografías simultáneamente con exportación en paquete ZIP.",
      benefit: "En fase de pruebas para su próxima incorporación al estudio.",
      cta: "Próximamente",
    },
    en: {
      name: "Batch Watermarker",
      shortName: "Batch Watermarker",
      tagline: "Apply watermarks in bulk",
      description:
        "Apply custom text or PNG logos across multiple photographs simultaneously with single-click ZIP export.",
      benefit: "Currently in testing for upcoming studio release.",
      cta: "Coming soon",
    },
  },
  {
    slug: "magic-eraser",
    aliases: ["eraser"],
    category: "core",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["PNG", "JPG", "WebP"],
    es: {
      name: "Borrador Mágico",
      shortName: "Borrador Mágico",
      tagline: "Eliminación inteligente de objetos",
      description:
        "Borra objetos, personas o elementos no deseados de tus fotografías reconstruyendo el fondo con naturalidad.",
      benefit: "Retoque limpio sin necesidad de software complejo.",
      cta: "Próximamente",
    },
    en: {
      name: "Magic Eraser",
      shortName: "Magic Eraser",
      tagline: "Smart object removal",
      description:
        "Erase unwanted objects, people, or distractions from your photographs with natural background reconstruction.",
      benefit: "Clean retouching without complex desktop software.",
      cta: "Coming soon",
    },
  },
  {
    slug: "crop-upscale",
    aliases: ["crop", "upscale"],
    category: "core",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["PNG", "JPG", "WebP", "AVIF"],
    es: {
      name: "Recortar y Escalar",
      shortName: "Recortar & Escalar",
      tagline: "Recorte preciso y mejora de resolución",
      description:
        "Recorta tus imágenes con proporciones exactas y escala su resolución mejorando la definición de bordes y detalles.",
      benefit: "Preparación rápida de imágenes de alta densidad.",
      cta: "Próximamente",
    },
    en: {
      name: "Crop & Upscale",
      shortName: "Crop & Upscale",
      tagline: "Precision crop & resolution enhancer",
      description:
        "Crop images to exact ratios and upscale their resolution while enhancing edge clarity and fine details.",
      benefit: "Fast preparation for high-density displays.",
      cta: "Coming soon",
    },
  },
  {
    slug: "raw-converter",
    aliases: ["raw"],
    category: "privacy-compression",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["CR2", "NEF", "ARW", "DNG"],
    es: {
      name: "RAW Converter",
      shortName: "RAW Converter",
      tagline: "Visor y conversor de fotos RAW",
      description:
        "Inspecciona y convierte archivos RAW de cámaras digitales directamente a formatos estándar listos para edición o web.",
      benefit: "Revelado rápido en el navegador.",
      cta: "Próximamente",
    },
    en: {
      name: "RAW Converter",
      shortName: "RAW Converter",
      tagline: "RAW photo viewer & converter",
      description:
        "Inspect and convert digital camera RAW files directly into standard formats ready for web or editing.",
      benefit: "Fast in-browser RAW development.",
      cta: "Coming soon",
    },
  },
  {
    slug: "heic-converter",
    aliases: ["heic"],
    category: "privacy-compression",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["HEIC", "JPG", "PNG", "WebP"],
    es: {
      name: "Conversor HEIC por Lotes",
      shortName: "Conversor HEIC",
      tagline: "Convierte HEIC masivamente",
      description:
        "Transforma fotografías en formato HEIC/HEIF de dispositivos móviles a JPG, PNG o WebP por lotes.",
      benefit: "Compatibilidad universal instantánea.",
      cta: "Próximamente",
    },
    en: {
      name: "Bulk HEIC Converter",
      shortName: "Bulk HEIC Converter",
      tagline: "Batch convert HEIC files",
      description:
        "Convert mobile HEIC/HEIF photographs into universally compatible JPG, PNG, or WebP files in bulk.",
      benefit: "Instant universal compatibility.",
      cta: "Coming soon",
    },
  },
  {
    slug: "responsive-images",
    aliases: ["srcset", "responsive"],
    category: "design-social",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["HTML srcset", "WebP", "AVIF", "ZIP"],
    es: {
      name: "Responsive Images",
      shortName: "Responsive Images",
      tagline: "Generador masivo de srcset",
      description:
        "Genera automáticamente múltiples puntos de ruptura (breakpoints) y el código HTML `srcset` óptimo para rendimiento web.",
      benefit: "Automatiza imágenes responsivas para frontend.",
      cta: "Próximamente",
    },
    en: {
      name: "Responsive Images",
      shortName: "Responsive Images",
      tagline: "Batch srcset generator",
      description:
        "Automatically generate multiple responsive breakpoints and ready-to-use HTML `srcset` markup for web performance.",
      benefit: "Automates responsive images for frontend teams.",
      cta: "Coming soon",
    },
  },
  {
    slug: "svg-optimizer",
    aliases: ["svg"],
    category: "privacy-compression",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["SVG", "Código limpio"],
    es: {
      name: "Optimizador SVG",
      shortName: "Optimizar SVG",
      tagline: "Optimiza gráficos vectoriales",
      description:
        "Limpia nodos redundantes, metadatos de editores y atributos innecesarios de tus archivos vectoriales SVG.",
      benefit: "Vectores más ligeros y listos para incrustar en código.",
      cta: "Próximamente",
    },
    en: {
      name: "SVG Optimizer",
      shortName: "SVG Optimizer",
      tagline: "Optimize vector graphics",
      description:
        "Clean redundant nodes, editor metadata, and unnecessary attributes from your SVG vector files.",
      benefit: "Lighter vectors ready for inline code embedding.",
      cta: "Coming soon",
    },
  },
  {
    slug: "color-palette",
    aliases: ["palette"],
    category: "design-social",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["HEX", "OKLCH", "JSON", "CSS"],
    es: {
      name: "Generador de Paletas",
      shortName: "Generador de Paletas",
      tagline: "Extrae paletas de colores",
      description:
        "Construye, armoniza y exporta sistemas de paletas cromáticas completas para interfaces y sistemas de diseño.",
      benefit: "Exportación directa a variables CSS y tokens.",
      cta: "Próximamente",
    },
    en: {
      name: "Color Palette Generator",
      shortName: "Color Palette Generator",
      tagline: "Extract color palettes",
      description:
        "Build, harmonize, and export complete color palette systems for user interfaces and design systems.",
      benefit: "Direct export to CSS variables and design tokens.",
      cta: "Coming soon",
    },
  },
];
