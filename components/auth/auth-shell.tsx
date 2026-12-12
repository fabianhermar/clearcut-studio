"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Cpu, KeyRound, Sparkles, ShieldCheck } from "lucide-react";
import { ClearCutLogo } from "@/components/studio/clearcut-logo";
import type { AuthDictionary } from "./types";

interface AuthShellProps {
  lang: string;
  authDict: AuthDictionary;
  activeView: "login" | "register" | "forgot";
  children: React.ReactNode;
}

const PILLAR_ICONS = [Cpu, Sparkles, KeyRound];

export function AuthShell({
  lang,
  authDict,
  activeView,
  children,
}: AuthShellProps) {
  const pathname = usePathname();
  const isEs = lang === "es";

  const switchLanguage = (newLang: string) => {
    if (!pathname) return;
    const segments = pathname.split("/");
    segments[1] = newLang;
    window.location.href = segments.join("/") + window.location.search;
  };

  return (
    <div className="min-h-screen bg-background studio-grid flex flex-col lg:grid lg:grid-cols-12">
      {/* Left Column: Auth Surface */}
      <div className="flex-1 lg:col-span-7 flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-6 sm:py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 max-w-xl w-full mx-auto">
          <Link
            href={`/${lang}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors font-accent"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{authDict.backToStudio}</span>
          </Link>

          <div
            role="group"
            aria-label={isEs ? "Selector de idioma" : "Language selector"}
            className="flex bg-card border border-border p-0.5 rounded-full font-mono text-[11px] shadow-2xs"
          >
            <button
              type="button"
              onClick={() => switchLanguage("es")}
              aria-current={lang === "es" ? "true" : undefined}
              className={`px-2.5 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                lang === "es"
                  ? "bg-foreground text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => switchLanguage("en")}
              aria-current={lang === "en" ? "true" : undefined}
              className={`px-2.5 py-1 rounded-full font-semibold transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-foreground text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Main Card */}
        <main className="w-full max-w-[460px] mx-auto my-8 sm:my-10">
          <div className="mb-6 flex justify-center lg:justify-start">
            <Link
              href={`/${lang}`}
              aria-label="ClearCut Studio"
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ClearCutLogo variant="full" theme="light" className="h-9 w-auto" />
            </Link>
          </div>

          <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-sm">
            {activeView !== "forgot" && (
              <div
                role="tablist"
                aria-label={isEs ? "Tipo de acceso" : "Access mode"}
                className="grid grid-cols-2 p-1 mb-6 rounded-xl bg-muted border border-border/80"
              >
                <Link
                  href={`/${lang}/login`}
                  role="tab"
                  aria-selected={activeView === "login"}
                  className={`py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all font-accent ${
                    activeView === "login"
                      ? "bg-card text-foreground shadow-2xs border border-border/60"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {authDict.tabs.login}
                </Link>
                <Link
                  href={`/${lang}/register`}
                  role="tab"
                  aria-selected={activeView === "register"}
                  className={`py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all font-accent ${
                    activeView === "register"
                      ? "bg-card text-foreground shadow-2xs border border-border/60"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {authDict.tabs.register}
                </Link>
              </div>
            )}

            {children}
          </div>
        </main>

        {/* Bottom Legal Footnote */}
        <footer className="max-w-xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground font-accent">
          <span>© {new Date().getFullYear()} ClearCut Studio</span>
          <div className="flex items-center gap-4">
            <Link href={`/${lang}/privacy`} className="hover:text-foreground transition-colors">
              {authDict.register.privacyLink}
            </Link>
            <Link href={`/${lang}/terms`} className="hover:text-foreground transition-colors">
              {authDict.register.termsLink}
            </Link>
          </div>
        </footer>
      </div>

      {/* Right Column: Optical Atelier Darkroom Panel */}
      <aside className="hidden lg:flex lg:col-span-5 bg-[#0c0e12] text-white relative overflow-hidden flex-col justify-between p-10 xl:p-12 border-l border-[#242936]">
        {/* Subtle grid & optical glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-[#ff4d00]/15 blur-3xl"
        />

        <div className="relative z-10 flex items-center justify-between">
          <ClearCutLogo variant="icon" theme="dark" className="h-9 w-9" />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] tracking-widest uppercase text-white/75">
            <ShieldCheck className="w-3.5 h-3.5 text-[#58ceff]" aria-hidden="true" />
            {authDict.aside.eyebrow}
          </span>
        </div>

        <div className="relative z-10 my-auto py-10 space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl xl:text-4xl font-bold font-heading tracking-tight leading-tight text-white">
              {authDict.aside.headline}
            </h2>
            <p className="text-sm xl:text-base text-white/70 font-accent leading-relaxed">
              {authDict.aside.description}
            </p>
          </div>

          <div className="space-y-3.5">
            {authDict.aside.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl bg-[#14171f]/90 border border-[#242936] p-4 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 text-[#58ceff] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-semibold font-heading text-white">
                      {pillar.title}
                    </div>
                    <p className="text-xs text-white/65 font-accent leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 pt-4 border-t border-white/10 text-xs font-mono text-white/55">
          {authDict.aside.footnote}
        </div>
      </aside>
    </div>
  );
}
