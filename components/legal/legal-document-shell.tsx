import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, FileText, Mail, ShieldCheck } from "lucide-react";

export interface LegalHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface LegalSection {
  id: string;
  code: string;
  title: string;
  paragraphs: string[];
  bullets?: Array<{ lead?: string; text: string }>;
  callout?: {
    title: string;
    body: string;
    tone?: "info" | "warning" | "success";
  };
}

interface LegalDocumentShellProps {
  lang: string;
  docCode: string;
  version: string;
  effectiveDate: string;
  lastUpdated: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
  companionLink: {
    href: string;
    label: string;
    description: string;
  };
  beforeSections?: React.ReactNode;
}

export function LegalDocumentShell({
  lang,
  docCode,
  version,
  effectiveDate,
  lastUpdated,
  eyebrow,
  title,
  subtitle,
  highlights,
  sections,
  companionLink,
  beforeSections,
}: LegalDocumentShellProps) {
  const isEs = lang === "es";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Corporate Optical Atelier Darkroom Header */}
      <div className="rounded-3xl bg-[#0c0e12] text-white border border-[#242936] p-7 sm:p-10 lg:p-12 mb-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/25 blur-3xl"
        />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#58ceff]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/90">
                {docCode}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-primary/25 border border-primary/40 text-[#9adfff]">
                {version}
              </span>
            </div>
          </div>

          <div className="max-w-4xl space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight leading-[1.08] text-white">
              {title}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-white/75 font-accent leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-white/65">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#58ceff]" aria-hidden="true" />
              {isEs ? "Fecha de entrada en vigor:" : "Effective date:"}{" "}
              <strong className="text-white">{effectiveDate}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#58ceff]" aria-hidden="true" />
              {isEs ? "Última actualización:" : "Last updated:"}{" "}
              <strong className="text-white">{lastUpdated}</strong>
            </span>
            <span>
              {isEs ? "Dominio aplicable:" : "Applicable domain:"}{" "}
              <strong className="text-white">ccut.app</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Executive Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-card border border-border p-5 sm:p-6 space-y-1.5 shadow-2xs"
          >
            <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
              {item.label}
            </div>
            <div className="text-lg font-bold font-heading text-foreground">
              {item.value}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground font-accent leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Optional Audit Matrices / Sub-processor Tables */}
      {beforeSections && <div className="mb-10 space-y-8">{beforeSections}</div>}

      {/* Main Split Body: Sticky TOC + Structured Corporate Clauses */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-2xl bg-card border border-border p-5 space-y-3 shadow-2xs">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-muted-foreground">
              {isEs ? "Índice del documento" : "Table of contents"}
            </div>
            <nav
              aria-label={isEs ? "Índice de secciones" : "Section navigation"}
              className="space-y-1 max-h-[55vh] overflow-y-auto pr-1"
            >
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="flex items-start gap-2.5 py-1.5 px-2 rounded-lg text-xs font-accent text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors"
                >
                  <span className="font-mono text-[10px] font-bold text-primary pt-0.5 shrink-0">
                    {sec.code}
                  </span>
                  <span className="leading-snug">{sec.title}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Companion Legal Document Card */}
          <Link
            href={companionLink.href}
            className="block rounded-2xl bg-card hover:bg-card-hover border border-border p-5 transition-colors group shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-bold font-heading text-foreground group-hover:text-primary transition-colors">
                {companionLink.label}
              </span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground font-accent leading-relaxed">
              {companionLink.description}
            </p>
          </Link>

          {/* Direct Legal Contact Card */}
          <div className="rounded-2xl bg-muted/60 border border-border p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold font-heading text-foreground">
              <Mail className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>{isEs ? "Contacto Legal y Privacidad" : "Legal & Privacy Desk"}</span>
            </div>
            <p className="text-xs text-muted-foreground font-accent leading-relaxed">
              {isEs
                ? "Para solicitudes de derechos de datos (ARCO / GDPR / CCPA), consultas legales o reportes de abuso:"
                : "For data rights requests (GDPR / CCPA / ARCO), legal notices, or abuse reports:"}
            </p>
            <a
              href="mailto:support@ccut.app"
              className="inline-block font-mono text-xs font-semibold text-primary hover:underline"
            >
              support@ccut.app
            </a>
          </div>
        </aside>

        {/* Detailed Legal Clauses */}
        <article className="lg:col-span-8 xl:col-span-9 rounded-3xl border border-border bg-card divide-y divide-border overflow-hidden shadow-2xs">
          {sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="p-6 sm:p-8 lg:p-10 scroll-mt-24 space-y-4"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full shrink-0">
                  § {sec.code}
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-foreground tracking-tight">
                  {sec.title}
                </h2>
              </div>

              <div className="space-y-3.5 text-sm sm:text-[15px] text-muted-foreground font-accent leading-relaxed">
                {sec.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {sec.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-muted-foreground font-accent leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2"
                      />
                      <span>
                        {bullet.lead && (
                          <strong className="text-foreground font-semibold">
                            {bullet.lead}{" "}
                          </strong>
                        )}
                        {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.callout && (
                <div
                  className={`mt-4 rounded-2xl border p-4 sm:p-5 space-y-1.5 text-xs sm:text-sm font-accent leading-relaxed ${
                    sec.callout.tone === "warning"
                      ? "bg-amber-500/10 border-amber-600/30 text-foreground"
                      : sec.callout.tone === "success"
                      ? "bg-emerald-500/10 border-emerald-600/30 text-foreground"
                      : "bg-primary/5 border-primary/25 text-foreground"
                  }`}
                >
                  <div className="font-heading font-bold text-foreground">
                    {sec.callout.title}
                  </div>
                  <p className="text-muted-foreground">{sec.callout.body}</p>
                </div>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
