"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  ShieldCheck,
  Cpu,
  Sparkles,
  WifiOff,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  LayoutGrid,
} from "lucide-react";

interface FaqSectionProps {
  dict?: any;
  lang?: string;
}

type FaqCategory = "all" | "suite" | "privacy" | "ai" | "performance";

interface FaqEntry {
  id: string;
  number: string;
  category: Exclude<FaqCategory, "all">;
  tagEs: string;
  tagEn: string;
  qEs: string;
  qEn: string;
  aEs: string[];
  aEn: string[];
  highlightEs: string;
  highlightEn: string;
}

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "free-commercial",
    number: "01",
    category: "privacy",
    tagEs: "GRATIS // USO COMERCIAL",
    tagEn: "FREE // COMMERCIAL USE",
    qEs: "¿ClearCut Studio es realmente gratis y puedo usar los resultados comercialmente?",
    qEn: "Is ClearCut Studio truly free, and can I use exports commercially?",
    aEs: [
      "Sí. Todas las herramientas locales —eliminador de fondos con IA, optimizador AVIF/WebP/MozJPEG, limpiador EXIF, mockups, favicons y marcas de agua— son 100% gratuitas, sin registro, sin anuncios intrusivos y sin muros de pago.",
      "Todo lo que exportas conserva tu autoría completa y sale sin marcas de agua, listo para e-commerce, clientes o proyectos comerciales. Podemos mantenerlo así porque el procesamiento ocurre en tu navegador (eliminando costos de servidores GPU) junto con el apoyo voluntario de la comunidad.",
    ],
    aEn: [
      "Yes. Every local utility—AI background remover, AVIF/WebP/MozJPEG optimizer, EXIF stripper, mockups, favicons, and batch watermarker—is 100% free with no signup, intrusive ads, or paywalls.",
      "Your exports remain fully yours with zero watermarks, ready for e-commerce, client work, and production sites. Running workloads locally eliminates expensive GPU server bills, allowing voluntary community support to sustain the suite.",
    ],
    highlightEs: "Sin registro · Sin marcas de agua · Uso comercial libre",
    highlightEn: "No signup · No watermarks · Commercial-ready exports",
  },
  {
    id: "privacy-zero-upload",
    number: "02",
    category: "privacy",
    tagEs: "PRIVACIDAD // 0 BYTES",
    tagEn: "PRIVACY // 0 BYTES",
    qEs: "¿Mis fotografías o archivos se suben a algún servidor?",
    qEn: "Are my photos or files ever uploaded to a server?",
    aEs: [
      "En todas las herramientas locales, nunca. El recorte neuronal, la compresión WebAssembly y el borrado de metadatos EXIF se ejecutan íntegramente en la memoria RAM de tu navegador; puedes comprobarlo en tiempo real abriendo DevTools → Network (0 B enviados).",
      "La única excepción es Prompt Studio si eliges usar modelos generativos en la nube con tu propia API key: en ese caso las solicitudes se envían al proveedor que selecciones (como Gemini, OpenAI, Grok o Fal.ai) y ClearCut Studio no guarda tus prompts ni tus imágenes.",
    ],
    aEn: [
      "Never in any local tool. Neural cutouts, WebAssembly compression, and EXIF stripping execute strictly inside your browser's local RAM—verifiable live in DevTools → Network (0 B uploaded).",
      "The sole exception is Prompt Studio when you explicitly run cloud generative models using your own API key: requests go to your chosen provider (such as Gemini, OpenAI, Grok, or Fal.ai), and ClearCut Studio never stores your prompts or images.",
    ],
    highlightEs: "0 B subidos en herramientas locales · Verificable en DevTools",
    highlightEn: "0 B uploaded in local tools · Verifiable in DevTools",
  },
  {
    id: "first-load-offline",
    number: "03",
    category: "performance",
    tagEs: "CACHÉ WASM // OFFLINE",
    tagEn: "WASM CACHE // OFFLINE",
    qEs: "¿Por qué la primera ejecución con IA tarda unos segundos y funciona sin internet?",
    qEn: "Why does the first AI run take a few seconds, and does it work offline?",
    aEs: [
      "La primera vez que usas el Eliminador de Fondos con IA, tu navegador descarga el modelo neuronal ONNX/WebAssembly y lo almacena en su caché local. Esa descarga ocurre una sola vez; a partir de la segunda imagen, el motor arranca casi al instante.",
      "Gracias a esa arquitectura local, si pierdes la conexión a internet después de cargar la aplicación, las herramientas locales siguen funcionando sin interrupciones para recortar, optimizar y exportar tus archivos.",
    ],
    aEn: [
      "The first time you run the AI Background Remover, your browser downloads the ONNX/WebAssembly neural model into local storage. That happens only once—subsequent edits start almost instantaneously.",
      "Because the runtime lives in your browser cache, if you lose internet access after the app loads, every local tool continues working seamlessly to edit, compress, and export your files.",
    ],
    highlightEs: "Descarga única en caché · Operación 100% offline",
    highlightEn: "One-time cached download · Works 100% offline",
  },
  {
    id: "limits-formats",
    number: "04",
    category: "performance",
    tagEs: "FORMATOS // SIN CUOTAS",
    tagEn: "FORMATS // NO QUOTAS",
    qEs: "¿Existen límites de cantidad o tamaño, y qué formatos puedo exportar?",
    qEn: "Are there file count or size limits, and which formats are supported?",
    aEs: [
      "No existen cuotas diarias, créditos ni colas de espera. Como el procesamiento corre en hilos paralelos (Web Workers) dentro de tu equipo, tu único límite práctico es la memoria RAM disponible en tu computadora.",
      "Puedes trabajar y exportar en PNG (con transparencia alfa), AVIF (libavif 10-bit), WebP (libwebp) y JPEG progresivo (MozJPEG), conservando la resolución original o calibrando compresión y tamaño en bytes en vivo.",
    ],
    aEn: [
      "There are no daily caps, credit systems, or server queues. Because workloads run off-thread in local Web Workers, your only practical ceiling is your computer's available RAM.",
      "You can import and export PNG (with alpha transparency), AVIF (10-bit libavif), WebP (libwebp), and progressive JPEG (MozJPEG)—keeping full resolution or dialing in byte-level compression live.",
    ],
    highlightEs: "Sin cuotas ni colas · PNG · AVIF · WebP · MozJPEG",
    highlightEn: "No quotas or queues · PNG · AVIF · WebP · MozJPEG",
  },
  {
    id: "devices-mobile",
    number: "05",
    category: "performance",
    tagEs: "DISPOSITIVOS // PC Y MÓVIL",
    tagEn: "DEVICES // DESKTOP & MOBILE",
    qEs: "¿Funciona igual en celular o tablet que en computadora?",
    qEn: "Does it work the same on phones and tablets as on desktop?",
    aEs: [
      "Las utilidades ligeras —limpiador EXIF, extractor de gradientes, encuadre de proporciones, favicons y compresión estándar— funcionan con fluidez tanto en móvil como en escritorio.",
      "Para el Eliminador de Fondos con IA en fotos de alta resolución o lotes grandes, recomendamos usar PC o Mac: los navegadores móviles aplican límites estrictos de memoria por pestaña y pueden cerrarla durante inferencias neuronales pesadas.",
    ],
    aEn: [
      "Lightweight utilities—EXIF stripper, gradient extractor, aspect-ratio fitter, favicon generator, and standard compression—run smoothly on both mobile and desktop browsers.",
      "For high-resolution AI background removal or large batches, we recommend a PC or Mac: mobile browsers enforce strict per-tab RAM limits and may terminate the tab during heavy neural inference.",
    ],
    highlightEs: "Óptimo en PC / Mac · Utilidades ligeras listas en móvil",
    highlightEn: "Best on PC / Mac · Lightweight tools mobile-ready",
  },
  {
    id: "byok-prompt-studio",
    number: "06",
    category: "ai",
    tagEs: "PROMPT STUDIO // BYOK",
    tagEn: "PROMPT STUDIO // BYOK",
    qEs: "¿Cómo funciona Prompt Studio (BYOK) y por qué conviene más que una suscripción?",
    qEn: "How does Prompt Studio (BYOK) work, and why is it better than a subscription?",
    aEs: [
      "BYOK (Bring Your Own Key) te permite usar Prompt Studio —generación de imágenes por lotes, video, audio, edición y exportación a ZIP o Google Drive— conectando tus propias API keys de proveedores como Gemini, OpenAI (ChatGPT), Grok, Flux o Fal.ai.",
      "Frente a una suscripción mensual tradicional tienes dos ventajas claras: (1) pagas fracciones de centavo directo al proveedor solo por tu consumo real, con 0% de sobreprecio intermediario, y (2) las tareas generativas pesadas corren en GPUs especializadas en la nube sin recalentar tu equipo.",
    ],
    aEn: [
      "BYOK (Bring Your Own Key) lets you run Prompt Studio—batch image streaming, video, audio, editing, and ZIP or Google Drive export—using your own API keys from providers like Gemini, OpenAI (ChatGPT), Grok, Flux, or Fal.ai.",
      "Compared to traditional subscriptions, you get two direct advantages: (1) you pay fractions of a cent directly to the provider for exact usage with 0% middleman markup, and (2) heavy generative workloads run on cloud GPUs without overheating your machine.",
    ],
    highlightEs: "Pago directo por uso · 0% sobreprecio · Sin bloqueos locales",
    highlightEn: "Direct pay-as-you-go · 0% markup · Zero local freezes",
  },
  {
    id: "byok-vault-security",
    number: "07",
    category: "ai",
    tagEs: "SEGURIDAD // BÓVEDA CIFRADA",
    tagEn: "SECURITY // ENCRYPTED VAULT",
    qEs: "¿Es seguro ingresar mis API keys en ClearCut Studio?",
    qEn: "Is it safe to enter my API keys in ClearCut Studio?",
    aEs: [
      "Sí. Tus llaves API nunca se almacenan en bases de datos de ClearCut Studio ni en texto plano en la nube. Si eliges guardarlas para mayor comodidad, se cifran localmente en tu navegador mediante una bóveda AES-256-GCM + PBKDF2.",
      "Puedes borrar o rotar tu bóveda local con un clic en cualquier momento, y además cada proveedor (Google AI Studio, OpenAI, etc.) te permite configurar topes de gasto mensuales directamente en tu cuenta para tener control total.",
    ],
    aEn: [
      "Yes. Your API keys are never stored in any ClearCut Studio database or in remote plaintext. If you choose to save them for convenience, they are encrypted locally inside your browser using an AES-256-GCM + PBKDF2 vault.",
      "You can wipe or rotate your local vault in one click at any time, and every provider (Google AI Studio, OpenAI, etc.) lets you set hard monthly spending caps directly on your account.",
    ],
    highlightEs: "Cifrado local AES-256-GCM + PBKDF2 · Sin base de datos remota",
    highlightEn: "Local AES-256-GCM + PBKDF2 vault · Zero remote storage",
  },
  {
    id: "optional-credits-subscription",
    number: "08",
    category: "ai",
    tagEs: "CRÉDITOS Y PRO // EXPERIMENTAL · OPCIONAL",
    tagEn: "CREDITS & PRO // EXPERIMENTAL · OPTIONAL",
    qEs: "¿Es obligatorio pagar una suscripción o comprar créditos para usar Prompt Studio?",
    qEn: "Do I have to pay for a subscription or buy credits to use Prompt Studio?",
    aEs: [
      "No, en absoluto. Todas las herramientas locales de ClearCut Studio son 100% gratuitas para siempre, y Prompt Studio también sigue siendo completamente gratis en modo BYOK si prefieres conectar tu propia API key sin intermediarios.",
      "El nuevo sistema de paquetes de créditos prepago y la suscripción opcional ClearCut Pro se encuentran actualmente en fase experimental (con compras pausadas hasta su activación completa) y existen únicamente como una alternativa cómoda para quienes no desean sacar sus propias API keys o no saben cómo configurarlas en cada proveedor de IA.",
    ],
    aEn: [
      "Not at all. Every local tool in ClearCut Studio is 100% free forever, and Prompt Studio also remains completely free in BYOK mode if you prefer connecting your own API keys directly.",
      "The new prepaid credit packs and optional ClearCut Pro subscription are currently in experimental preview (with purchases paused until full rollout) and exist solely as a convenient alternative for users who prefer not to obtain or configure their own API keys across multiple AI providers.",
    ],
    highlightEs: "100% opcional · Fase experimental · BYOK sigue siendo gratis",
    highlightEn: "100% optional · Experimental preview · BYOK stays free",
  },
  {
    id: "full-suite-disciplines",
    number: "09",
    category: "suite",
    tagEs: "ESTUDIO // 6 DISCIPLINAS",
    tagEn: "STUDIO // 6 DISCIPLINES",
    qEs: "¿Qué herramientas ofrece ClearCut Studio más allá de editar imágenes?",
    qEn: "What tools does ClearCut Studio offer beyond image editing?",
    aEs: [
      "ClearCut Studio evoluciona como un estudio local completo organizado en seis disciplinas dentro de un mismo dominio (ccut.app): Uso Diario & Privacidad, Academia & Documentos, Comercio & Redes, Cuarto Oscuro & Medios, Taller de Diseño e Ingeniería & Web.",
      "Hoy ya cuentas con 7 herramientas de producción activas (recorte IA, compresión AVIF/WebP/MozJPEG, limpieza EXIF, encuadre 3D, degradados CSS, favicons PWA y Prompt Studio BYOK) y 50 módulos en expansión que abarcan PDF privado, escáner de documentos, OCR local, foto de pasaporte, video corto, audio, vectorización SVG y utilidades técnicas.",
    ],
    aEn: [
      "ClearCut Studio is built as a unified local studio spanning six disciplines on a single domain (ccut.app): Everyday & Privacy, Study & Documents, Commerce & Social, Darkroom & Media, Design Atelier, and Engineering & Web.",
      "Today 7 production tools are live (AI cutouts, AVIF/WebP/MozJPEG compression, EXIF sanitization, 3D framing, CSS gradients, PWA favicons, and BYOK Prompt Studio) alongside 50 Studio Lab modules expanding into private PDFs, document scanning, local OCR, ID photos, short video, audio, SVG vectorization, and developer utilities.",
    ],
    highlightEs: "Imágenes · Documentos · Medios · Diseño · Ingeniería",
    highlightEn: "Images · Documents · Media · Design · Engineering",
  },
  {
    id: "studio-lab-releases",
    number: "10",
    category: "suite",
    tagEs: "STUDIO LAB // HOJA DE RUTA",
    tagEn: "STUDIO LAB // ROADMAP",
    qEs: "¿Cómo se lanzan las herramientas de Studio Lab y cómo puedo sugerir una?",
    qEn: "How are Studio Lab tools released, and can I request a new one?",
    aEs: [
      "Cada módulo listado en Studio Lab pasa por pruebas internas de rendimiento en WebAssembly, compatibilidad móvil/PWA y auditoría de cero subidas (0 B) antes de activarse públicamente en el catálogo.",
      "Los lanzamientos son progresivos y gratuitos para todos los usuarios. Si necesitas una utilidad específica para tu flujo de estudio, negocio o desarrollo, puedes proponerla o votar prioridades directamente en las discusiones del proyecto en GitHub.",
    ],
    aEn: [
      "Every module queued in Studio Lab goes through internal WebAssembly performance testing, mobile/PWA QA, and a zero-upload (0 B) network audit before being activated publicly.",
      "Releases ship progressively and remain free for everyone. If you need a specific local utility for study, business, photography, or engineering, you can propose or upvote priorities in our GitHub Discussions.",
    ],
    highlightEs: "Lanzamientos progresivos · Auditoría 0 B antes de publicar",
    highlightEn: "Progressive releases · 0 B privacy audit before launch",
  },
  {
    id: "chained-local-workflows",
    number: "11",
    category: "suite",
    tagEs: "FLUJOS // MISMA PWA",
    tagEn: "WORKFLOWS // SINGLE PWA",
    qEs: "¿Por qué todas las disciplinas viven en el mismo dominio y PWA?",
    qEn: "Why do all disciplines live on one domain and a single PWA?",
    aEs: [
      "Al reunir toda la suite bajo un solo origen (ccut.app), tu navegador comparte la caché offline de modelos WebAssembly, mantiene tu bóveda cifrada en un solo lugar y te permite instalar ClearCut Studio como una única aplicación en escritorio o celular.",
      "Además, puedes encadenar varias herramientas en segundos —por ejemplo, quitar un fondo, ajustar proporciones para catálogo, limpiar metadatos EXIF y comprimir a AVIF/WebP— sin subir ni perder calidad en plataformas intermedias.",
    ],
    aEn: [
      "Hosting the entire suite under a single origin (ccut.app) lets your browser share cached WebAssembly models offline, keep your encrypted vault unified, and install ClearCut Studio as one lightweight app on desktop or mobile.",
      "It also lets you chain tools seamlessly—such as removing a background, fitting social or catalog ratios, stripping EXIF metadata, and compressing to AVIF/WebP—without uploading files across disconnected websites.",
    ],
    highlightEs: "Una sola PWA instalable · Caché compartida · Flujos encadenados",
    highlightEn: "One installable PWA · Shared cache · Seamless tool chaining",
  },
];

