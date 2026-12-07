"use client";

import Link from "next/link";
import {
  STUDIO_TOOLS,
  UPCOMING_TOOLS,
  AUDIENCE_GROUPS,
  type ToolSlug,
} from "@/lib/tools-catalog";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { ClearCutLogo } from "@/components/studio/clearcut-logo";

interface FooterProps {
  dict?: any;
  lang?: string;
  onSelectTool?: (slug: ToolSlug) => void;
}

export function Footer({ dict, lang = "es", onSelectTool }: FooterProps) {
  const isEs = lang === "es";
  const soonLabel = dict?.common?.comingSoon || (isEs ? "Pronto" : "Soon");
  const pricingLabel = dict?.header?.pricing || (isEs ? "Precios" : "Pricing");

  return (
    <footer className="bg-darkroom text-darkroom-foreground border-t border-white/10 pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Row: Brand, Available Tools & Project Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Verifiable Privacy Statement */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-5">
            <Link href={`/${lang}`} className="inline-block" aria-label="ClearCut Studio">
              <ClearCutLogo
                variant="full"
                theme="dark"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-400 font-accent max-w-md leading-relaxed">
              {isEs
                ? "ClearCut Studio es una suite web local-first de grado profesional para el procesamiento de imágenes, documentos, medios y activos digitales. Diseñada sobre WebAssembly y aislamiento en cliente para garantizar cero transferencia de datos (0 B subidos), velocidad nativa y soberanía total sobre tus archivos."
                : "ClearCut Studio is an enterprise-grade, local-first web suite for processing images, documents, media, and digital assets. Engineered on WebAssembly and client-side isolation to guarantee zero data transmission (0 B uploaded), native throughput, and full asset sovereignty."}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>
                {isEs
                  ? "LOCAL ON-DEVICE · 0 B SUBIDOS · SIN MARCAS DE AGUA"
                  : "LOCAL ON-DEVICE · 0 B UPLOADED · NO WATERMARKS"}
              </span>
            </div>
          </div>

          {/* Column 1: Available Tools */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              {isEs ? "ACTIVOS // Disponibles Ahora" : "ACTIVE // Available Now"}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-accent text-slate-300">
              {STUDIO_TOOLS.map((tool) => {
                const copy = isEs ? tool.es : tool.en;
                return (
                  <li key={tool.slug}>
                    <Link
                      href={`/${lang}/?tool=${tool.slug}`}
                      onClick={(e) => {
                        if (onSelectTool) {
                          e.preventDefault();
                          onSelectTool(tool.slug);
                        }
                      }}
                      className="hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                    >
                      <span>{copy.shortName}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-accent shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Resources, Company & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              {isEs ? "PROYECTO // Estudio y Legal" : "PROJECT // Studio & Legal"}
            </h3>
            <ul className="space-y-2.5 text-sm font-accent text-slate-300">
              <li>
                <Link href={`/${lang}/blog`} className="hover:text-white transition-colors">
                  {isEs ? "Blog y Artículos" : "Blog & Articles"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/about`} className="hover:text-white transition-colors">
                  {isEs ? "Acerca de nosotros" : "About us"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/pricing`} className="hover:text-white transition-colors">
                  {pricingLabel}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/brand`} className="hover:text-white transition-colors">
                  {isEs ? "Manifiesto y Marca" : "Manifesto & Brand"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/privacy`} className="hover:text-white transition-colors">
                  {isEs ? "Política de Privacidad" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/terms`} className="hover:text-white transition-colors">
                  {isEs ? "Términos de Uso" : "Terms of Use"}
                </Link>
              </li>
              <li>
                <a
                  href="mailto:soporte@clearcut.studio"
                  className="hover:text-white transition-colors"
                >
                  {isEs ? "Soporte y Contacto" : "Support & Contact"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Section: Studio Lab Directory by Discipline */}
        <div className="py-12 border-b border-white/10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>
                  {isEs
                    ? "STUDIO LAB // PRÓXIMAS HERRAMIENTAS POR DISCIPLINA"
                    : "STUDIO LAB // UPCOMING TOOLS BY DISCIPLINE"}
                </span>
              </div>
              <p className="text-sm text-slate-400 font-accent">
                {isEs
                  ? "Catálogo en fase de prueba e integración — todo en ccut.app con procesamiento local."
                  : "Roadmap in active testing & integration — all hosted on ccut.app with local processing."}
              </p>
            </div>
            <span className="font-mono text-[11px] text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full self-start sm:self-auto shrink-0">
              {UPCOMING_TOOLS.length} {isEs ? "módulos en desarrollo" : "modules in development"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {AUDIENCE_GROUPS.map((group) => {
              const groupTools = UPCOMING_TOOLS.filter((t) => t.audience === group.id);
              const meta = isEs ? group.es : group.en;
              return (
                <div key={group.id} className="space-y-3.5">
                  <div className="pb-2.5 border-b border-white/10">
                    <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {group.code} // {meta.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-accent mt-0.5">
                      {meta.subtitle}
                    </p>
                  </div>
                  <ul className="space-y-2 text-[13px] font-accent text-slate-400">
                    {groupTools.map((tool) => {
                      const copy = isEs ? tool.es : tool.en;
                      return (
                        <li
                          key={tool.slug}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="truncate hover:text-slate-200 transition-colors">
                            {copy.shortName}
                          </span>
                          <span className="font-mono text-[9px] uppercase bg-white/5 border border-white/10 text-slate-400 px-1.5 py-0.5 rounded shrink-0">
                            {soonLabel}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="font-mono text-xs text-slate-400">
            &copy; {new Date().getFullYear()}{" "}
            {isEs
              ? "ClearCut Studio. Todos los derechos reservados."
              : "ClearCut Studio. All rights reserved."}
          </div>
          <div className="flex items-center text-xs text-slate-400">
            <p className="flex items-center gap-2 flex-wrap font-accent">
              <span>
                {isEs ? "Diseñado y desarrollado por" : "Designed and developed by"}
              </span>
              <a
                href="https://fabianh.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent font-semibold inline-flex items-center gap-1"
              >
                <img
                  src="/logos/fh-logo.svg"
                  alt="Fabian Herrera"
                  className="h-5 w-auto shrink-0 align-middle brightness-0 invert"
                />
              </a>
              <span>{isEs ? "con la asistencia de" : "with the assistance of"}</span>
              <a
                href="https://antigravity.google"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white hover:text-accent align-middle"
              >
                <img
                  src="/logos/antigravity-wordmark.svg"
                  alt="Google Antigravity"
                  className="h-4 w-auto shrink-0 align-middle brightness-0 invert"
                />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
