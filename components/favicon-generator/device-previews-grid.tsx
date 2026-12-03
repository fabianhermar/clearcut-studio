"use client";

import { useState } from "react";
import { Globe, Search, Moon, Sun } from "lucide-react";
import { FaviconSettings } from "./types";
import { ANDROID_SHAPE_STYLES, AndroidShape } from "./constants";
import { PreviewIcon } from "./preview-icon";

interface DevicePreviewsGridProps {
  isEn: boolean;
  lang: string;
  imageSrc: string;
  darkImageSrc: string | null;
  settings: FaviconSettings;
  showSafeZone: boolean;
  cleanDomain: string;
  displayAppName: string;
  displayShortName: string;
}

export function DevicePreviewsGrid({
  isEn,
  lang,
  imageSrc,
  darkImageSrc,
  settings,
  showSafeZone,
  cleanDomain,
  displayAppName,
  displayShortName,
}: DevicePreviewsGridProps) {
  const [iosDarkWallpaper, setIosDarkWallpaper] = useState(true);
  const [androidShape, setAndroidShape] = useState<AndroidShape>("circle");
  const [serpMobile, setSerpMobile] = useState(false);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* 1. DESKTOP BROWSERS (CHROME LIGHT + DARK + URL BAR) */}
      <div className="bg-card border border-border rounded-2xl tactile-surface flex flex-col overflow-hidden">
        <div className="px-4 py-3.5 border-b border-border bg-muted/40 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-primary shrink-0" />
            <div>
              <h3 className="text-sm font-bold font-heading text-foreground">
                {isEn ? "Desktop Browser Tabs" : "Pestañas de navegador (Escritorio)"}
              </h3>
              <p className="text-[11px] text-muted-foreground">
                {isEn
                  ? "Light & dark chrome with active/inactive contrast"
                  : "Tema claro y oscuro con contraste de pestaña"}
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground px-2 py-0.5 bg-background rounded border border-border">
            favicon.ico · 16/32px
          </span>
        </div>

        <div className="p-5 space-y-5 bg-background/40 flex-1 flex flex-col justify-center">
          {/* Light Browser Window */}
          <div className="rounded-xl border border-border overflow-hidden shadow-xs bg-white">
            <div className="bg-[#dee1e6] pt-2 px-2.5 flex items-end gap-1.5">
              <div className="flex items-center gap-1 pb-2 pr-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="bg-white rounded-t-lg px-3 py-1.5 flex items-center gap-2 max-w-[200px] min-w-[130px] shadow-2xs">
                <PreviewIcon size={16} settings={settings} imageSrc={imageSrc} />
                <span className="text-[11px] text-[#202124] font-medium truncate">
                  {displayAppName}
                </span>
              </div>
              <div className="px-2.5 py-1.5 text-[11px] text-[#5f6368] truncate hidden sm:block">
                {isEn ? "New Tab" : "Nueva pestaña"}
              </div>
            </div>
            <div className="px-3 py-2 bg-white border-t border-black/5 flex items-center gap-2">
              <div className="flex-1 bg-[#f1f3f4] rounded-full px-3 py-1 text-[11px] font-mono text-[#5f6368] truncate">
                https://{cleanDomain}
              </div>
            </div>
          </div>

          {/* Dark Browser Window */}
          <div className="rounded-xl border border-[#242936] overflow-hidden shadow-sm bg-[#202124]">
            <div className="bg-[#111318] pt-2 px-2.5 flex items-end gap-1.5">
              <div className="flex items-center gap-1 pb-2 pr-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80" />
              </div>
              <div className="bg-[#292c34] rounded-t-lg px-3 py-1.5 flex items-center gap-2 max-w-[200px] min-w-[130px]">
                <PreviewIcon
                  size={16}
                  settings={settings}
                  imageSrc={darkImageSrc || imageSrc}
                />
                <span className="text-[11px] text-[#e8eaed] font-medium truncate">
                  {displayAppName}
                </span>
              </div>
              <div className="px-2.5 py-1.5 text-[11px] text-slate-500 truncate hidden sm:block">
                {isEn ? "New Tab" : "Nueva pestaña"}
              </div>
            </div>
            <div className="px-3 py-2 bg-[#292c34] border-t border-white/5 flex items-center gap-2">
              <div className="flex-1 bg-[#17191f] rounded-full px-3 py-1 text-[11px] font-mono text-slate-400 truncate">
                https://{cleanDomain}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. GOOGLE SEARCH RESULT (SERP DESKTOP / MOBILE) */}
      <div className="bg-card border border-border rounded-2xl tactile-surface flex flex-col overflow-hidden">
        <div className="px-4 py-3.5 border-b border-border bg-muted/40 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Search className="w-4 h-4 text-primary shrink-0" />
            <div>
              <h3 className="text-sm font-bold font-heading text-foreground">
                {isEn ? "Google Search (SERP)" : "Resultado en Google (SERP)"}
              </h3>
              <p className="text-[11px] text-muted-foreground">
                {isEn ? "96×96 / 48×48 search badge" : "Insignia de 96×96 / 48×48 en buscadores"}
              </p>
            </div>
          </div>
          <div className="inline-flex p-0.5 rounded-lg bg-background border border-border font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setSerpMobile(false)}
              className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                !serpMobile
                  ? "bg-[#0c0e12] text-white font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              WEB
            </button>
            <button
              type="button"
              onClick={() => setSerpMobile(true)}
              className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                serpMobile
                  ? "bg-[#0c0e12] text-white font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              DARK
            </button>
          </div>
        </div>

        <div
          className={`p-5 flex-1 flex flex-col justify-center transition-colors ${
            serpMobile ? "bg-[#1f1f1f] text-[#e8eaed]" : "bg-white text-[#202124]"
          }`}
        >
          <div
            className={`rounded-xl p-4 border ${
              serpMobile
                ? "bg-[#28292a] border-white/10"
                : "bg-[#f8f9fa] border-black/5"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center p-1 border shrink-0 ${
                  serpMobile
                    ? "bg-[#303134] border-white/10"
                    : "bg-white border-black/10"
                }`}
              >
                <PreviewIcon
                  size={20}
                  settings={settings}
                  imageSrc={serpMobile && darkImageSrc ? darkImageSrc : imageSrc}
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[13px] font-medium truncate">
                  {displayAppName}
                </span>
                <span
                  className={`text-[11px] truncate ${
                    serpMobile ? "text-[#bdc1c6]" : "text-[#4d5156]"
                  }`}
                >
                  https://{cleanDomain} › {lang}
                </span>
              </div>
            </div>

            <p
              className={`text-[17px] font-medium mt-2 truncate ${
                serpMobile ? "text-[#8ab4f8]" : "text-[#1a0dab]"
              }`}
            >
              {displayAppName} — {isEn ? "Official Web App" : "Aplicación Web Oficial"}
            </p>
            <p
              className={`text-xs leading-relaxed mt-1 line-clamp-2 ${
                serpMobile ? "text-[#bdc1c6]" : "text-[#4d5156]"
              }`}
            >
              {isEn
                ? "Verify legibility at 18–24px inside Google's circular search result badge on both light and dark themes."
                : "Verifica la legibilidad a 18–24 px dentro de la insignia circular de Google en modo claro y oscuro."}
            </p>
          </div>
        </div>
      </div>

      {/* 3. iPHONE / iOS HOME SCREEN (REALISTIC WALLPAPER + NEIGHBOR APPS) */}
      <div className="bg-card border border-border rounded-2xl tactile-surface flex flex-col overflow-hidden">
        <div className="px-4 py-3.5 border-b border-border bg-muted/40 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold font-heading text-foreground">
              iPhone · iOS Home Screen
            </h3>
            <p className="text-[11px] text-muted-foreground">
              apple-touch-icon.png · 180×180 (Squircle 22.5%)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIosDarkWallpaper((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background border border-border text-[10px] font-mono font-semibold text-foreground cursor-pointer"
          >
            {iosDarkWallpaper ? (
              <>
                <Moon className="w-3 h-3 text-primary" />
                <span>DARK WALLPAPER</span>
              </>
            ) : (
              <>
                <Sun className="w-3 h-3 text-amber-600" />
                <span>LIGHT WALLPAPER</span>
              </>
            )}
          </button>
        </div>

        <div
          className={`p-6 flex flex-col items-center justify-between min-h-[255px] relative overflow-hidden transition-colors ${
            iosDarkWallpaper
              ? "bg-gradient-to-br from-[#0c1020] via-[#17213a] to-[#0f172a] text-white"
              : "bg-gradient-to-br from-[#e2e8f0] via-[#f1f5f9] to-[#cbd5e1] text-[#0c0e12]"
          }`}
        >
          <div className="w-full max-w-[290px] flex items-center justify-between text-[10px] font-mono opacity-80 mb-5">
            <span className="font-bold">9:41</span>
            <span className="w-16 h-4 rounded-full bg-black/85" aria-hidden="true" />
            <span>5G · 100%</span>
          </div>

          <div className="grid grid-cols-4 gap-4 w-full max-w-[290px] items-start">
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative shadow-[0_10px_24px_rgba(0,0,0,0.35)] rounded-[22.5%] ring-2 ring-[#ff4d00]/80 ring-offset-2 ring-offset-transparent">
                <PreviewIcon
                  size={58}
                  settings={{
                    ...settings,
                    backgroundColor:
                      settings.backgroundColor === "transparent"
                        ? "#ffffff"
                        : settings.backgroundColor,
                    backgroundRadius: 22.5,
                  }}
                  imageSrc={imageSrc}
                  forceSolidBg
                />
              </div>
              <span className="text-[10px] font-semibold truncate max-w-[66px]">
                {displayShortName}
              </span>
            </div>

            {[
              { name: "Safari", bg: "bg-gradient-to-b from-sky-400 to-blue-600" },
              { name: "Notes", bg: "bg-gradient-to-b from-amber-300 to-amber-500" },
              { name: "Photos", bg: "bg-gradient-to-br from-rose-400 via-amber-300 to-indigo-500" },
            ].map((app) => (
              <div
                key={app.name}
                className="flex flex-col items-center gap-1.5 opacity-60"
              >
                <div
                  className={`w-[58px] h-[58px] rounded-[22.5%] ${app.bg} shadow-md`}
                />
                <span className="text-[10px] font-medium">{app.name}</span>
              </div>
            ))}
          </div>

          <div
            className={`mt-6 w-full max-w-[290px] h-11 rounded-2xl border backdrop-blur-md flex items-center justify-around px-4 ${
              iosDarkWallpaper
                ? "bg-white/10 border-white/15"
                : "bg-white/60 border-black/10"
            }`}
          >
            <span className="w-7 h-7 rounded-lg bg-emerald-500/80" />
            <span className="w-7 h-7 rounded-lg bg-blue-500/80" />
            <span className="w-7 h-7 rounded-lg bg-rose-500/80" />
            <span className="w-7 h-7 rounded-lg bg-slate-500/80" />
          </div>
        </div>
      </div>

      {/* 4. ANDROID ADAPTIVE LAUNCHER & PWA SPLASH */}
      <div className="bg-card border border-border rounded-2xl tactile-surface flex flex-col overflow-hidden">
        <div className="px-4 py-3.5 border-b border-border bg-muted/40 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold font-heading text-foreground">
              Android Adaptive &amp; PWA
            </h3>
            <p className="text-[11px] text-muted-foreground">
              192 / 512 PNG · Maskable + Splash Screen
            </p>
          </div>
          <div className="inline-flex p-0.5 rounded-lg bg-background border border-border font-mono text-[10px]">
            {(Object.keys(ANDROID_SHAPE_STYLES) as AndroidShape[]).map((shape) => (
              <button
                key={shape}
                type="button"
                onClick={() => setAndroidShape(shape)}
                className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                  androidShape === shape
                    ? "bg-[#0c0e12] text-white font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isEn
                  ? ANDROID_SHAPE_STYLES[shape].labelEn
                  : ANDROID_SHAPE_STYLES[shape].labelEs}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 bg-[#0c0e12] text-white flex-1 grid grid-cols-2 gap-4 items-center min-h-[255px]">
          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#141822] border border-white/10 h-full">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-3">
              ADAPTIVE ICON
            </span>
            <div
              className="relative w-[72px] h-[72px] shadow-xl overflow-hidden flex items-center justify-center transition-all duration-200 border border-white/15"
              style={{
                borderRadius: ANDROID_SHAPE_STYLES[androidShape].radius,
                backgroundColor:
                  settings.backgroundColor === "transparent"
                    ? settings.manifestBackgroundColor
                    : settings.backgroundColor,
              }}
            >
              <PreviewIcon
                size={72}
                settings={{
                  ...settings,
                  padding: Math.max(settings.padding, 14),
                  backgroundColor: "transparent",
                  backgroundRadius: 0,
                }}
                imageSrc={imageSrc}
              />
              {showSafeZone && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-[#ff4d00]"
                />
              )}
            </div>
            <span className="text-[11px] font-medium text-slate-200 mt-2.5 truncate max-w-[110px]">
              {displayShortName}
            </span>
          </div>

          <div
            className="rounded-xl border border-white/15 overflow-hidden flex flex-col h-full min-h-[190px] shadow-lg"
            style={{ backgroundColor: settings.manifestBackgroundColor }}
          >
            <div
              className="h-5 px-2.5 flex items-center justify-between text-[9px] font-mono text-white/90"
              style={{ backgroundColor: settings.themeColor }}
            >
              <span>PWA</span>
              <span>{settings.display}</span>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center p-4 gap-2.5">
              <PreviewIcon size={48} settings={settings} imageSrc={imageSrc} />
              <span className="text-[11px] font-heading font-bold truncate max-w-[120px] px-2 py-0.5 rounded bg-black/30 text-white">
                {displayAppName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