export function FaqSection({ lang = "en" }: FaqSectionProps) {
  const isEs = lang === "es";
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [openIds, setOpenIds] = useState<string[]>(["free-commercial"]);

  const categories: { id: FaqCategory; label: string; icon: typeof Layers; count: number }[] = [
    {
      id: "all",
      label: isEs ? "Todas" : "All",
      icon: Layers,
      count: FAQ_ENTRIES.length,
    },
    {
      id: "suite",
      label: isEs ? "Estudio & Suite" : "Suite & Tools",
      icon: LayoutGrid,
      count: FAQ_ENTRIES.filter((f) => f.category === "suite").length,
    },
    {
      id: "privacy",
      label: isEs ? "Privacidad" : "Privacy",
      icon: ShieldCheck,
      count: FAQ_ENTRIES.filter((f) => f.category === "privacy").length,
    },
    {
      id: "performance",
      label: isEs ? "Motor local" : "Local engine",
      icon: Cpu,
      count: FAQ_ENTRIES.filter((f) => f.category === "performance").length,
    },
    {
      id: "ai",
      label: isEs ? "IA & BYOK" : "AI & BYOK",
      icon: Sparkles,
      count: FAQ_ENTRIES.filter((f) => f.category === "ai").length,
    },
  ];

  const visibleFaqs =
    activeCategory === "all"
      ? FAQ_ENTRIES
      : FAQ_ENTRIES.filter((entry) => entry.category === activeCategory);

  const allVisibleOpen =
    visibleFaqs.length > 0 && visibleFaqs.every((entry) => openIds.includes(entry.id));

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      setOpenIds((prev) => prev.filter((id) => !visibleFaqs.some((f) => f.id === id)));
    } else {
      const merged = new Set([...openIds, ...visibleFaqs.map((f) => f.id)]);
      setOpenIds(Array.from(merged));
    }
  };

  const handleSelectCategory = (cat: FaqCategory) => {
    setActiveCategory(cat);
    const nextVisible =
      cat === "all" ? FAQ_ENTRIES : FAQ_ENTRIES.filter((entry) => entry.category === cat);
    if (nextVisible.length > 0 && !nextVisible.some((f) => openIds.includes(f.id))) {
      setOpenIds((prev) => [...prev, nextVisible[0].id]);
    }
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background studio-grid border-b border-border relative"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary font-semibold mb-3">
                {isEs ? "07 // MANUAL TÉCNICO & FAQ" : "07 // TECHNICAL MANUAL & FAQ"}
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold font-heading text-foreground tracking-tight leading-[1.06] mb-4">
                {isEs ? "Preguntas frecuentes" : "Frequently asked questions"}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground font-accent leading-relaxed max-w-md">
                {isEs
                  ? "Respuestas directas y verificables sobre privacidad local, formatos, operación offline y seguridad BYOK."
                  : "Direct, verifiable answers on local privacy, formats, offline operation, and BYOK key security."}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={isEs ? "Filtrar preguntas por tema" : "Filter questions by topic"}
            >
              {categories.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold transition-all cursor-pointer border ${
                      active
                        ? "bg-foreground text-background border-foreground shadow-sm"
                        : "bg-card text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{cat.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                        active
                          ? "bg-white/15 text-background"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {String(cat.count).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Darkroom Quick-Spec Telemetry Card */}
            <div className="rounded-2xl bg-darkroom text-darkroom-foreground border border-white/10 p-5 shadow-[0_24px_60px_-30px_rgba(12,14,18,0.65)] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-[11px]">
                <span className="inline-flex items-center gap-2 text-slate-300 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>{isEs ? "RESUMEN VERIFICABLE" : "VERIFIABLE SPECS"}</span>
                </span>
                <span className="text-emerald-400 font-semibold">LOCAL-FIRST</span>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400">{isEs ? "MODELO DE PRECIO" : "PRICING MODEL"}</span>
                  <span className="text-white font-semibold">
                    {isEs ? "100% GRATIS · 0 ANUNCIOS" : "100% FREE · 0 ADS"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400">{isEs ? "RED EN PROCESO" : "PROCESSING UPLOAD"}</span>
                  <span className="text-emerald-400 font-semibold">0 B // CLIENT RAM</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-400 inline-flex items-center gap-1.5">
                    <WifiOff className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    <span>{isEs ? "MODO OFFLINE" : "OFFLINE MODE"}</span>
                  </span>
                  <span className="text-slate-200">WASM CACHE READY</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/${lang}/privacy`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
                >
                  <span>{isEs ? "Arquitectura de privacidad" : "Privacy architecture"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                </Link>
                <Link
                  href={`/${lang}/pricing`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
                >
                  <span>{isEs ? "Modelo gratuito" : "Free model"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Swiss Hairline Technical FAQ Ledger */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-card shadow-[0_24px_60px_-36px_rgba(12,14,18,0.18)] overflow-hidden">
              {/* Ledger Top Bar */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 bg-muted/45 border-b border-border font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>
                  {isEs
                    ? `ÍNDICE // ${String(visibleFaqs.length).padStart(2, "0")} ENTRADAS`
                    : `INDEX // ${String(visibleFaqs.length).padStart(2, "0")} ENTRIES`}
                </span>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="text-foreground hover:text-primary font-semibold transition-colors cursor-pointer"
                >
                  {allVisibleOpen
                    ? isEs
                      ? "Contraer todo"
                      : "Collapse all"
                    : isEs
                      ? "Expandir todo"
                      : "Expand all"}
                </button>
              </div>

              {/* Accordion Entries */}
              <div className="divide-y divide-border">
                {visibleFaqs.map((faq) => {
                  const isOpen = openIds.includes(faq.id);
                  const question = isEs ? faq.qEs : faq.qEn;
                  const paragraphs = isEs ? faq.aEs : faq.aEn;
                  const tag = isEs ? faq.tagEs : faq.tagEn;
                  const highlight = isEs ? faq.highlightEs : faq.highlightEn;
                  const panelId = `faq-panel-${faq.id}`;
                  const buttonId = `faq-trigger-${faq.id}`;

                  return (
                    <div
                      key={faq.id}
                      className={`relative transition-colors duration-200 ${
                        isOpen ? "bg-muted/30" : "hover:bg-muted/20"
                      }`}
                    >
                      {/* Active Cobalt Left Rail */}
                      <span
                        className={`absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-200 ${
                          isOpen ? "bg-primary opacity-100" : "opacity-0"
                        }`}
                        aria-hidden="true"
                      />

                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(faq.id)}
                          className="w-full text-left px-5 sm:px-7 py-5 sm:py-6 flex items-start gap-4 sm:gap-5 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                        >
                          {/* Architectural Index Numeral */}
                          <span
                            className={`font-mono text-xs sm:text-sm font-bold tabular-nums pt-1 shrink-0 transition-colors ${
                              isOpen
                                ? "text-primary"
                                : "text-muted-foreground/70 group-hover:text-foreground"
                            }`}
                          >
                            {faq.number}
                          </span>

                          {/* Question + Micro-Tag */}
                          <div className="flex-1 min-w-0 pr-2">
                            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-1.5">
                              {tag}
                            </span>
                            <span
                              className={`block text-base sm:text-lg font-bold font-heading leading-snug transition-colors ${
                                isOpen
                                  ? "text-foreground"
                                  : "text-foreground group-hover:text-primary"
                              }`}
                            >
                              {question}
                            </span>
                          </div>

                          {/* Tactile Hardware +/- Toggle Circle */}
                          <span
                            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-all duration-200 ${
                              isOpen
                                ? "bg-primary border-primary text-white rotate-45 shadow-[0_6px_16px_-6px_rgba(30,64,255,0.75)]"
                                : "bg-background border-border text-foreground group-hover:border-primary/50 group-hover:text-primary"
                            }`}
                            aria-hidden="true"
                          >
                            <Plus className="w-4 h-4" />
                          </span>
                        </button>
                      </h3>

                      {/* Smooth CSS Grid Accordion Content */}
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 sm:px-7 pb-6 sm:pl-[4.25rem] sm:pr-12 space-y-3.5">
                            <div className="space-y-2.5 text-sm sm:text-[15px] text-muted-foreground font-accent leading-relaxed">
                              {paragraphs.map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                              ))}
                            </div>

                            <div className="pt-1">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-600/20 text-emerald-800 font-mono text-[11px] font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                                <span>{highlight}</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
