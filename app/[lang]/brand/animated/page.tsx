import Link from "next/link";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { AnimatedLogosGallery } from "@/components/studio/animated-logos-showcase";
import { getDictionary, Locale } from "@/lib/dictionaries";
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  XCircle,
  Layers,
  MonitorPlay,
  FileCode2,
  Rocket,
  Mail,
  Newspaper,
  Cpu,
  Gauge,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs
      ? "Logotipos Animados SVG — ClearCut Studio Brand"
      : "Animated SVG Logos — ClearCut Studio Brand",
    description: isEs
      ? "Explora y descarga los 36 logotipos animados nativos en SVG (sin JavaScript) de ClearCut Studio y sus 5 disciplinas: Photo, Docs, Media, Design y Dev."
      : "Explore and download all 36 native zero-JavaScript animated SVG logos for ClearCut Studio and its 5 disciplines: Photo, Docs, Media, Design, and Dev.",
    alternates: {
      canonical: `https://ccut.app/${lang}/brand/animated`,
      languages: {
        es: "https://ccut.app/es/brand/animated",
        en: "https://ccut.app/en/brand/animated",
      },
    },
  };
}

export default async function AnimatedBrandPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const isEs = lang === "es";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header dict={dict} lang={lang} />

      <main className="flex-1 pt-28 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Breadcrumb & Hero */}
          <div className="space-y-4">
            <Link
              href={`/${lang}/brand`}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isEs
                  ? "Volver al Sistema de Marca"
                  : "Back to Brand System"}
              </span>
            </Link>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isEs
                    ? "IDENTIDAD EN MOVIMIENTO · 36 SVGS NATIVOS"
                    : "MOTION IDENTITY · 36 NATIVE SVGS"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-foreground">
                {isEs
                  ? "Logotipos Animados de ClearCut"
                  : "ClearCut Animated Logomarks"}
              </h1>

              <p className="text-base text-muted-foreground font-accent max-w-3xl leading-relaxed">
                {isEs
                  ? "Animaciones vectoriales 100% autocontenidas dentro de cada archivo SVG (CSS + SMIL, cero JavaScript). Alterna entre ClearCut Studio y las 5 disciplinas para inspeccionar sus 6 variantes oficiales, repetir cada animación o descargar toda la carpeta en un solo archivo ZIP."
                  : "100% self-contained vector animations embedded directly inside each SVG file (CSS + SMIL, zero JavaScript). Switch between ClearCut Studio and all 5 disciplines to inspect their 6 official variants, replay animations, or download the entire folder as a single ZIP archive."}
              </p>
            </div>
          </div>

          {/* Interactive 36-SVG Gallery */}
          <AnimatedLogosGallery lang={lang} />

          {/* 01 // WHY MOTION IDENTITY EXISTS */}
          <section className="pt-6 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs
                  ? "01 // POR QUÉ LOGOTIPOS ANIMADOS EN SVG NATIVO"
                  : "01 // WHY NATIVE ANIMATED SVG LOGOS"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs
                  ? "Movimiento con propósito técnico, cero peso muerto."
                  : "Purpose-built motion with zero runtime bloat."}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {(isEs
                ? [
                    {
                      icon: Cpu,
                      code: "01 // ZERO-JS",
                      title: "Sin librerías ni reproductores",
                      desc: "Toda la animación vive dentro del propio archivo .svg usando CSS y SMIL nativos. No requiere Lottie, After Effects players ni JavaScript para reproducirse.",
                    },
                    {
                      icon: Sparkles,
                      code: "02 // SEMÁNTICA",
                      title: "Cada gesto refleja la herramienta",
                      desc: "No son transiciones genéricas: la brocha pinta, el lente enfoca con flash, el escáner barre el documento, el carrete enciende el Play, la plumilla traza la curva y el terminal compila </>.",
                    },
                    {
                      icon: Gauge,
                      code: "03 // ESCALA INFINITA",
                      title: "Menos de 7 KB y nitidez 8K",
                      desc: "A diferencia de un GIF o MP4 pesado, cada archivo pesa apenas unos kilobytes y se mantiene nítido desde 32 px en una app móvil hasta pantallas de auditorio.",
                    },
                  ]
                : [
                    {
                      icon: Cpu,
                      code: "01 // ZERO-JS",
                      title: "No players or runtime bundles",
                      desc: "Every animation lives directly inside the .svg file using native CSS and SMIL—zero Lottie runtimes, zero video players, and zero JavaScript dependencies.",
                    },
                    {
                      icon: Sparkles,
                      code: "02 // SEMANTICS",
                      title: "Motion mirrors the craft",
                      desc: "Nothing is decorative filler: the brush paints, the lens flashes, the scanner sweeps the sheet, film sprockets trigger Play, the nib draws the Bézier arc, and the terminal compiles </>.",
                    },
                    {
                      icon: Gauge,
                      code: "03 // INFINITE SCALE",
                      title: "Under 7 KB, crisp up to 8K",
                      desc: "Unlike heavy GIFs or MP4 clips, each file weighs only a few kilobytes while staying razor-sharp from 32 px mobile viewports to keynote stage screens.",
                    },
                  ]
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.code}
                    className="rounded-3xl border border-border bg-card p-6 space-y-3 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        {item.code}
                      </span>
                      <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-accent leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 02 // REAL-WORLD USE CASES & CASE STUDIES */}
          <section className="space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs
                  ? "02 // CASOS DE USO Y ESCENARIOS DE APLICACIÓN"
                  : "02 // REAL-WORLD USE CASES & SCENARIOS"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs
                  ? "Dónde brillan los logotipos animados (y cuál variante elegir)."
                  : "Where animated logomarks belong (and which variant to pick)."}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(isEs
                ? [
                    {
                      icon: Rocket,
                      badge: "Isotipo Color / Darkroom",
                      title: "Pantallas de carga y Splash PWA",
                      desc: "Ideal al abrir herramientas con motores locales pesados (WebAssembly / ONNX): la animación de 3 segundos acompaña el arranque sin sentirse como una espera vacía.",
                    },
                    {
                      icon: MonitorPlay,
                      badge: "Principal Darkroom / Mono Blanco",
                      title: "Keynotes, Demos y Videos de Producto",
                      desc: "Úsalos en aperturas o cierres de lanzamientos, tutoriales de YouTube y presentaciones sobre fondos oscuros (#0C0E12) para dar presencia de estudio.",
                    },
                    {
                      icon: FileCode2,
                      badge: "Principal Claro / Darkroom",
                      title: "GitHub READMEs y Documentación",
                      desc: "Los navegadores reproducen SVGs animados de forma nativa en páginas de documentación, changelogs y portales para desarrolladores sin depender de GIFs pixelados.",
                    },
                    {
                      icon: Newspaper,
                      badge: "Principal Claro / Mono Negro",
                      title: "Prensa, Reseñas y Partners",
                      desc: "Permite que medios digitales, blogs de tecnología y showcases de partners presenten ClearCut Studio o una disciplina concreta (Photo, Docs, Media, Design, Dev).",
                    },
                    {
                      icon: Layers,
                      badge: "Isotipo por Disciplina",
                      title: "Transiciones entre Módulos",
                      desc: "Al cambiar de contexto dentro de ccut.app (por ejemplo, de Photo a Docs o Dev), el isotipo animado refuerza visualmente en qué disciplina estás trabajando.",
                    },
                    {
                      icon: Mail,
                      badge: "Principal Claro · Degradación segura",
                      title: "Onboarding y Bienvenidas Web",
                      desc: "Perfecto para pantallas de bienvenida al crear una cuenta opcional o estrenar funciones nuevas; si el dispositivo reduce animaciones, conserva el trazo final limpio.",
                    },
                  ]
                : [
                    {
                      icon: Rocket,
                      badge: "Color / Darkroom Isotype",
                      title: "PWA Splash & Loading States",
                      desc: "Ideal when initializing local WebAssembly / ONNX engines: the ~3-second choreography turns startup initialization into an intentional studio moment.",
                    },
                    {
                      icon: MonitorPlay,
                      badge: "Darkroom / Mono White",
                      title: "Keynotes, Demos & Product Videos",
                      desc: "Drop into launch intros, YouTube walkthroughs, and darkroom decks (#0C0E12) for crisp, broadcast-ready motion identity.",
                    },
                    {
                      icon: FileCode2,
                      badge: "Light / Darkroom Full",
                      title: "GitHub READMEs & Docs Portals",
                      desc: "Renders natively inside modern browsers, changelogs, and developer documentation without bloated, dithered GIFs.",
                    },
                    {
                      icon: Newspaper,
                      badge: "Light / Mono Black",
                      title: "Press Kits, Reviews & Partners",
                      desc: "Lets tech publications, video reviewers, and integration partners feature ClearCut Studio or a dedicated discipline (Photo, Docs, Media, Design, Dev).",
                    },
                    {
                      icon: Layers,
                      badge: "Discipline Isotypes",
                      title: "Cross-Discipline Transitions",
                      desc: "When switching workspaces across ccut.app (e.g., Photo → Docs → Dev), each discipline's animated mark immediately signals the active craft.",
                    },
                    {
                      icon: Mail,
                      badge: "Light Full · Graceful fallback",
                      title: "Onboarding & Feature Launches",
                      desc: "Great for welcome screens and release spotlights—and if a viewer's environment pauses animations, the vector cleanly rests on the finished mark.",
                    },
                  ]
              ).map((uc) => {
                const Icon = uc.icon;
                return (
                  <div
                    key={uc.title}
                    className="rounded-2xl border border-border bg-card p-5 flex flex-col justify-between gap-4 shadow-2xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-8 h-8 rounded-xl bg-muted text-foreground flex items-center justify-center">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-primary/8 text-primary border border-primary/15">
                          {uc.badge}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-base text-foreground">
                        {uc.title}
                      </h3>
                      <p className="text-xs text-muted-foreground font-accent leading-relaxed">
                        {uc.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 03 // INTEGRATION SNIPPETS */}
          <section className="space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs
                  ? "03 // CÓMO INTEGRARLOS EN SEGUNDOS"
                  : "03 // QUICK INTEGRATION"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs
                  ? "Una sola línea de HTML o Markdown."
                  : "One line of HTML or Markdown."}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-darkroom text-slate-200 p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-400">
                    HTML / REACT · ADAPTATIVO CLARO Y OSCURO
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    &lt;picture&gt;
                  </span>
                </div>
                <pre className="text-xs font-mono leading-relaxed overflow-x-auto text-slate-200">
{`<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset="/logos/animated-logos/CCut%20Studio/clearcut-logo-animated-dark.svg"
  />
  <img
    src="/logos/animated-logos/CCut%20Studio/clearcut-logo-animated.svg"
    alt="ClearCut Studio"
    height="56"
  />
</picture>`}
                </pre>
              </div>

              <div className="rounded-2xl border border-border bg-darkroom text-slate-200 p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                    MARKDOWN / GITHUB README · REINICIO POR QUERY
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    .md
                  </span>
                </div>
                <pre className="text-xs font-mono leading-relaxed overflow-x-auto text-slate-200">
{`![ClearCut Studio](https://ccut.app/logos/animated-logos/CCut%20Studio/clearcut-logo-animated.svg)

<!-- Para reiniciar la animación en React/Next.js: -->
<img
  key={replayCount}
  src={\`/logos/animated-logos/CCut%20Photo/clearcut-photo-icon-animated.svg?r=\${replayCount}\`}
  alt="ClearCut Photo"
/>`}
                </pre>
              </div>
            </div>
          </section>

          {/* 04 // MOTION GOVERNANCE: DO / DON'T */}
          <section className="space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs
                  ? "04 // GOBERNANZA DE MOTION (QUÉ SÍ / QUÉ NO)"
                  : "04 // MOTION GOVERNANCE (DO / DON'T)"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs
                  ? "Elegancia y moderación: el movimiento se usa con intención."
                  : "Restraint and precision: motion should always feel intentional."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Do */}
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-success">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{isEs ? "Prácticas recomendadas" : "Recommended practices"}</span>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground font-accent">
                  {(isEs
                    ? [
                        "Úsalos en momentos clave de entrada (splash screens, hero de lanzamiento, intros de presentación o documentación).",
                        "Mantén la zona de respeto mínima 1x alrededor del logotipo para que el recorrido de la brocha y las estrellitas respiren.",
                        "Usa siempre la variante Darkroom o Monocromático Blanco sobre superficies oscuras (#0C0E12).",
                        "Elige el Isotipo (128 × 128) cuando el espacio disponible sea menor a 120 px de ancho.",
                      ]
                    : [
                        "Reserve animated marks for key arrival moments (splash screens, launch heroes, keynote intros, or docs headers).",
                        "Preserve the 1x minimum clearspace so the brush sweep, sparkles, and optical accents never clip.",
                        "Always pair Darkroom or Monochrome White variants with dark surfaces (#0C0E12).",
                        "Use the standalone Isotype (128 × 128) whenever available width is under 120 px.",
                      ]
                  ).map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Don't */}
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-destructive">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{isEs ? "Usos que debes evitar" : "What to avoid"}</span>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground font-accent">
                  {(isEs
                    ? [
                        "No fuerces bucles infinitos agresivos en headers fijos o barras de navegación: la animación debe reproducirse una vez y descansar con brillo sutil.",
                        "No coloques la versión de fondo claro (wordmark azul marino) sobre fondos oscuros o fotografías saturadas.",
                        "No aceleres ni deformes el viewBox original; alterar la relación de aspecto rompe la trayectoria tangente de la brocha y la plumilla.",
                        "No los utilices como sustituto de barras de progreso indeterminadas de larga duración; para eso usa indicadores de estado.",
                      ]
                    : [
                        "Do not force aggressive infinite loops in sticky headers or navbars—the mark should play once and settle into a calm shimmer.",
                        "Do not place the Light Surface lockup (navy wordmark) on dark backgrounds or busy photography.",
                        "Do not stretch or crop the original viewBox; distorting aspect ratios breaks the brush and pen nib motion curves.",
                        "Do not use them as long-running indeterminate progress spinners—pair long operations with proper progress indicators.",
                      ]
                  ).map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <XCircle
                        className="w-4 h-4 text-destructive/80 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer dict={dict} lang={lang} />
    </div>
  );
}
