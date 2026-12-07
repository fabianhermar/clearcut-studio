import type { StudioTool } from "./types";

export const UPCOMING_TOOLS: StudioTool[] = [
  // =========================================================================
  // STAGE 1 — IN TESTING (STUDIO LAB)
  // =========================================================================
  {
    slug: "mockup-generator",
    aliases: ["mockup", "framed"],
    category: "design-social",
    audience: "designers",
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
    audience: "photographers",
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

  // =========================================================================
  // 01 // USO DIARIO & PRIVACIDAD (EVERYDAY)
  // =========================================================================
  {
    slug: "id-photo-studio",
    aliases: ["passport-photo", "foto-pasaporte", "id-photo"],
    category: "core",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["35×45 mm", "2×2\"", "PDF 4×6\"", "PNG"],
    es: {
      name: "Foto de Pasaporte & ID",
      shortName: "Foto de Pasaporte",
      tagline: "Medidas oficiales y hoja lista para imprimir",
      description:
        "Recorta automáticamente tu retrato a medidas oficiales de pasaporte, visa o cédula con fondo limpio y plantilla para imprimir.",
      benefit: "Fotos de documentos sin salir de casa ni subir tu rostro a terceros.",
      cta: "Próximamente",
    },
    en: {
      name: "ID & Passport Photo Studio",
      shortName: "ID Photo Studio",
      tagline: "Official country sizes & print sheets",
      description:
        "Auto-crop portraits to official passport, visa, or ID dimensions with clean backdrops and ready-to-print sheets.",
      benefit: "Document photos at home without uploading your face to third parties.",
      cta: "Coming soon",
    },
  },
  {
    slug: "privacy-redactor",
    aliases: ["redactor", "blur-faces", "censor"],
    category: "privacy-compression",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG", "JPG", "WebP"],
    es: {
      name: "Censor de Privacidad",
      shortName: "Censor de Privacidad",
      tagline: "Difumina rostros, placas y datos sensibles",
      description:
        "Detecta y pixela o difumina caras, matrículas, direcciones y datos personales antes de publicar fotos o capturas.",
      benefit: "Protección instantánea antes de compartir en redes o chats.",
      cta: "Próximamente",
    },
    en: {
      name: "Privacy Redactor",
      shortName: "Privacy Redactor",
      tagline: "Blur faces, license plates & sensitive data",
      description:
        "Detect and pixelate or blur faces, license plates, addresses, and personal details before sharing photos or screenshots.",
      benefit: "Instant redaction before posting online or in chats.",
      cta: "Coming soon",
    },
  },
  {
    slug: "pdf-suite",
    aliases: ["pdf", "merge-pdf", "compress-pdf"],
    category: "privacy-compression",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PDF", "PNG", "JPG", "Firma"],
    es: {
      name: "Suite PDF Privada",
      shortName: "Suite PDF Privada",
      tagline: "Une, divide, comprime y firma PDFs localmente",
      description:
        "Junta documentos, divide páginas, reduce peso, convierte imágenes a PDF y estampa tu firma manuscrita con 0 bytes subidos.",
      benefit: "Maneja contratos y trámites sensibles 100% en tu dispositivo.",
      cta: "Próximamente",
    },
    en: {
      name: "Private PDF Suite",
      shortName: "Private PDF Suite",
      tagline: "Merge, split, compress & sign PDFs locally",
      description:
        "Merge files, reorder pages, shrink file size, convert images to PDF, and add handwritten signatures with 0 bytes uploaded.",
      benefit: "Handle contracts and sensitive paperwork 100% on-device.",
      cta: "Coming soon",
    },
  },
  {
    slug: "sticker-avatar-maker",
    aliases: ["stickers", "whatsapp-sticker", "avatar"],
    category: "design-social",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["WebP 512×512", "PNG"],
    es: {
      name: "Creador de Stickers y Avatares",
      shortName: "Stickers & Avatares",
      tagline: "Recorte con contorno para WhatsApp y perfiles",
      description:
        "Recorta al sujeto con IA local, añade borde blanco de sticker o marco circular para foto de perfil y exporta listo para usar.",
      benefit: "Stickers nítidos y avatares limpios sin apps con anuncios.",
      cta: "Próximamente",
    },
    en: {
      name: "Sticker & Avatar Maker",
      shortName: "Stickers & Avatars",
      tagline: "Cutouts with outlines for chats & profiles",
      description:
        "Cut out subjects locally, add classic white sticker borders or clean circular profile frames, and export ready to share.",
      benefit: "Crisp stickers and profile pictures with zero ads.",
      cta: "Coming soon",
    },
  },
  {
    slug: "photo-collage",
    aliases: ["collage", "before-after", "grid"],
    category: "design-social",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG", "JPG", "WebP"],
    es: {
      name: "Collage y Comparativas",
      shortName: "Collage & Comparativa",
      tagline: "Cuadrículas limpias y antes/después",
      description:
        "Crea collages minimalistas y comparativas lado a lado para reseñas, anuncios, viajes o fotos familiares.",
      benefit: "Composiciones equilibradas sin marcas de agua.",
      cta: "Próximamente",
    },
    en: {
      name: "Photo Collage & Before/After",
      shortName: "Collage & Compare",
      tagline: "Clean photo grids & side-by-side cards",
      description:
        "Build minimalist photo collages and crisp before/after comparison cards for reviews, listings, or family albums.",
      benefit: "Balanced layouts with zero watermarks.",
      cta: "Coming soon",
    },
  },
  {
    slug: "screenshot-annotator",
    aliases: ["annotator", "markup", "capturas"],
    category: "core",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["Ctrl+V", "PNG", "WebP"],
    es: {
      name: "Anotador Rápido de Capturas",
      shortName: "Anotador de Capturas",
      tagline: "Flechas, pasos numerados y resaltado al vuelo",
      description:
        "Pega una captura con Ctrl+V, agrega flechas, recuadros, números de paso o tachado y cópiala de vuelta en segundos.",
      benefit: "Explica cualquier pantalla con claridad inmediata.",
      cta: "Próximamente",
    },
    en: {
      name: "Quick Screenshot Annotator",
      shortName: "Screenshot Annotator",
      tagline: "Arrows, numbered steps & highlights fast",
      description:
        "Paste any screenshot with Ctrl+V, draw arrows, boxes, step callouts, or redactions, and copy it right back to your clipboard.",
      benefit: "Explain any screen in seconds.",
      cta: "Coming soon",
    },
  },
  {
    slug: "universal-media-converter",
    aliases: ["universal-converter", "batch-convert"],
    category: "privacy-compression",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG", "JPG", "WebP", "AVIF", "BMP", "TIFF", "PDF"],
    es: {
      name: "Conversor Universal en Lote",
      shortName: "Conversor Universal",
      tagline: "Convierte cualquier formato de archivo visual",
      description:
        "Arrastra lotes de imágenes o documentos (PNG, JPG, WebP, AVIF, BMP, TIFF, ICO, PDF) y transfórmalos al instante sin límites.",
      benefit: "Una sola bandeja para resolver cualquier formato incompatible.",
      cta: "Próximamente",
    },
    en: {
      name: "Universal Batch Converter",
      shortName: "Universal Converter",
      tagline: "Convert any visual format locally in bulk",
      description:
        "Drop batches of PNG, JPG, WebP, AVIF, BMP, TIFF, ICO, or PDF files and transcode them locally with zero daily caps.",
      benefit: "One local dropzone for any incompatible file.",
      cta: "Coming soon",
    },
  },
  {
    slug: "heic-converter",
    aliases: ["heic"],
    category: "privacy-compression",
    audience: "everyday",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["HEIC", "JPG", "PNG", "WebP"],
    es: {
      name: "Conversor HEIC por Lotes",
      shortName: "Conversor HEIC",
      tagline: "Convierte fotos HEIC de iPhone masivamente",
      description:
        "Transforma fotografías en formato HEIC/HEIF de dispositivos móviles a JPG, PNG o WebP por lotes.",
      benefit: "Compatibilidad universal instantánea.",
      cta: "Próximamente",
    },
    en: {
      name: "Bulk HEIC Converter",
      shortName: "Bulk HEIC Converter",
      tagline: "Batch convert mobile HEIC files",
      description:
        "Convert mobile HEIC/HEIF photographs into universally compatible JPG, PNG, or WebP files in bulk.",
      benefit: "Instant universal compatibility.",
      cta: "Coming soon",
    },
  },
  {
    slug: "wallpaper-studio",
    aliases: ["wallpaper", "lockscreen", "fondos"],
    category: "design-social",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["iPhone", "Android", "4K", "Ultrawide"],
    es: {
      name: "Creador de Fondos de Pantalla",
      shortName: "Fondos de Pantalla",
      tagline: "Adapta fotos a tu celular o monitor 4K",
      description:
        "Encuadra cualquier foto a la resolución exacta de tu teléfono o monitor con desenfoque superior limpio para widgets y reloj.",
      benefit: "Wallpapers perfectos sin cortes incómodos.",
      cta: "Próximamente",
    },
    en: {
      name: "Wallpaper & Lockscreen Studio",
      shortName: "Wallpaper Studio",
      tagline: "Fit photos for phone, 4K & ultrawide",
      description:
        "Adapt any photo to exact iPhone, Android, or desktop resolutions with soft top blur designed for lockscreen clocks and widgets.",
      benefit: "Tailored wallpapers without awkward crops.",
      cta: "Coming soon",
    },
  },
  {
    slug: "qr-barcode-reader",
    aliases: ["qr-scanner", "barcode-reader"],
    category: "privacy-compression",
    audience: "everyday",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["QR", "EAN-13", "Code128", "URL Audit"],
    es: {
      name: "Escáner Seguro de QR y Barras",
      shortName: "Escáner QR Seguro",
      tagline: "Inspecciona el enlace real antes de abrirlo",
      description:
        "Lee códigos QR y de barras desde cámara o imagen para verificar la URL exacta de destino de forma local y segura.",
      benefit: "Evita enlaces engañosos sin instalar apps extra.",
      cta: "Próximamente",
    },
    en: {
      name: "Safe QR & Barcode Scanner",
      shortName: "Safe QR Scanner",
      tagline: "Inspect destination URLs before opening",
      description:
        "Decode QR codes and barcodes from camera or image files to inspect the exact link destination locally and safely.",
      benefit: "Spot suspicious links without installing extra apps.",
      cta: "Coming soon",
    },
  },

  // =========================================================================
  // 02 // ACADEMIA & DOCUMENTOS (STUDENTS)
  // =========================================================================
  {
    slug: "doc-scanner",
    aliases: ["scanner", "whiteboard-scanner", "escaner"],
    category: "core",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PDF", "PNG", "JPG", "4-Point Warp"],
    es: {
      name: "Escáner de Documentos y Pizarrón",
      shortName: "Escáner de Documentos",
      tagline: "Corrige perspectiva y blanquea cuadernos o pizarrones",
      description:
        "Endereza fotos de apuntes, libros o pizarrones con recorte de 4 puntos, mejora contraste de tinta y exporta a PDF multipágina.",
      benefit: "Digitaliza tus apuntes con nitidez desde cualquier celular o laptop.",
      cta: "Próximamente",
    },
    en: {
      name: "Document & Whiteboard Scanner",
      shortName: "Document Scanner",
      tagline: "Fix perspective & whiten notebooks or boards",
      description:
        "Deskew photos of notebooks, pages, or whiteboards with 4-point correction, boost ink contrast, and export clean multi-page PDFs.",
      benefit: "Crisp digitized notes straight from any phone or laptop.",
      cta: "Coming soon",
    },
  },
  {
    slug: "local-ocr",
    aliases: ["ocr", "extract-text", "tesseract"],
    category: "core",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["TXT", "Markdown", "PDF", "PNG"],
    es: {
      name: "Extractor de Texto (OCR Local)",
      shortName: "OCR Local",
      tagline: "Copia texto de imágenes, diapositivas y escaneos",
      description:
        "Reconoce y extrae texto editable de capturas, páginas escaneadas o fotos de clase ejecutando OCR 100% en tu navegador.",
      benefit: "Convierte apuntes e imágenes en texto copiable sin subir archivos.",
      cta: "Próximamente",
    },
    en: {
      name: "Local Text Extractor (OCR)",
      shortName: "Local OCR",
      tagline: "Copy text from images, slides & scans",
      description:
        "Extract editable text from screenshots, scanned pages, and lecture photos using 100% in-browser OCR.",
      benefit: "Turn slides and scans into copyable text privately.",
      cta: "Coming soon",
    },
  },
  {
    slug: "target-size-compressor",
    aliases: ["target-size", "peso-exacto"],
    category: "privacy-compression",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["< 500 KB", "< 2 MB", "JPG", "PDF"],
    es: {
      name: "Compresor por Peso Exacto",
      shortName: "Compresor Peso Exacto",
      tagline: "Ajusta archivos al límite exacto de portales",
      description:
        "Define un peso máximo (ej. 1 MB o 2 MB) para tareas, becas o trámites y calibra automáticamente la calidad hasta cumplirlo.",
      benefit: "Nunca más te rechazan un archivo por exceder el peso límite.",
      cta: "Próximamente",
    },
    en: {
      name: "Exact Target-Size Compressor",
      shortName: "Target-Size Compressor",
      tagline: "Hit strict portal & upload size limits",
      description:
        "Set an exact ceiling (e.g. 500 KB or 2 MB) for coursework or forms and auto-calibrate compression until it fits.",
      benefit: "Never get an upload rejected for file size again.",
      cta: "Coming soon",
    },
  },
  {
    slug: "class-audio-studio",
    aliases: ["audio-notes", "transcribe", "whisper"],
    category: "core",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["MP3", "Opus", "WAV", "TXT"],
    es: {
      name: "Audio de Clases y Transcripción",
      shortName: "Audio de Clases",
      tagline: "Limpia ruido, quita silencios y transcribe local",
      description:
        "Graba o sube notas de voz de conferencias, reduce el ruido ambiental, comprime a audio ligero y transcribe localmente.",
      benefit: "Repasa tus clases más rápido con grabaciones claras y privadas.",
      cta: "Próximamente",
    },
    en: {
      name: "Lecture Audio & Local Transcriber",
      shortName: "Lecture Audio Studio",
      tagline: "Denoise, trim silence & transcribe locally",
      description:
        "Record or drop lecture voice memos, strip background noise, export lightweight audio, and transcribe on-device.",
      benefit: "Review classes faster with clean, private recordings.",
      cta: "Coming soon",
    },
  },
  {
    slug: "screen-recorder",
    aliases: ["recorder", "grabar-pantalla"],
    category: "core",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["WebM", "MP4", "Pantalla + Cam"],
    es: {
      name: "Grabador de Pantalla y Webcam",
      shortName: "Grabador de Pantalla",
      tagline: "Graba exposiciones o tutoriales sin límites",
      description:
        "Captura tu pantalla o pestaña con burbuja opcional de cámara y micrófono, descargando el video directo sin cuentas ni marcas.",
      benefit: "Exposiciones, demos y reportes de bugs listos al instante.",
      cta: "Próximamente",
    },
    en: {
      name: "Local Screen & Webcam Recorder",
      shortName: "Screen Recorder",
      tagline: "Record talks & tutorials with no time limits",
      description:
        "Capture your screen or tab with an optional webcam bubble and mic, saving video straight to disk with no accounts or caps.",
      benefit: "Presentations, demos, and bug reports ready immediately.",
      cta: "Coming soon",
    },
  },
  {
    slug: "notes-to-slides",
    aliases: ["markdown-slides", "study-cards"],
    category: "design-social",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["Markdown", "LaTeX", "PNG", "PDF"],
    es: {
      name: "Apuntes y Markdown a Láminas",
      shortName: "Apuntes a Láminas",
      tagline: "Convierte notas, fórmulas y diagramas en slides",
      description:
        "Transforma apuntes en Markdown, ecuaciones LaTeX o tarjetas de estudio en imágenes HD o PDF listos para exponer.",
      benefit: "Diapositivas limpias y legibles en minutos.",
      cta: "Próximamente",
    },
    en: {
      name: "Notes & Markdown to Slides",
      shortName: "Notes to Slides",
      tagline: "Turn notes, LaTeX & diagrams into HD slides",
      description:
        "Convert Markdown notes, LaTeX equations, and study flashcards into crisp high-DPI images or PDF decks.",
      benefit: "Clean presentation visuals in minutes.",
      cta: "Coming soon",
    },
  },
  {
    slug: "poster-booklet-maker",
    aliases: ["poster-splitter", "print-layout"],
    category: "design-social",
    audience: "students",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["A4", "Carta", "PDF", "Mosaico"],
    es: {
      name: "Pósters y Hojas de Impresión",
      shortName: "Pósters & Impresión",
      tagline: "Divide pósters en hojas o agrupa tarjetas",
      description:
        "Corta una imagen grande en varias hojas A4/Carta para armar un póster en casa, o acomoda varias fotos por hoja para ahorrar papel.",
      benefit: "Impresión casera exacta con guías de corte.",
      cta: "Próximamente",
    },
    en: {
      name: "Poster & Print Sheet Maker",
      shortName: "Poster & Print Maker",
      tagline: "Tile posters across pages or pack sheets",
      description:
        "Split large images across tiled A4/Letter pages for home posters, or pack multiple photos/cards per sheet to save paper.",
      benefit: "Exact home printing with optional trim marks.",
      cta: "Coming soon",
    },
  },

  // =========================================================================
  // 03 // COMERCIO & REDES (COMMERCE)
  // =========================================================================
  {
    slug: "ecommerce-product-studio",
    aliases: ["product-studio", "amazon-photo", "ecommerce"],
    category: "design-social",
    audience: "commerce",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["1000×1000", "Amazon", "Shopify", "PNG"],
    es: {
      name: "Estudio de Foto de Producto",
      shortName: "Foto de Producto",
      tagline: "Fondo blanco, sombras suaves y medidas de tienda",
      description:
        "Aísla productos con IA local, añade sombras realistas de estudio y exporta en márgenes exactos para Amazon, Mercado Libre y Shopify.",
      benefit: "Catálogos uniformes con aspecto profesional en segundos.",
      cta: "Próximamente",
    },
    en: {
      name: "E-Commerce Product Studio",
      shortName: "Product Studio",
      tagline: "Pure white backdrops, studio shadows & margins",
      description:
        "Isolate products locally, add soft contact shadows, and export to exact Amazon, Etsy, and Shopify listing specs.",
      benefit: "Consistent, studio-grade product catalogs in seconds.",
      cta: "Coming soon",
    },
  },
  {
    slug: "carousel-splitter",
    aliases: ["carousel", "instagram-splitter"],
    category: "design-social",
    audience: "commerce",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["3–10 Slides", "4:5", "1:1", "ZIP"],
    es: {
      name: "Recortador de Carruseles",
      shortName: "Carruseles Sin Costuras",
      tagline: "Divide panorámicas en láminas exactas",
      description:
        "Corta diseños panorámicos en 3, 5, 7 o 10 slides continuos para Instagram y LinkedIn con descarga en paquete ZIP.",
      benefit: "Carruseles fluidos sin píxeles desfasados.",
      cta: "Próximamente",
    },
    en: {
      name: "Seamless Carousel Splitter",
      shortName: "Carousel Splitter",
      tagline: "Slice panoramas into exact social slides",
      description:
        "Split wide designs into 3, 5, 7, or 10 seamless slides for Instagram and LinkedIn with single-click ZIP export.",
      benefit: "Seamless swipeable carousels with zero pixel drift.",
      cta: "Coming soon",
    },
  },
  {
    slug: "brand-qr-generator",
    aliases: ["qr-generator", "qr-studio"],
    category: "design-social",
    audience: "commerce",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["SVG", "PNG", "Wi-Fi", "WhatsApp"],
    es: {
      name: "Generador de QR de Marca",
      shortName: "QR de Marca",
      tagline: "Códigos QR vectoriales estáticos que nunca expiran",
      description:
        "Crea códigos QR con tu logo, colores y marcos para menús, Wi-Fi o WhatsApp en SVG vectorial sin enlaces intermedios ni pagos.",
      benefit: "Códigos permanentes y auditados en legibilidad.",
      cta: "Próximamente",
    },
    en: {
      name: "Brand QR Code Generator",
      shortName: "Brand QR Studio",
      tagline: "Static vector QR codes that never expire",
      description:
        "Design branded SVG/PNG QR codes with logos and frames for menus, Wi-Fi, or WhatsApp—zero trackers or subscriptions.",
      benefit: "Permanent, scannability-checked QR vectors.",
      cta: "Coming soon",
    },
  },
  {
    slug: "thumbnail-cover-studio",
    aliases: ["thumbnail", "youtube-cover", "portadas"],
    category: "design-social",
    audience: "commerce",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["YouTube", "Reels", "TikTok", "Spotify"],
    es: {
      name: "Creador de Miniaturas y Portadas",
      shortName: "Miniaturas & Portadas",
      tagline: "Guías de zonas seguras para YouTube y Reels",
      description:
        "Compone portadas y miniaturas con superposición de zonas seguras para que ningún texto quede tapado por botones de la app.",
      benefit: "Portadas legibles desde el primer vistazo en móvil y desktop.",
      cta: "Próximamente",
    },
    en: {
      name: "Thumbnail & Cover Studio",
      shortName: "Thumbnails & Covers",
      tagline: "Safe-zone overlays for YouTube, Reels & TikTok",
      description:
        "Compose thumbnails and covers with real UI safe-zone guides so titles never get covered by app buttons or timestamps.",
      benefit: "Readable covers on both mobile and desktop feeds.",
      cta: "Coming soon",
    },
  },
  {
    slug: "promo-badge-studio",
    aliases: ["price-tags", "promo-badges", "etiquetas"],
    category: "design-social",
    audience: "commerce",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["Lote ZIP", "PNG", "WebP"],
    es: {
      name: "Etiquetador y Precios en Lote",
      shortName: "Etiquetas & Precios",
      tagline: "Aplica sellos de descuento y precios masivamente",
      description:
        "Estampa insignias de «NUEVO», «-30%», precios o logo de tienda en decenas de fotos de producto con alineación uniforme.",
      benefit: "Prepara campañas y rebajas en minutos.",
      cta: "Próximamente",
    },
    en: {
      name: "Batch Promo Badge Studio",
      shortName: "Promo Badges",
      tagline: "Stamp discount tags & prices in bulk",
      description:
        "Apply consistent «NEW», «-30%», price tags, or store badges across dozens of product images in one batch.",
      benefit: "Launch seasonal sales campaigns in minutes.",
      cta: "Coming soon",
    },
  },
  {
    slug: "vcard-contact-studio",
    aliases: ["vcard", "digital-card", "tarjeta-contacto"],
    category: "design-social",
    audience: "commerce",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["VCF", "PNG", "QR"],
    es: {
      name: "Tarjetas Digitales y vCard",
      shortName: "Tarjetas vCard",
      tagline: "Tarjetas de contacto listas para WhatsApp y QR",
      description:
        "Genera una tarjeta de presentación visual descargable junto con archivo .vcf y código QR para guardar tu contacto al instante.",
      benefit: "Comparte tus datos profesionales sin plataformas de pago.",
      cta: "Próximamente",
    },
    en: {
      name: "Digital Contact & vCard Studio",
      shortName: "vCard Studio",
      tagline: "Shareable contact cards with QR & .vcf",
      description:
        "Build sleek downloadable contact cards paired with standard .vcf files and QR codes for instant one-tap saving.",
      benefit: "Share professional details with zero SaaS lock-in.",
      cta: "Coming soon",
    },
  },

  // =========================================================================
  // 04 // CUARTO OSCURO & MEDIOS (PHOTOGRAPHERS)
  // =========================================================================
  {
    slug: "magic-eraser",
    aliases: ["eraser"],
    category: "core",
    audience: "photographers",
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
    audience: "photographers",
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
    audience: "photographers",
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
    slug: "lut-color-lab",
    aliases: ["luts", "film-emulation", "color-grade"],
    category: "core",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: [".CUBE", "WebGL", "PNG", "JPG"],
    es: {
      name: "Laboratorio de Color y LUTs",
      shortName: "Laboratorio LUTs",
      tagline: "Emulación de película, grano y LUTs .cube",
      description:
        "Aplica LUTs cinematográficos (.cube), perfiles de película analógica, grano orgánico y curvas de tono acelerados por WebGL.",
      benefit: "Etalonaje rápido sin abrir software pesado de escritorio.",
      cta: "Próximamente",
    },
    en: {
      name: "LUT & Film Color Lab",
      shortName: "LUT Color Lab",
      tagline: "Film emulation, grain & .cube LUTs",
      description:
        "Apply cinematic .cube LUTs, analog film stocks, organic grain, and tone curves accelerated in real time via WebGL.",
      benefit: "Fast color grading without launching heavy desktop apps.",
      cta: "Coming soon",
    },
  },
  {
    slug: "photo-culling-loupe",
    aliases: ["culling", "focus-peaking", "sync-loupe"],
    category: "core",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["2–4 Fotos", "Focus Map", "Histograma"],
    es: {
      name: "Selector de Enfoque y Lupa",
      shortName: "Selector de Enfoque",
      tagline: "Compara ráfagas con zoom sincronizado",
      description:
        "Compara de 2 a 4 tomas lado a lado con lupa sincronizada, histograma RGB y mapa de nitidez para elegir la mejor foto.",
      benefit: "Descarte rápido de ráfagas directamente en tu navegador.",
      cta: "Próximamente",
    },
    en: {
      name: "Photo Culling & Sync Loupe",
      shortName: "Focus Culling Loupe",
      tagline: "Compare bursts with synced zoom & peaking",
      description:
        "Compare 2 to 4 similar shots side by side with synchronized zoom, RGB histograms, and focus peaking to pick the sharpest frame.",
      benefit: "Rapid burst culling right in your browser.",
      cta: "Coming soon",
    },
  },
  {
    slug: "exif-polaroid-frames",
    aliases: ["polaroid", "exif-frame", "gallery-frame"],
    category: "design-social",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["EXIF Auto", "PNG", "JPG"],
    es: {
      name: "Marcos Editoriales con EXIF",
      shortName: "Marcos EXIF Polaroid",
      tagline: "Imprime cámara, lente e ISO en el marco",
      description:
        "Lee el EXIF real de tu foto (cámara, focal, apertura, velocidad, ISO) y genera un marco editorial o Polaroid listo para publicar.",
      benefit: "Presentación de galería fotográfica en un clic.",
      cta: "Próximamente",
    },
    en: {
      name: "Editorial & Polaroid EXIF Frames",
      shortName: "EXIF Polaroid Frames",
      tagline: "Auto-stamp camera, lens & ISO on frames",
      description:
        "Read real EXIF camera data (body, focal length, aperture, shutter, ISO) and render gallery or Polaroid frames ready to share.",
      benefit: "Gallery-grade photo framing in one click.",
      cta: "Coming soon",
    },
  },
  {
    slug: "short-video-studio",
    aliases: ["video-trim", "gif-maker", "video-compress"],
    category: "privacy-compression",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["MP4", "WebM", "GIF", "WebP Anim"],
    es: {
      name: "Estudio de Video Corto y GIF",
      shortName: "Video Corto & GIF",
      tagline: "Recorta, silencia, comprime y convierte a GIF",
      description:
        "Corta clips, elimina pistas de audio, comprime para WhatsApp o Discord y exporta GIFs o WebP animados con WebCodecs/WASM.",
      benefit: "Edición exprés de video sin subir tus clips a servidores.",
      cta: "Próximamente",
    },
    en: {
      name: "Short Video & GIF Studio",
      shortName: "Short Video & GIF",
      tagline: "Trim, mute, compress & convert to GIF",
      description:
        "Trim clips, strip audio, shrink video for messaging apps, and export crisp animated GIFs or WebP via WebCodecs/WASM.",
      benefit: "Express video utilities with zero cloud uploads.",
      cta: "Coming soon",
    },
  },
  {
    slug: "video-frame-grabber",
    aliases: ["frame-grabber", "extract-frame"],
    category: "core",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["MP4", "MOV", "PNG HD", "JPG"],
    es: {
      name: "Extractor de Fotogramas HD",
      shortName: "Extractor de Fotogramas",
      tagline: "Guarda el cuadro exacto de cualquier video",
      description:
        "Avanza cuadro por cuadro en un video local y extrae el instante preciso como fotografía PNG o JPG sin pérdida.",
      benefit: "Ideal para portadas, miniaturas y capturas nítidas de video.",
      cta: "Próximamente",
    },
    en: {
      name: "HD Video Frame Grabber",
      shortName: "Video Frame Grabber",
      tagline: "Export exact lossless frames from video",
      description:
        "Step frame-by-frame through local videos and save the exact moment as a full-resolution PNG or JPG still.",
      benefit: "Perfect for crisp video stills and cover frames.",
      cta: "Coming soon",
    },
  },
  {
    slug: "exif-batch-renamer",
    aliases: ["batch-renamer", "photo-organizer"],
    category: "privacy-compression",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["YYYY-MM-DD", "EXIF", "ZIP"],
    es: {
      name: "Renombrador Masivo por EXIF",
      shortName: "Renombrador EXIF",
      tagline: "Ordena y renombra sesiones completas",
      description:
        "Renombra lotes de fotos usando fecha de disparo, modelo de cámara y secuencias personalizadas, con redimensionado y descarga ZIP.",
      benefit: "Mantén entregas y archivos fotográficos impecables.",
      cta: "Próximamente",
    },
    en: {
      name: "EXIF Batch Photo Renamer",
      shortName: "EXIF Batch Renamer",
      tagline: "Organize & rename full shoots in bulk",
      description:
        "Batch-rename photos by capture date, camera model, and custom sequences with optional resizing and single-click ZIP export.",
      benefit: "Keep photo deliveries and archives spotless.",
      cta: "Coming soon",
    },
  },
  {
    slug: "audio-quick-editor",
    aliases: ["audio-editor", "audio-converter", "lufs"],
    category: "privacy-compression",
    audience: "photographers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["WAV", "MP3", "OGG", "M4A"],
    es: {
      name: "Editor Rápido de Audio",
      shortName: "Editor de Audio",
      tagline: "Corta, normaliza volumen y convierte formatos",
      description:
        "Recorta pistas, aplica fade in/out, normaliza volumen parejo (LUFS) y convierte entre WAV, MP3, OGG y M4A localmente.",
      benefit: "Pistas limpias para podcasts, reels y videos en segundos.",
      cta: "Próximamente",
    },
    en: {
      name: "Quick Audio Editor & Converter",
      shortName: "Quick Audio Editor",
      tagline: "Trim, normalize loudness & convert formats",
      description:
        "Trim tracks, add fade in/out, normalize loudness (LUFS), and convert between WAV, MP3, OGG, and M4A right in your browser.",
      benefit: "Clean audio clips for podcasts, reels, and videos fast.",
      cta: "Coming soon",
    },
  },

  // =========================================================================
  // 05 // TALLER DE DISEÑO (DESIGNERS)
  // =========================================================================
  {
    slug: "color-palette",
    aliases: ["palette"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: {
      es: "Próximamente",
      en: "Coming soon",
    },
    formats: ["HEX", "OKLCH", "JSON", "CSS"],
    es: {
      name: "Generador de Paletas",
      shortName: "Generador de Paletas",
      tagline: "Sistemas cromáticos en OKLCH y tokens",
      description:
        "Construye, armoniza y exporta sistemas de paletas cromáticas completas para interfaces y sistemas de diseño.",
      benefit: "Exportación directa a variables CSS y tokens.",
      cta: "Próximamente",
    },
    en: {
      name: "Color Palette Generator",
      shortName: "Color Palette Generator",
      tagline: "OKLCH color systems & design tokens",
      description:
        "Build, harmonize, and export complete color palette systems for user interfaces and design systems.",
      benefit: "Direct export to CSS variables and design tokens.",
      cta: "Coming soon",
    },
  },
  {
    slug: "image-vectorizer",
    aliases: ["vectorizer", "png-to-svg", "vtracer"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG → SVG", "JPG → SVG", "WASM"],
    es: {
      name: "Vectorizador de Imágenes",
      shortName: "Vectorizador SVG",
      tagline: "Convierte logos y bocetos raster a SVG",
      description:
        "Traza logotipos PNG, firmas o ilustraciones en vectores SVG limpios y escalables mediante trazado WASM en el navegador.",
      benefit: "Vectores editables listos para Figma, Illustrator o web.",
      cta: "Próximamente",
    },
    en: {
      name: "Image Vectorizer (Raster → SVG)",
      shortName: "Image Vectorizer",
      tagline: "Trace logos & sketches into clean SVGs",
      description:
        "Convert PNG logos, scanned signatures, and line art into crisp, editable SVG vectors powered by in-browser WASM tracing.",
      benefit: "Scalable vectors ready for Figma, Illustrator, or web.",
      cta: "Coming soon",
    },
  },
  {
    slug: "accessibility-simulator",
    aliases: ["colorblind", "a11y-sim", "daltonismo"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["WCAG", "APCA", "Daltonismo"],
    es: {
      name: "Simulador de Accesibilidad",
      shortName: "Simulador Accesibilidad",
      tagline: "Vista de daltonismo y auditoría de contraste",
      description:
        "Previsualiza diseños e interfaces bajo protanopía, deuteranopía, tritanopía y baja visión con reporte de contraste WCAG/APCA.",
      benefit: "Asegura legibilidad real para todas las personas.",
      cta: "Próximamente",
    },
    en: {
      name: "Accessibility & Vision Simulator",
      shortName: "Accessibility Simulator",
      tagline: "Colorblindness preview & contrast audit",
      description:
        "Preview layouts and graphics under protanopia, deuteranopia, tritanopia, and low vision paired with WCAG/APCA contrast checks.",
      benefit: "Verify real-world legibility for every viewer.",
      cta: "Coming soon",
    },
  },
  {
    slug: "pattern-dither-studio",
    aliases: ["dithering", "halftone", "patterns"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["SVG", "PNG", "Halftone", "Dither"],
    es: {
      name: "Patrones, Texturas y Dithering",
      shortName: "Patrones & Dithering",
      tagline: "Tramas repetibles, ruido y efecto retro",
      description:
        "Genera patrones seamless, grano de papel, mallas orgánicas y efectos halftone o dithering (Atkinson, Floyd-Steinberg).",
      benefit: "Fondos y texturas únicas sin licencias restrictivas.",
      cta: "Próximamente",
    },
    en: {
      name: "Patterns, Textures & Dithering",
      shortName: "Patterns & Dither",
      tagline: "Seamless patterns, grain & retro dither",
      description:
        "Generate seamless SVG patterns, paper textures, halftone screens, and classic Atkinson / Floyd-Steinberg dithering.",
      benefit: "Distinctive backgrounds and textures on demand.",
      cta: "Coming soon",
    },
  },
  {
    slug: "shadow-glass-studio",
    aliases: ["shadows", "glassmorphism", "css-effects"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["CSS", "Tailwind", "PNG"],
    es: {
      name: "Sombras y Glassmorphism",
      shortName: "Sombras & Glass",
      tagline: "Sombras multicapa y vidrio esmerilado",
      description:
        "Calibra sombras suaves físicamente realistas, superficies de vidrio esmerilado y bordes especulares con exportación a CSS y Tailwind.",
      benefit: "Profundidad visual elegante sin prueba y error manual.",
      cta: "Próximamente",
    },
    en: {
      name: "Shadow & Glassmorphism Studio",
      shortName: "Shadows & Glass",
      tagline: "Layered shadows & frosted glass surfaces",
      description:
        "Dial in physically smooth layered shadows, frosted glass surfaces, and specular borders with clean CSS and Tailwind export.",
      benefit: "Polished depth without manual trial and error.",
      cta: "Coming soon",
    },
  },
  {
    slug: "font-inspector-studio",
    aliases: ["font-studio", "woff2", "glyphs"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["TTF", "OTF", "WOFF2", "Variable"],
    es: {
      name: "Inspector y Optimizador de Fuentes",
      shortName: "Font Studio",
      tagline: "Glifos, ejes variables y compresión WOFF2",
      description:
        "Arrastra fuentes .ttf/.otf/.woff2 para explorar glifos, probar ejes variables, comprimir a WOFF2 y reducir subconjuntos de caracteres.",
      benefit: "Tipografía auditable y ligera para marca y web.",
      cta: "Próximamente",
    },
    en: {
      name: "Font Inspector & WOFF2 Studio",
      shortName: "Font Studio",
      tagline: "Glyphs, variable axes & WOFF2 subsetting",
      description:
        "Drop .ttf/.otf/.woff2 files to inspect glyphs, test variable font axes, compress to WOFF2, and subset unused characters.",
      benefit: "Auditable, ultra-light typography for brand and web.",
      cta: "Coming soon",
    },
  },
  {
    slug: "moodboard-brand-sheet",
    aliases: ["moodboard", "brand-sheet"],
    category: "design-social",
    audience: "designers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG HD", "PDF", "Paleta Auto"],
    es: {
      name: "Moodboards y Hojas de Marca",
      shortName: "Moodboards & Marca",
      tagline: "Tableros visuales con paleta extraída",
      description:
        "Arrastra de 6 a 10 imágenes de referencia, sintetiza automáticamente su paleta unificada y exporta una lámina lista para clientes.",
      benefit: "Propuestas de dirección de arte en minutos.",
      cta: "Próximamente",
    },
    en: {
      name: "Moodboard & Brand Sheet Builder",
      shortName: "Moodboards & Brand",
      tagline: "Visual boards with auto-extracted palettes",
      description:
        "Drop 6–10 reference images, automatically unify their color palette, and export a client-ready art direction sheet.",
      benefit: "Client-ready brand direction boards in minutes.",
      cta: "Coming soon",
    },
  },

  // =========================================================================
  // 06 // INGENIERÍA & WEB (DEVELOPERS)
  // =========================================================================
  {
    slug: "responsive-images",
    aliases: ["srcset", "responsive"],
    category: "design-social",
    audience: "developers",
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
    audience: "developers",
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
    slug: "og-social-cards",
    aliases: ["open-graph", "og-image", "social-card"],
    category: "design-social",
    audience: "developers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["1200×630", "PNG", "WebP", "Meta Tags"],
    es: {
      name: "Generador de Open Graph",
      shortName: "Open Graph Cards",
      tagline: "Tarjetas 1200×630 con vista previa de X y LinkedIn",
      description:
        "Diseña imágenes Open Graph para blogs, repositorios y lanzamientos con vista previa real de enlaces compartidos.",
      benefit: "Enlaces compartidos con presencia impecable en redes.",
      cta: "Próximamente",
    },
    en: {
      name: "Open Graph & Social Card Studio",
      shortName: "Open Graph Cards",
      tagline: "1200×630 cards with X & LinkedIn previews",
      description:
        "Generate clean Open Graph preview images for blogs, repos, and launches with live link-card previews.",
      benefit: "Shared links that stand out on every feed.",
      cta: "Coming soon",
    },
  },
  {
    slug: "code-snapshot-studio",
    aliases: ["code-snap", "carbon", "terminal-shot"],
    category: "design-social",
    audience: "developers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG 2×", "SVG", "Diff", "Terminal"],
    es: {
      name: "Embellecedor de Código y Terminal",
      shortName: "Capturas de Código",
      tagline: "Snippets, diffs y salidas de consola en HD",
      description:
        "Convierte bloques de código, comandos o git diffs en capturas nítidas con temas de sintaxis y marcos listos para documentación.",
      benefit: "Alternativa 100% local para blogs, READMEs y slides.",
      cta: "Próximamente",
    },
    en: {
      name: "Code & Terminal Snapshot Studio",
      shortName: "Code Snapshots",
      tagline: "Syntax-highlighted snippets & git diffs",
      description:
        "Turn code blocks, terminal output, or git diffs into crisp framed snapshots ready for docs, READMEs, and talks.",
      benefit: "100% local alternative for developer visuals.",
      cta: "Coming soon",
    },
  },
  {
    slug: "visual-diff-tool",
    aliases: ["visual-diff", "pixel-diff", "ui-diff"],
    category: "core",
    audience: "developers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["Slider", "Onion Skin", "Pixel Map"],
    es: {
      name: "Diferenciador Visual de Imágenes",
      shortName: "Visual Diff",
      tagline: "Compara píxel a píxel dos capturas de UI",
      description:
        "Contrasta el antes y después de un deploy o cambio de CSS con slider, modo cebolla y mapa de píxeles modificados.",
      benefit: "Detecta regresiones visuales al instante en PRs.",
      cta: "Próximamente",
    },
    en: {
      name: "Visual Pixel Diff Inspector",
      shortName: "Visual Diff",
      tagline: "Pixel-exact UI screenshot comparison",
      description:
        "Compare before/after deploy or CSS screenshots using split sliders, onion-skin overlays, and pixel diff heatmaps.",
      benefit: "Catch UI regressions instantly during code reviews.",
      cta: "Coming soon",
    },
  },
  {
    slug: "sprite-atlas-packer",
    aliases: ["spritesheet", "atlas-packer", "game-sprites"],
    category: "design-social",
    audience: "developers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["PNG Atlas", "JSON", "CSS"],
    es: {
      name: "Sprite Sheet & Atlas Packer",
      shortName: "Sprite Atlas Packer",
      tagline: "Empaqueta o corta hojas de sprites y coordenadas",
      description:
        "Combina múltiples iconos o frames en un solo sprite sheet con mapa JSON/CSS, o extrae cada frame de un atlas existente.",
      benefit: "Acelera juegos 2D, animaciones e interfaces ligeras.",
      cta: "Próximamente",
    },
    en: {
      name: "Sprite Sheet & Atlas Packer",
      shortName: "Sprite Atlas Packer",
      tagline: "Pack or slice sprite sheets with JSON/CSS",
      description:
        "Pack multiple icons or animation frames into one optimized sprite atlas with JSON/CSS maps, or slice existing sheets apart.",
      benefit: "Streamlines 2D games, animations, and web sprites.",
      cta: "Coming soon",
    },
  },
  {
    slug: "base64-svg-inspector",
    aliases: ["base64", "data-uri", "svg-to-png"],
    category: "privacy-compression",
    audience: "developers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["Data URI", "SVG", "PNG 1×–3×"],
    es: {
      name: "Base64 e Inspector SVG",
      shortName: "Base64 & SVG",
      tagline: "Codifica Data URIs y renderiza SVG pegado",
      description:
        "Convierte imágenes o fuentes a Base64/Data URI, previsualiza código SVG pegado al vuelo y exporta a PNG en 1×, 2× y 3×.",
      benefit: "Utilidad diaria indispensable para frontend y emails.",
      cta: "Próximamente",
    },
    en: {
      name: "Base64 & Inline SVG Inspector",
      shortName: "Base64 & SVG",
      tagline: "Encode Data URIs & preview pasted SVG code",
      description:
        "Encode images or fonts to Base64 Data URIs, preview raw SVG markup live, and rasterize to crisp 1×/2×/3× PNGs.",
      benefit: "Everyday utility for frontend and HTML email workflows.",
      cta: "Coming soon",
    },
  },
  {
    slug: "placeholder-avatar-gen",
    aliases: ["placeholder", "identicon", "mock-images"],
    category: "design-social",
    audience: "developers",
    comingSoon: true,
    executionBadge: { es: "Próximamente", en: "Coming soon" },
    formats: ["SVG", "PNG", "WebP", "Seed"],
    es: {
      name: "Generador de Placeholders y Avatares",
      shortName: "Placeholders & Avatares",
      tagline: "Imágenes de prueba y avatares geométricos",
      description:
        "Crea placeholders con dimensiones exactas y avatares geométricos deterministas para prototipos, seeds y pruebas de UI.",
      benefit: "Activos de prueba limpios sin depender de URLs externas.",
      cta: "Próximamente",
    },
    en: {
      name: "Placeholder & Avatar Generator",
      shortName: "Placeholders & Avatars",
      tagline: "Exact-size mocks & deterministic avatars",
      description:
        "Generate exact-dimension placeholder graphics and deterministic geometric avatars for prototypes, seeds, and UI tests.",
      benefit: "Clean mock assets with zero external URL dependencies.",
      cta: "Coming soon",
    },
  },
];
