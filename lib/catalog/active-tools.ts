import type { StudioTool } from "./types";

/**
 * Herramientas activas y disponibles públicamente (7 herramientas listas para producción).
 */
export const STUDIO_TOOLS: StudioTool[] = [
  {
    slug: "background-remover",
    aliases: ["remover", "bg-remover"],
    category: "core",
    featured: true,
    executionBadge: {
      es: "IA en navegador (ONNX/WASM)",
      en: "In-browser AI (ONNX/WASM)",
    },
    formats: ["PNG", "WebP", "AVIF", "JPG"],
    es: {
      name: "Eliminador de Fondos con IA",
      shortName: "Eliminar Fondo",
      tagline: "Recorte automático + editor de precisión",
      description:
        "Aísla sujetos complejos, cabello y productos automáticamente mediante redes neuronales ejecutadas en tu navegador, con pincel de retoque y ajustes integrados.",
      benefit: "Exportación transparente en PNG, WebP o AVIF sin subir archivos a servidores.",
      cta: "Abrir eliminador de fondos",
    },
    en: {
      name: "AI Background Remover",
      shortName: "Background Remover",
      tagline: "Automated cutout + precision brush editor",
      description:
        "Isolate complex subjects, hair, and products automatically using neural networks running in your browser, complete with refine brush and color adjustments.",
      benefit: "Transparent PNG, WebP, or AVIF exports without uploading files to servers.",
      cta: "Open background remover",
    },
  },
  {
    slug: "image-optimizer",
    aliases: ["optimizer"],
    category: "core",
    featured: true,
    executionBadge: {
      es: "Web Worker WASM local",
      en: "Local WASM Web Worker",
    },
    formats: ["WebP", "AVIF", "JPEG", "PNG"],
    es: {
      name: "Optimizador y Conversor WASM",
      shortName: "Optimizar Imagen",
      tagline: "libavif · libwebp · MozJPEG",
      description:
        "Comprime y convierte imágenes a formatos de próxima generación con comparación visual interactiva en tiempo real y cálculo exacto de ahorro en bytes.",
      benefit: "Reduce el peso de tus activos web manteniendo nitidez visual.",
      cta: "Abrir optimizador",
    },
    en: {
      name: "WASM Image Optimizer & Converter",
      shortName: "Image Optimizer",
      tagline: "libavif · libwebp · MozJPEG",
      description:
        "Compress and convert images into next-gen formats with interactive real-time visual comparison and exact byte-level savings metrics.",
      benefit: "Drastically reduce web asset payload while preserving visual fidelity.",
      cta: "Open image optimizer",
    },
  },
  {
    slug: "ai-image-streamer",
    aliases: ["prompt-studio", "ai-generator", "image-streamer", "ai-studio"],
    category: "core",
    featured: true,
    isCloudAi: true,
    executionBadge: {
      es: "BYOK · IA Multimodal + Drive",
      en: "BYOK · Multimodal AI + Drive",
    },
    formats: ["Lotes 2–8×", "Video", "Audio", "ZIP / Drive"],
    es: {
      name: "Prompt Studio — Estudio IA Multimodal",
      shortName: "Prompt Studio",
      tagline: "Imágenes por lotes, video, audio, edición y Google Drive",
      description:
        "Crea lotes de hasta 8 imágenes en streaming, genera videos y audio con tus propias API keys (Gemini, ChatGPT, Grok, Flux, Fal.ai y más), redimensiona, edita y descarga en ZIP o guarda en Google Drive.",
      benefit: "BYOK con control total: descarga 1 a 1, por lotes ZIP o sincroniza con tu Google Drive.",
      cta: "Abrir Prompt Studio",
    },
    en: {
      name: "Prompt Studio — Multimodal AI Workspace",
      shortName: "Prompt Studio",
      tagline: "Batch images, video, audio, editing & Google Drive",
      description:
        "Stream batches of up to 8 images in real time, generate AI video & audio using your own API keys (Gemini, ChatGPT, Grok, Flux, Fal.ai & more), resize, edit, and export via ZIP or Google Drive.",
      benefit: "Full BYOK control: download individually, in batch ZIPs, or save directly to Google Drive.",
      cta: "Open Prompt Studio",
    },
  },
  {
    slug: "exif-stripper",
    aliases: ["exif"],
    category: "privacy-compression",
    executionBadge: {
      es: "100% local · Canvas API",
      en: "100% local · Canvas API",
    },
    formats: ["JPEG", "PNG", "WebP"],
    es: {
      name: "Limpiador de Metadatos EXIF",
      shortName: "Limpiar EXIF",
      tagline: "Inspección y borrado de GPS y cámara",
      description:
        "Detecta coordenadas GPS ocultas, serie de cámara, lente y fecha de captura, y genera una copia limpia de píxeles puros antes de compartir tus fotos.",
      benefit: "Verifica qué metadatos contiene tu foto y elimínalos al instante.",
      cta: "Inspeccionar y limpiar EXIF",
    },
    en: {
      name: "EXIF Metadata Stripper",
      shortName: "EXIF Stripper",
      tagline: "Inspect & remove GPS and camera data",
      description:
        "Detect hidden GPS coordinates, camera model, lens, and capture timestamps, then generate a clean pixel-only copy before sharing your photos.",
      benefit: "Verify what metadata your photo exposes and strip it instantly.",
      cta: "Inspect & strip EXIF",
    },
  },
  {
    slug: "aspect-ratio-fitter",
    aliases: ["aspect-ratio"],
    category: "design-social",
    executionBadge: {
      es: "100% local · Canvas 2D",
      en: "100% local · Canvas 2D",
    },
    formats: ["JPG", "PNG"],
    es: {
      name: "Ajuste de Relación de Aspecto",
      shortName: "Aspect Ratio Fitter",
      tagline: "1:1 · 4:5 · 9:16 · 16:9 sin recortar",
      description:
        "Adapta cualquier imagen a formatos de redes sociales o vídeo sin mutilar la composición original, usando relleno desenfocado, color sólido o transparencia.",
      benefit: "Conserva el encuadre íntegro con control de escala y fondo.",
      cta: "Ajustar proporciones",
    },
    en: {
      name: "Aspect Ratio & Canvas Fitter",
      shortName: "Aspect Ratio Fitter",
      tagline: "1:1 · 4:5 · 9:16 · 16:9 without cropping",
      description:
        "Adapt any image to social media or video ratios without cutting off your original composition, using smart blur fill, solid colors, or transparency.",
      benefit: "Preserve the full frame with precise scale and backdrop controls.",
      cta: "Fit aspect ratio",
    },
  },
  {
    slug: "gradient-extractor",
    aliases: ["gradient"],
    category: "design-social",
    executionBadge: {
      es: "100% local · Cuantización RGB",
      en: "100% local · RGB Quantization",
    },
    formats: ["HEX", "RGB", "CSS"],
    es: {
      name: "Extractor de Degradados CSS",
      shortName: "Gradient Extractor",
      tagline: "Paleta dominante + generador CSS",
      description:
        "Extrae los colores dominantes de cualquier fotografía o diseño, copia valores en formato HEX o RGB y genera código CSS de degradados lineales o radiales.",
      benefit: "Copia cada color en HEX/RGB o el bloque CSS listo para producción.",
      cta: "Extraer degradado",
    },
    en: {
      name: "CSS Gradient Extractor",
      shortName: "Gradient Extractor",
      tagline: "Dominant palette + CSS generator",
      description:
        "Extract dominant colors from any photograph or design, copy individual HEX or RGB values, and generate linear or radial CSS gradient code.",
      benefit: "One-click copy for HEX/RGB swatches or production-ready CSS.",
      cta: "Extract gradient",
    },
  },
  {
    slug: "favicon-generator",
    aliases: ["favicon"],
    category: "design-social",
    executionBadge: {
      es: "100% local · Empaquetado ZIP",
      en: "100% local · ZIP Bundler",
    },
    formats: ["ICO", "PNG", "WebManifest", "ZIP"],
    es: {
      name: "Generador de Favicons y PWA",
      shortName: "Favicon Generator",
      tagline: "16×16 · 32×32 · Apple Touch · Android",
      description:
        "Previsualiza tu icono en pestañas de navegador (claro/oscuro), Google, iOS y Android, y descarga el paquete ZIP con todos los tamaños y el código HTML.",
      benefit: "Incluye soporte para icono en modo oscuro y archivo site.webmanifest.",
      cta: "Generar favicons",
    },
    en: {
      name: "Favicon & PWA Asset Generator",
      shortName: "Favicon Generator",
      tagline: "16×16 · 32×32 · Apple Touch · Android",
      description:
        "Preview your icon across light/dark browser tabs, Google search, iOS, and Android, then download a complete ZIP bundle with HTML head tags.",
      benefit: "Includes dark-mode icon support and a ready-to-use site.webmanifest.",
      cta: "Generate favicons",
    },
  },
];

/**
 * Herramientas en fase de pruebas e integración futura ("Pronto" / "Próximamente").
 */
