"use client";

import { useState } from "react";
import { Copy, Check, Code2 } from "lucide-react";

interface BrandToken {
  name: string;
  cssVar: string;
  roleEs: string;
  roleEn: string;
  hex: string;
  rgb: string;
  wcag: string;
  contrastTarget: string;
}

const BRAND_TOKENS: BrandToken[] = [
  {
    name: "Paper Atelier",
    cssVar: "--color-background",
    roleEs: "Fondo editorial cálido de estudio",
    roleEn: "Warm editorial studio paper background",
    hex: "#F4F3EF",
    rgb: "rgb(244, 243, 239)",
    wcag: "AAA 17.5:1",
    contrastTarget: "vs #0C0E12",
  },
  {
    name: "Pure Surface",
    cssVar: "--color-card",
    roleEs: "Superficies arquitectónicas y paneles",
    roleEn: "Architectural panels & card surfaces",
    hex: "#FFFFFF",
    rgb: "rgb(255, 255, 255)",
    wcag: "AAA 19.4:1",
    contrastTarget: "vs #0C0E12",
  },
  {
    name: "Obsidian Darkroom",
    cssVar: "--color-darkroom",
    roleEs: "Visores ópticos de alto contraste",
    roleEn: "High-contrast darkroom viewports",
    hex: "#0C0E12",
    rgb: "rgb(12, 14, 18)",
    wcag: "AAA 19.4:1",
    contrastTarget: "vs #FFFFFF",
  },
  {
    name: "Optical Cobalt",
    cssVar: "--color-primary",
    roleEs: "Acción principal y acento técnico",
    roleEn: "Primary action & engineering accent",
    hex: "#1E40FF",
    rgb: "rgb(30, 64, 255)",
    wcag: "AA 6.9:1",
    contrastTarget: "vs #FFFFFF",
  },
  {
    name: "Cobalt Active",
    cssVar: "--color-primary-hover",
    roleEs: "Estado activo y pulsación",
    roleEn: "Primary active & hover state",
    hex: "#1530CC",
    rgb: "rgb(21, 48, 204)",
    wcag: "AAA 9.4:1",
    contrastTarget: "vs #FFFFFF",
  },
  {
    name: "Signal Vermilion",
    cssVar: "--color-accent",
    roleEs: "Indicadores ópticos y Studio Lab",
    roleEn: "Optical reticles & Studio Lab accent",
    hex: "#FF4D00",
    rgb: "rgb(255, 77, 0)",
    wcag: "AA 5.6:1",
    contrastTarget: "vs #0C0E12",
  },
  {
    name: "Brand Cyan",
    cssVar: "--color-brand-cyan",
    roleEs: "Subtítulo STUDIO y destellos del isotipo",
    roleEn: "STUDIO subtitle & isotype highlights",
    hex: "#29ABE2",
    rgb: "rgb(41, 171, 226)",
    wcag: "AA 7.4:1",
    contrastTarget: "vs #0C0E12",
  },
  {
    name: "Hairline Stone",
    cssVar: "--color-border",
    roleEs: "Retícula suiza y separadores finos",
    roleEn: "Swiss grid hairlines & dividers",
    hex: "#DCDAD0",
    rgb: "rgb(220, 218, 208)",
    wcag: "UI 1.4:1",
    contrastTarget: "vs #FFFFFF",
  },
  {
    name: "Verification Teal",
    cssVar: "--color-success",
    roleEs: "Estado verificado y privacidad local",
    roleEn: "Verified state & local privacy badge",
    hex: "#0F766E",
    rgb: "rgb(15, 118, 110)",
    wcag: "AA 5.5:1",
    contrastTarget: "vs #FFFFFF",
  },
];

type CopyFormat = "hex" | "rgb" | "css";

export function BrandSwatches({ lang = "es" }: { lang?: string }) {
  const isEs = lang === "es";
  const [format, setFormat] = useState<CopyFormat>("hex");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const getTokenValue = (token: BrandToken) => {
    if (format === "rgb") return token.rgb;
    if (format === "css") return `var(${token.cssVar})`;
    return token.hex;
  };

  const handleCopy = async (token: BrandToken) => {
    const value = getTokenValue(token);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(token.hex);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyAllCss = async () => {
    const cssBlock = `:root {\n${BRAND_TOKENS.map(
      (t) => `  ${t.cssVar}: ${t.hex.toLowerCase()}; /* ${t.name} */`
    ).join("\n")}\n}`;
    try {
      await navigator.clipboard.writeText(cssBlock);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 rounded-xl bg-card border border-border">
          {(
            [
              { id: "hex", label: "HEX" },
              { id: "rgb", label: "RGB" },
              { id: "css", label: "CSS Var" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFormat(f.id)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                format === f.id
                  ? "bg-foreground text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopyAllCss}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-mono font-semibold text-foreground transition-colors cursor-pointer"
        >
          {copiedAll ? (
            <>
              <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
              <span className="text-success">
                {isEs ? "Tokens CSS copiados" : "CSS tokens copied"}
              </span>
            </>
          ) : (
            <>
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEs ? "Copiar :root CSS" : "Copy :root CSS"}</span>
            </>
          )}
        </button>
      </div>

      {/* Swatch Matrix */}
      <div className="rounded-3xl border border-border bg-card overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {BRAND_TOKENS.map((token) => {
          const isCopied = copiedKey === token.hex;
          const displayValue = getTokenValue(token);
          return (
            <div
              key={token.hex}
              className="p-5 sm:p-6 border-b border-r border-border flex flex-col justify-between gap-5 hover:bg-muted/25 transition-colors"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-14 h-14 rounded-2xl border border-border shadow-2xs shrink-0"
                    style={{ backgroundColor: token.hex }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/80 shrink-0">
                    {token.wcag}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-base text-foreground truncate">
                    {token.name}
                  </p>
                  <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                    {isEs ? token.roleEs : token.roleEn}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-border/80 flex items-center justify-between gap-2">
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-xs font-bold text-foreground truncate">
                    {displayValue}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground truncate">
                    {token.cssVar} · {token.contrastTarget}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(token)}
                  aria-label={`${isEs ? "Copiar" : "Copy"} ${displayValue}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-muted hover:bg-foreground hover:text-white text-xs font-mono font-semibold text-foreground transition-colors cursor-pointer shrink-0"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      <span className="text-success">{isEs ? "Copiado" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isEs ? "Copiar" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
