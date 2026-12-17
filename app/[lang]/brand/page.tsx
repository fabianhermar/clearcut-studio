import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { BrandSwatches } from "@/components/studio/brand-swatches";
import { BrandLogoPlayground } from "@/components/studio/brand-logo-playground";
import { AnimatedLogosTeaser } from "@/components/studio/animated-logos-showcase";
import { ClearCutLogo } from "@/components/studio/clearcut-logo";
import {
  ClearCutSubBrandLogo,
  type ClearCutSubBrandId,
} from "@/components/studio/clearcut-subbrand-logo";
import { getDictionary, Locale } from "@/lib/dictionaries";
import {
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
  XCircle,
  Download,
  ArrowDownRight,
  Camera,
  FileText,
  Film,
  Palette,
  Code2,
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs
      ? "Manifiesto y Sistema de Marca — ClearCut Studio"
      : "Manifesto & Brand System — ClearCut Studio",
    description: isEs
      ? "Manual corporativo y sistema de marca de ClearCut Studio: el estudio local privacy-first para imágenes, documentos y medios. Dirección Optical Atelier, Brand Lab SVG, tokens WCAG y arquitectura de sub-estudios."
      : "Brand manual and design system for ClearCut Studio: the privacy-first local studio for images, documents & media. Optical Atelier direction, interactive SVG Brand Lab, WCAG tokens, and sub-studio architecture.",
    alternates: {
      canonical: `https://ccut.app/${lang}/brand`,
      languages: {
        es: "https://ccut.app/es/brand",
        en: "https://ccut.app/en/brand",
      },
    },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const isEs = lang === "es";

  const sections = isEs
    ? [
        { id: "manifesto", label: "01 Manifiesto" },
        { id: "brand-lab", label: "02 Logotipo & Lab" },
        { id: "governance", label: "03 Gobernanza" },
        { id: "palette", label: "04 Cromática" },
        { id: "typography", label: "05 Tipografía" },
        { id: "voice", label: "06 Voz y Tono" },
        { id: "surfaces", label: "07 Superficies" },
      ]
    : [
        { id: "manifesto", label: "01 Manifesto" },
        { id: "brand-lab", label: "02 Logo & Lab" },
        { id: "governance", label: "03 Governance" },
        { id: "palette", label: "04 Color System" },
        { id: "typography", label: "05 Typography" },
        { id: "voice", label: "06 Voice & Tone" },
        { id: "surfaces", label: "07 Surfaces" },
      ];

  const subStudios: Array<{
    id: ClearCutSubBrandId;
    code: string;
    name: string;
    status: string;
    scope: string;
    motto: string;
  }> = isEs
    ? [
        {
          id: "photo",
          code: "01",
          name: "ClearCut Photo",
          status: "Activo",
          motto: "Óptica & Precisión",
          scope: "Recorte con IA, compresión WASM, limpieza EXIF, foto de pasaporte y laboratorio de color.",
        },
        {
          id: "docs",
          code: "02",
          name: "ClearCut Docs",
          status: "Expansión",
          motto: "Documentos Privados",
          scope: "Suite PDF local, escáner de documentos y pizarrones, OCR en el navegador y firma privada.",
        },
        {
          id: "media",
          code: "03",
          name: "ClearCut Media",
          status: "Expansión",
          motto: "Video & Audio Local",
          scope: "Recorte y compresión de video corto, extracción de fotogramas, audio limpio y grabador local.",
        },
        {
          id: "design",
          code: "04",
          name: "ClearCut Design",
          status: "Activo",
          motto: "Taller Visual",
          scope: "Degradados CSS, encuadre 3D, mockups, marcas de agua, vectorización y códigos QR estáticos.",
        },
        {
          id: "dev",
          code: "05",
          name: "ClearCut Dev",
          status: "Activo",
          motto: "Ingeniería & Latent",
          scope: "Favicons PWA, Latent BYOK, Open Graph, capturas de código y utilidades técnicas.",
        },
      ]
    : [
        {
          id: "photo",
          code: "01",
          name: "ClearCut Photo",
          status: "Active",
          motto: "Optics & Precision",
          scope: "On-device AI cutout, WASM compression, EXIF sanitization, ID photos, and color darkroom.",
        },
        {
          id: "docs",
          code: "02",
          name: "ClearCut Docs",
          status: "Expanding",
          motto: "Private Documents",
          scope: "Private PDF suite, document & whiteboard scanner, in-browser OCR, and local signing.",
        },
        {
          id: "media",
          code: "03",
          name: "ClearCut Media",
          status: "Expanding",
          motto: "Local Video & Audio",
          scope: "Short video trim & compression, HD frame grabber, audio cleanup, and local screen recorder.",
        },
        {
          id: "design",
          code: "04",
          name: "ClearCut Design",
          status: "Active",
          motto: "Visual Atelier",
          scope: "CSS gradients, 3D framing, device mockups, watermarking, vectorization, and static QR codes.",
        },
        {
          id: "dev",
          code: "05",
          name: "ClearCut Dev",
          status: "Active",
          motto: "Engineering & Latent",
          scope: "PWA favicons, BYOK Latent, Open Graph cards, code snapshots, and developer utilities.",
        },
      ];

  const pillars = isEs
    ? [
        {
          code: "01",
          icon: Layers,
          metric: "ZERO FRICTION",
          title: "Precisión Óptica",
          desc: "Cada herramienta expone solo controles calibrados y verificables. Sin barras saturadas ni flujos ocultos detrás de muros de registro.",
        },
        {
          code: "02",
          icon: Cpu,
          metric: "WASM + CANVAS",
          title: "Rendimiento Nativo",
          desc: "Procesamiento paralelo en el dispositivo mediante WebAssembly, Web Workers y aceleración gráfica para respuestas inmediatas.",
        },
        {
          code: "03",
          icon: ShieldCheck,
          metric: "0 B UPLOADED",
          title: "Privacidad Verificable",
          desc: "En herramientas locales, tus archivos nunca abandonan el navegador. En flujos BYOK con IA, las claves se cifran localmente con AES-256-GCM.",
        },
        {
          code: "04",
          icon: Sparkles,
          metric: "OPEN FORMATS",
          title: "Soberanía de Activos",
          desc: "Exportación limpia sin marcas de agua en SVG, AVIF, WebP, PNG y WebM, más integración opcional con tu propio Google Drive.",
        },
      ]
    : [
        {
          code: "01",
          icon: Layers,
          metric: "ZERO FRICTION",
          title: "Optical Precision",
          desc: "Every tool exposes calibrated, verifiable controls—no bloated chrome, dark patterns, or workflows locked behind forced sign-up walls.",
        },
        {
          code: "02",
          icon: Cpu,
          metric: "WASM + CANVAS",
          title: "Native Performance",
          desc: "Off-main-thread execution powered by WebAssembly, Web Workers, and hardware-accelerated Canvas pipelines for instant feedback.",
        },
        {
          code: "03",
          icon: ShieldCheck,
          metric: "0 B UPLOADED",
          title: "Verifiable Privacy",
          desc: "Local tools process 100% on-device with zero network uploads. BYOK AI workflows encrypt user keys locally using AES-256-GCM.",
        },
        {
          code: "04",
          icon: Sparkles,
          metric: "OPEN FORMATS",
          title: "Asset Sovereignty",
          desc: "Watermark-free exports in SVG, AVIF, WebP, PNG, and WebM, paired with optional user-owned Google Drive persistence.",
        },
      ];

  const voicePairs = isEs
    ? [
        {
          topic: "Privacidad",
          doText: "Procesado 100% en tu navegador (0 B enviados al servidor).",
          dontText: "Tu privacidad es muy importante para nosotros.",
        },
        {
          topic: "Rendimiento",
          doText: "Comprimido a AVIF en 180 ms · 245 KB (-89%).",
          dontText: "¡Compresión súper rápida y mágica con un clic!",
        },
        {
          topic: "IA / BYOK",
          doText: "Conecta tu propia API key cifrada localmente con AES-256-GCM.",
          dontText: "IA ilimitada revolucionaria de última generación.",
        },
        {
          topic: "Errores",
          doText: "Este modelo soporta hasta 1080p y 8 s. Ajustamos el límite automáticamente.",
          dontText: "Algo salió mal. Intenta de nuevo más tarde.",
        },
      ]
    : [
        {
          topic: "Privacy",
          doText: "Processed 100% inside your browser (0 B uploaded to servers).",
          dontText: "We care deeply about your privacy.",
        },
        {
          topic: "Performance",
          doText: "Encoded to AVIF in 180 ms · 245 KB (-89%).",
          dontText: "Blazingly fast magical one-click optimization!",
        },
        {
          topic: "AI / BYOK",
          doText: "Bring your own API key—encrypted locally with AES-256-GCM.",
          dontText: "Revolutionary next-gen unlimited AI magic.",
        },
        {
          topic: "Errors",
          doText: "This model supports up to 1080p and 8 s. Limits adjusted automatically.",
          dontText: "Oops! Something went wrong. Please try again.",
        },
      ];

  return (
    <div className="min-h-screen bg-background studio-grid flex flex-col">
      <Header dict={dict} lang={lang} />

      <main className="flex-1 pt-8 sm:pt-10 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Monumental Swiss Monograph Cover Hero (Full-Width Title + 3-Column Folio Strip) */}
          <section className="relative">
            {/* Full-Width Monumental Editorial Title */}
            <div className="pb-10 sm:pb-12 border-b border-foreground/15">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em]">
                  <span className="font-bold text-accent">
                    {isEs ? "§00 // IDENTIDAD VISUAL" : "§00 // VISUAL IDENTITY"}
                  </span>
                  <span className="text-border" aria-hidden="true">·</span>
                  <span className="text-foreground/75 font-medium">OPTICAL ATELIER</span>
                  <span className="text-border" aria-hidden="true">·</span>
                  <span className="text-muted-foreground">
                    {isEs ? "EDICIÓN 2026–2027" : "EDITION 2026–2027"}
                  </span>
                </div>
                <h1 className="text-5xl sm:text-7xl lg:text-[5.25rem] font-bold font-heading tracking-[-0.035em] leading-[0.95] text-foreground">
                  {isEs ? (
                    <>
                      Manifiesto
                      <span className="block sm:pl-16 lg:pl-28 text-primary mt-1">
                        &amp; Sistema de Marca
                      </span>
                    </>
                  ) : (
                    <>
                      Manifesto
                      <span className="block sm:pl-16 lg:pl-28 text-primary mt-1">
                        &amp; Brand System
                      </span>
                    </>
                  )}
                </h1>
              </div>
            </div>

            {/* 3-Column Swiss Architectural Folio Strip (No Cards) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-foreground/15 divide-y lg:divide-y-0 lg:divide-x divide-foreground/15">
              {/* Col 1: Executive Abstract & Actions */}
              <div className="lg:col-span-4 py-8 lg:pr-8 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground block">
                    {isEs ? "A // PROPÓSITO" : "A // PURPOSE"}
                  </span>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-accent">
                    {isEs
                      ? "ClearCut Studio es el estudio local privacy-first para imágenes, documentos y medios — 0 bytes subidos. Este manual define la identidad visual, gobernanza del logotipo vectorial, tokens WCAG y la arquitectura de marca."
                      : "ClearCut Studio is the privacy-first local studio for images, documents & media — 0 bytes uploaded. This manual defines our visual standard, vector logomark governance, WCAG tokens, and brand architecture."}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href="#brand-lab"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-mono font-semibold uppercase tracking-wider transition-colors tactile-button"
                    >
                      <span>{isEs ? "Brand Lab" : "Brand Lab"}</span>
                      <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="/logos/clearcut-logo.svg"
                      download="clearcut-logo.svg"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-foreground/20 hover:border-foreground text-foreground text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>SVG</span>
                    </a>
                  </div>

                  {/* Color Calibration Micro-Bar */}
                  <div className="pt-3 border-t border-border/80 flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {isEs ? "CALIBRACIÓN" : "CALIBRATION"}
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="w-6 h-2 rounded-xs bg-[#1e40ff]" />
                      <span className="w-6 h-2 rounded-xs bg-[#29abe2]" />
                      <span className="w-6 h-2 rounded-xs bg-[#ff4d00]" />
                      <span className="w-6 h-2 rounded-xs bg-[#0f766e]" />
                      <span className="w-6 h-2 rounded-xs bg-[#0c0e12]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Col 2: Optical Lens Reticle & Vector Isotype Specimen */}
              <div className="lg:col-span-4 py-8 lg:px-8 flex flex-col items-center justify-between gap-4 relative">
                <div className="w-full flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{isEs ? "B // ÓPTICA DEL ISOTIPO" : "B // ISOTYPE OPTICS"}</span>
                  <span className="text-primary font-semibold">Ø 128 · 34°</span>
                </div>

                {/* Concentric Optical Reticle around Standalone Isotype */}
                <div className="relative w-52 h-52 flex items-center justify-center my-2">
                  <div
                    className="absolute inset-0 rounded-full border border-dashed border-foreground/20 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-5 rounded-full border border-primary/25 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 top-1/2 h-px bg-foreground/10 pointer-events-none" aria-hidden="true" />
                  <div className="absolute inset-y-0 left-1/2 w-px bg-foreground/10 pointer-events-none" aria-hidden="true" />
                  {/* Reticle tick dots */}
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />

                  <ClearCutLogo variant="icon" theme="light" className="w-28 h-28 relative z-10" />
                </div>

                <div className="w-full flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>SVG · 5 VARIANTS</span>
                  <span>PNG 4× RETINA</span>
                </div>
              </div>

              {/* Col 3: Vertical Editorial Table of Contents */}
              <div className="lg:col-span-4 py-8 lg:pl-8 flex flex-col justify-between gap-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {isEs ? "C // ÍNDICE DEL MANUAL" : "C // MANUAL INDEX"}
                </span>
                <nav
                  aria-label={isEs ? "Secciones del manual" : "Brand manual sections"}
                  className="divide-y divide-border/80 border-t border-b border-border/80"
                >
                  {sections.map((s) => {
                    const [num, ...rest] = s.label.split(" ");
                    return (
                      <a
                        key={s.id}
                        href={`#${s.id}`}
                        className="group py-2.5 flex items-center justify-between gap-3 text-xs font-mono transition-colors hover:text-primary"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="text-muted-foreground group-hover:text-primary font-bold">
                            {num}
                          </span>
                          <span className="font-accent text-sm font-medium text-foreground group-hover:text-primary truncate">
                            {rest.join(" ")}
                          </span>
                        </span>
                        <ArrowDownRight
                          className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </nav>
              </div>
            </div>
          </section>

          {/* 01 // MANIFESTO & PILLARS */}
          <section id="manifesto" className="scroll-mt-28 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                  {isEs ? "01 // MANIFIESTO Y PRINCIPIOS DE INGENIERÍA" : "01 // MANIFESTO & ENGINEERING PRINCIPLES"}
                </h2>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                  {isEs
                    ? "Herramientas de estudio con precisión de laboratorio."
                    : "Studio tools engineered with laboratory precision."}
                </p>
              </div>
            </div>

            {/* Editorial Manifesto Callout */}
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <blockquote className="text-xl sm:text-2xl font-heading font-bold text-foreground leading-snug tracking-tight">
                  {isEs
                    ? "«El software creativo no debería exigir suscripciones opacas, marcas de agua ni subir tus archivos a servidores de terceros para hacer bien su trabajo.»"
                    : "“Creative software should never demand opaque subscriptions, stamp watermarks, or upload your private files to third-party servers just to do its job.”"}
                </blockquote>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-accent">
                  {isEs
                    ? "En inglés, «clear-cut» significa claro, preciso y sin ambigüedades: Clear representa privacidad transparente (0 bytes subidos); Cut representa herramientas directas al grano, sin fricción ni bloat; y Studio es el paraguas que nos permite crecer más allá de la imagen hacia documentos, medios, diseño y desarrollo."
                    : "In English, “clear-cut” means clear, precise, and unambiguous: Clear stands for verifiable transparency (0 bytes uploaded); Cut stands for direct, zero-bloat precision; and Studio is the umbrella built to grow beyond images into documents, media, design, and developer workflows."}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                {[
                  { k: "0 B", v: isEs ? "Subidos en herramientas locales" : "Uploaded on local tools" },
                  { k: "AES-256", v: isEs ? "Cifrado local de claves BYOK" : "Local BYOK key encryption" },
                  { k: "100%", v: isEs ? "Identidad en SVG vectorial" : "Pure vector SVG identity" },
                  { k: "AA / AAA", v: isEs ? "Contraste auditado WCAG" : "WCAG contrast compliance" },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="p-4 rounded-2xl bg-muted/45 border border-border flex flex-col justify-between gap-2"
                  >
                    <span className="font-mono text-xl font-bold text-primary tabular-nums">{stat.k}</span>
                    <span className="text-xs text-muted-foreground leading-snug">{stat.v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Pillars Grid */}
            <div className="rounded-3xl border border-border bg-card overflow-hidden grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.code} className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-primary/10 text-primary">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        {p.code} · {p.metric}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-foreground mb-2">{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed font-accent">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Brand Umbrella Architecture (Sub-Studios) */}
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-border">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary block mb-1">
                    {isEs ? "ARQUITECTURA DE MARCA // PARAGUAS CCUT.APP" : "BRAND ARCHITECTURE // CCUT.APP UMBRELLA"}
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground">
                    {isEs
                      ? "Un solo estudio local, cinco disciplinas"
                      : "One local studio, five disciplines"}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {isEs
                    ? "Estudiantes · Fotógrafos · Diseñadores · Devs · Uso diario"
                    : "Students · Photographers · Designers · Devs · Everyday use"}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {subStudios.map((studio) => {
                  const isActive = studio.status === "Activo" || studio.status === "Active";
                  return (
                    <div
                      key={studio.code}
                      className="rounded-2xl bg-background border border-border overflow-hidden flex flex-col justify-between shadow-2xs hover:border-foreground/25 transition-all"
                    >
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-4">
                          {/* Code + Status */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              {studio.code}
                            </span>
                            <span
                              className={`font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                                isActive
                                  ? "bg-emerald-500/10 text-emerald-800 border-emerald-600/20"
                                  : "bg-primary/10 text-primary border-primary/20"
                              }`}
                            >
                              {studio.status}
                            </span>
                          </div>

                          {/* Dual Specimen Stage: Light Full Lockup + Darkroom Isotype */}
                          <div className="grid grid-cols-12 gap-2 items-stretch">
                            <div className="col-span-8 rounded-xl bg-card border border-border p-3 flex items-center justify-center min-h-[76px]">
                              <ClearCutSubBrandLogo
                                brand={studio.id}
                                variant="full"
                                theme="light"
                                className="h-10 w-auto max-w-full"
                              />
                            </div>
                            <div className="col-span-4 rounded-xl bg-[#0c0e12] border border-[#242936] p-2.5 flex items-center justify-center min-h-[76px]">
                              <ClearCutSubBrandLogo
                                brand={studio.id}
                                variant="icon"
                                theme="dark"
                                className="h-11 w-11"
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-baseline justify-between gap-2 mb-1">
                              <div className="font-heading font-bold text-base text-foreground">
                                {studio.name}
                              </div>
                              <span className="font-mono text-[10px] text-muted-foreground">
                                {studio.motto}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed font-accent">
                              {studio.scope}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 02 // INTERACTIVE LOGO LAB & VECTOR ASSETS */}
          <section id="brand-lab" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs ? "02 // LOGOTIPO VECTORIAL & BRAND LAB INTERACTIVO" : "02 // VECTOR LOGOMARK & INTERACTIVE BRAND LAB"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs
                  ? "Inspecciona, prueba superficies y exporta en SVG o PNG 4×."
                  : "Inspect, test surfaces, and export in SVG or 4× PNG."}
              </p>
              <p className="text-sm text-muted-foreground font-accent mt-1.5 max-w-3xl">
                {isEs
                  ? "Tanto el isotipo como el wordmark geométrico están trazados al 100 % en curvas Bézier (<path>), sin dependencia de fuentes instaladas."
                  : "Both the isotype and geometric wordmark are 100% outlined Bézier <path> geometry—rendering identically everywhere with zero font dependencies."}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-mono text-primary">
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isEs
                    ? "Usa los botones superiores del Lab (Studio · Photo · Docs · Media · Design · Dev) para alternar entre los 6 logotipos y ver sus 6 variantes."
                    : "Use the Lab selector pills (Studio · Photo · Docs · Media · Design · Dev) to switch across all 6 logos and inspect their 6 variants."}
                </span>
              </div>
            </div>
            <BrandLogoPlayground lang={lang} />
            <AnimatedLogosTeaser lang={lang} />
          </section>

          {/* 03 // GOVERNANCE: CLEARSPACE & DO / DON'T */}
          <section id="governance" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs ? "03 // GOBERNANZA, ZONA DE RESPETO Y USOS PROHIBIDOS" : "03 // GOVERNANCE, CLEARSPACE & MISUSE"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs ? "Integridad visual en cualquier soporte." : "Visual integrity across every medium."}
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              {/* Left: Minimum Sizes & Rules */}
              <div className="lg:col-span-5 rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-success">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{isEs ? "Reglas obligatorias" : "Mandatory rules"}</span>
                  </div>
                  <ul className="space-y-3 text-sm text-muted-foreground font-accent">
                    <li className="flex gap-2.5">
                      <span className="font-mono text-xs font-bold text-foreground shrink-0">01.</span>
                      <span>
                        {isEs
                          ? "Mantén una zona de respeto mínima equivalente a la altura de la letra «C» (1x) alrededor del logotipo."
                          : "Preserve a minimum clearspace equal to the cap height of the “C” (1x) on all four sides."}
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="font-mono text-xs font-bold text-foreground shrink-0">02.</span>
                      <span>
                        {isEs
                          ? "Tamaño mínimo digital: 120 px de ancho para la versión horizontal y 24 px para el isotipo independiente."
                          : "Minimum digital size: 120 px wide for the horizontal lockup and 24 px for the standalone isotype."}
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="font-mono text-xs font-bold text-foreground shrink-0">03.</span>
                      <span>
                        {isEs
                          ? "Usa siempre la variante Darkroom sobre fondos oscuros (#0C0E12) en lugar de invertir colores con filtros CSS."
                          : "Always use the dedicated Darkroom SVG on dark surfaces (#0C0E12) instead of CSS invert filters."}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-5 border-t border-border grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                    <span className="text-[10px] text-muted-foreground block uppercase">Min Horizontal</span>
                    <span className="font-bold text-foreground">120 px / 32 mm</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                    <span className="text-[10px] text-muted-foreground block uppercase">Min Isotype</span>
                    <span className="font-bold text-foreground">24 px / 8 mm</span>
                  </div>
                </div>
              </div>

              {/* Right: 4 Visual Don'ts */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {[
                  {
                    labelEs: "No estirar ni deformar la relación de aspecto",
                    labelEn: "Do not stretch or distort aspect ratio",
                    preview: (
                      <ClearCutLogo variant="full" theme="light" className="h-10 w-52 scale-y-150 opacity-85" />
                    ),
                    bg: "bg-card",
                  },
                  {
                    labelEs: "No usar la versión clara sobre fondos oscuros",
                    labelEn: "Do not place light theme on dark backgrounds",
                    preview: (
                      <ClearCutLogo variant="full" theme="light" className="h-10 w-auto opacity-90" />
                    ),
                    bg: "bg-darkroom",
                  },
                  {
                    labelEs: "No rotar ni inclinar el logotipo",
                    labelEn: "Do not rotate or skew the logomark",
                    preview: (
                      <ClearCutLogo variant="full" theme="light" className="h-10 w-auto -rotate-12 opacity-85" />
                    ),
                    bg: "bg-card",
                  },
                  {
                    labelEs: "No aplicar sombras difusas ni filtros de color",
                    labelEn: "Do not apply drop shadows or hue filters",
                    preview: (
                      <ClearCutLogo
                        variant="full"
                        theme="light"
                        className="h-10 w-auto hue-rotate-180 drop-shadow-[0_6px_8px_rgba(255,0,128,0.65)]"
                      />
                    ),
                    bg: "bg-card",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-destructive/25 bg-card overflow-hidden flex flex-col justify-between"
                  >
                    <div className={`h-28 px-5 flex items-center justify-center overflow-hidden ${item.bg}`}>
                      {item.preview}
                    </div>
                    <div className="px-4 py-3 border-t border-destructive/15 bg-destructive/[0.04] flex items-center gap-2 text-xs text-foreground">
                      <XCircle className="w-4 h-4 text-destructive shrink-0" aria-hidden="true" />
                      <span className="font-accent leading-snug">{isEs ? item.labelEs : item.labelEn}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 // COLOR SYSTEM & WCAG */}
          <section id="palette" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs ? "04 // SISTEMA CROMÁTICO Y ACCESIBILIDAD WCAG" : "04 // COLOR SYSTEM & WCAG ACCESSIBILITY"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs ? "Tokens calibrados para lectura y precisión de color." : "Tokens calibrated for legibility and color accuracy."}
              </p>
              <p className="text-sm text-muted-foreground font-accent mt-1.5">
                {isEs
                  ? "Alterna entre HEX, RGB o variables CSS y copia tokens individuales o el bloque :root completo."
                  : "Switch between HEX, RGB, or CSS variables and copy individual tokens or the complete :root block."}
              </p>
            </div>
            <BrandSwatches lang={lang} />
          </section>

          {/* 05 // TYPOGRAPHY SYSTEM */}
          <section id="typography" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs ? "05 // ESCALA TIPOGRÁFICA Y JERARQUÍA" : "05 // TYPOGRAPHIC SCALE & HIERARCHY"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs ? "Tres familias funcionales + wordmark vectorial." : "Three functional typefaces + bespoke vector wordmark."}
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card divide-y divide-border overflow-hidden">
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary block mb-1.5">
                    Display & Headings · Urbanist Variable
                  </span>
                  <p className="text-3xl sm:text-4xl font-bold font-heading text-foreground tracking-tight">
                    Aa Bb Cc — Precisión visual en tu navegador
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground shrink-0">700 / 800 · -0.025em</span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary block mb-1.5">
                    Interface & Body · Albert Sans Variable
                  </span>
                  <p className="text-base sm:text-lg font-sans text-foreground max-w-2xl leading-relaxed">
                    {isEs
                      ? "Interfaz limpia y equilibrada para controles de compresión, pinceles de recorte, flujos de generación IA y documentación técnica."
                      : "Clean, balanced UI copy for compression controls, cutout brushes, AI streaming workspaces, and technical documentation."}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground shrink-0">400 / 600 · 1.6 lh</span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary block mb-1.5">
                    Telemetry & Metadata · UI Monospace
                  </span>
                  <p className="font-mono text-sm sm:text-base text-foreground tabular-nums">
                    3840 × 2160 px · #1E40FF · AVIF 245 KB (-90%) · 0 B UPLOADED
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground shrink-0">tabular-nums · 0.08em</span>
              </div>
            </div>
          </section>

          {/* 06 // VOICE & TONE */}
          <section id="voice" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs ? "06 // VOZ, TONO Y COMUNICACIÓN TÉCNICA" : "06 // VOICE, TONE & TECHNICAL COPY"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs ? "Directo, medible y sin humo comercial." : "Direct, measurable, and zero marketing fluff."}
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-card overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 border-b border-border bg-muted/40 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <div className="md:col-span-2">{isEs ? "Contexto" : "Context"}</div>
                <div className="md:col-span-5 text-success">{isEs ? "✓ Así comunicamos" : "✓ We write"}</div>
                <div className="md:col-span-5 text-destructive">{isEs ? "✕ Evitamos" : "✕ We avoid"}</div>
              </div>
              <div className="divide-y divide-border">
                {voicePairs.map((row) => (
                  <div key={row.topic} className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4 text-sm items-center">
                    <div className="md:col-span-2 font-mono text-xs font-bold uppercase text-foreground">
                      {row.topic}
                    </div>
                    <div className="md:col-span-5 text-foreground font-accent flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.doText}</span>
                    </div>
                    <div className="md:col-span-5 text-muted-foreground font-accent line-through decoration-destructive/40 flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-destructive/70 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.dontText}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 07 // SIGNATURE SURFACES & PRESS BOILERPLATE */}
          <section id="surfaces" className="scroll-mt-28 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1.5">
                {isEs ? "07 // SUPERFICIES FIRMA Y BOILERPLATE DE PRENSA" : "07 // SIGNATURE SURFACES & PRESS BOILERPLATE"}
              </h2>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight">
                {isEs ? "Texturas arquitectónicas del sistema Optical Atelier." : "Architectural textures of the Optical Atelier system."}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-border overflow-hidden bg-card">
                <div className="h-28 bg-[#f4f3ef] studio-grid border-b border-border flex items-end p-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest bg-card/90 px-2 py-1 rounded border border-border text-foreground">
                    .studio-grid · 32px
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-heading font-bold text-sm text-foreground">Paper Atelier</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isEs ? "Fondo editorial de lectura, navegación y documentación." : "Editorial canvas for navigation and documentation."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-border overflow-hidden bg-card">
                <div className="h-28 bg-darkroom darkroom-grid border-b border-border flex items-end p-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest bg-white/10 px-2 py-1 rounded border border-white/15 text-white">
                    .darkroom-grid · #0C0E12
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-heading font-bold text-sm text-foreground">Tactile Darkroom</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isEs ? "Visores de imagen, edición óptica y streaming IA." : "Image viewports, optical editing, and AI streaming."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-border overflow-hidden bg-card">
                <div className="h-28 checkerboard border-b border-border flex items-end p-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest bg-card/95 px-2 py-1 rounded border border-border text-foreground">
                    .checkerboard · Alpha
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-heading font-bold text-sm text-foreground">Calibrated Alpha</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isEs ? "Verificación de canales alfa y recortes transparentes." : "Alpha channel verification and transparent cutouts."}
                  </p>
                </div>
              </div>
            </div>

            {/* Boilerplate Card */}
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {isEs ? "DESCRIPCIÓN OFICIAL PARA PRENSA Y PARTNERS" : "OFFICIAL PRESS & PARTNER BOILERPLATE"}
                </span>
                <p className="text-sm sm:text-base text-foreground leading-relaxed font-accent">
                  {isEs
                    ? "ClearCut Studio (ccut.app) es un estudio web independiente, gratuito y privacy-first que reúne cinco disciplinas digitales —Photo, Docs, Media, Design y Dev— en un solo entorno de precisión ejecutado directamente en el navegador mediante WebAssembly y APIs nativas, sin subir archivos a servidores ni imponer marcas de agua. Diseñado para creadores, diseñadores, fotógrafos, estudiantes y equipos de ingeniería, integra además a Latent, su estudio opcional de IA generativa multi-proveedor (en modo BYOK o créditos gestionados) para producción visual y multimedia de nueva generación."
                    : "ClearCut Studio (ccut.app) is an independent, free, privacy-first web studio uniting five digital disciplines—Photo, Docs, Media, Design, and Dev—inside a single precision workspace powered directly in the browser via WebAssembly and native APIs, with zero mandatory server uploads and watermark-free exports. Built for creators, designers, photographers, students, and engineering teams, it also features Latent, its optional multi-provider generative AI studio (supporting BYOK or managed credits) for next-generation visual and multimedia production."}
                </p>
              </div>
              <a
                href="/logos/clearcut-logo.svg"
                download="clearcut-logo.svg"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-foreground hover:bg-foreground/90 text-white text-xs font-mono font-semibold transition-colors shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{isEs ? "Descargar SVG" : "Download SVG"}</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer dict={dict} lang={lang} />
    </div>
  );
}
