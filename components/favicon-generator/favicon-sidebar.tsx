"use client";

import { useRef } from "react";
import {
  SlidersHorizontal,
  Smartphone,
  FolderCog,
  Shield,
  Moon,
  X,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { FaviconSettings } from "./types";
import { resolveAssetUrl } from "./generator";
import {
  BG_SWATCHES,
  DISPLAY_MODES,
  PATH_PRESETS,
  PlannedFile,
  SidebarTab,
} from "./constants";
import { PreviewIcon } from "./preview-icon";

interface FaviconSidebarProps {
  isEn: boolean;
  imageSrc: string;
  darkImageSrc: string | null;
  onDarkImageChange: (src: string | null) => void;
  settings: FaviconSettings;
  onSettingsChange: React.Dispatch<React.SetStateAction<FaviconSettings>>;
  sidebarTab: SidebarTab;
  onSidebarTabChange: (tab: SidebarTab) => void;
  showSafeZone: boolean;
  onToggleSafeZone: () => void;
  displayShortName: string;
  normalizedPath: string;
  plannedFiles: PlannedFile[];
}

export function FaviconSidebar({
  isEn,
  imageSrc,
  darkImageSrc,
  onDarkImageChange,
  settings,
  onSettingsChange,
  sidebarTab,
  onSidebarTabChange,
  showSafeZone,
  onToggleSafeZone,
  displayShortName,
  normalizedPath,
  plannedFiles,
}: FaviconSidebarProps) {
  const darkFileInputRef = useRef<HTMLInputElement>(null);

  const handleDarkFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onDarkImageChange(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <aside className="w-full lg:w-[360px] border-t lg:border-t-0 lg:border-r border-border bg-card flex flex-col shrink-0 order-2 lg:order-1 lg:overflow-y-auto">
      {/* Sidebar Tab Rail */}
      <div className="p-3 border-b border-border bg-background/60">
        <div
          role="tablist"
          aria-label={isEn ? "Configuration sections" : "Secciones de configuración"}
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-border"
        >
          {(
            [
              { id: "design", icon: SlidersHorizontal, label: isEn ? "Design" : "Diseño" },
              { id: "pwa", icon: Smartphone, label: "PWA" },
              { id: "paths", icon: FolderCog, label: isEn ? "Paths" : "Rutas" },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = sidebarTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSidebarTabChange(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0c0e12] text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: DESIGN & OPTICS */}
      {sidebarTab === "design" && (
        <div className="p-5 space-y-6">
          {/* Live Optical Specimen Box */}
          <div className="rounded-2xl bg-[#0c0e12] border border-[#242936] p-4 flex items-center justify-between gap-4 text-white">
            <div className="relative w-16 h-16 rounded-xl checkerboard-dark border border-white/15 flex items-center justify-center overflow-hidden shrink-0">
              <PreviewIcon size={56} settings={settings} imageSrc={imageSrc} />
              {showSafeZone && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-[#ff4d00]"
                />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                MASTER // 512×512 PNG
              </div>
              <div className="text-xs font-semibold text-white truncate">
                {displayShortName}
              </div>
              <button
                type="button"
                onClick={onToggleSafeZone}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[10px] border transition-colors cursor-pointer ${
                  showSafeZone
                    ? "bg-[#ff4d00]/20 border-[#ff4d00] text-[#ff834d]"
                    : "bg-white/5 border-white/10 text-slate-300 hover:text-white"
                }`}
              >
                <Shield className="w-3 h-3" />
                <span>
                  {isEn ? "80% Safe-Zone Guide" : "Guía Safe-Zone 80%"}
                </span>
              </button>
            </div>
          </div>

          {/* Padding Slider + Presets */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Internal Margin" : "Margen interno"}
              </Label>
              <span className="text-xs font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border text-foreground tabular-nums">
                {settings.padding}%
              </span>
            </div>
            <Slider
              min={0}
              max={40}
              step={1}
              value={[settings.padding]}
              onValueChange={([val]) =>
                onSettingsChange((s) => ({ ...s, padding: val }))
              }
            />
            <div className="grid grid-cols-4 gap-1.5">
              {[0, 8, 16, 24].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onSettingsChange((s) => ({ ...s, padding: p }))}
                  className={`py-1 rounded-md font-mono text-[10px] font-semibold border transition-colors cursor-pointer ${
                    settings.padding === p
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {p}%
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius Slider + Presets */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Corner Radius" : "Radio de esquinas"}
              </Label>
              <span className="text-xs font-mono font-bold bg-muted px-2 py-0.5 rounded border border-border text-foreground tabular-nums">
                {settings.backgroundRadius}%
              </span>
            </div>
            <Slider
              min={0}
              max={50}
              step={1}
              value={[settings.backgroundRadius]}
              onValueChange={([val]) =>
                onSettingsChange((s) => ({ ...s, backgroundRadius: val }))
              }
            />
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { val: 0, label: isEn ? "Square" : "Recto" },
                { val: 18, label: "18%" },
                { val: 28, label: "Squircle" },
                { val: 50, label: isEn ? "Circle" : "Círculo" },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() =>
                    onSettingsChange((s) => ({ ...s, backgroundRadius: opt.val }))
                  }
                  className={`py-1 rounded-md font-mono text-[10px] font-semibold border transition-colors cursor-pointer ${
                    settings.backgroundRadius === opt.val
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Image Scaling */}
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Image Fit" : "Ajuste de imagen"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {(["contain", "cover"] as const).map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() =>
                    onSettingsChange((s) => ({ ...s, imageScaling: fit }))
                  }
                  className={`py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    settings.imageScaling === fit
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {fit === "contain"
                    ? isEn
                      ? "Contain (Full)"
                      : "Contener (Completo)"
                    : isEn
                    ? "Cover (Fill)"
                    : "Cubrir (Rellenar)"}
                </button>
              ))}
            </div>
          </div>

          {/* Background Fill + Quick Swatches */}
          <div className="space-y-2.5">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Background Fill" : "Fondo del icono"}
            </Label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onSettingsChange((s) => ({ ...s, backgroundColor: "transparent" }))
                }
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  settings.backgroundColor === "transparent"
                    ? "bg-primary text-white border-primary"
                    : "bg-background text-foreground border-border hover:bg-muted"
                }`}
              >
                {isEn ? "Transparent" : "Transparente"}
              </button>
              <input
                type="color"
                aria-label={isEn ? "Select background color" : "Seleccionar color de fondo"}
                value={
                  settings.backgroundColor === "transparent"
                    ? "#ffffff"
                    : settings.backgroundColor
                }
                onChange={(e) =>
                  onSettingsChange((s) => ({ ...s, backgroundColor: e.target.value }))
                }
                className="w-8 h-8 rounded-lg border border-border cursor-pointer p-0.5 bg-card"
              />
              <div className="flex items-center gap-1.5">
                {BG_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() =>
                      onSettingsChange((s) => ({ ...s, backgroundColor: hex }))
                    }
                    aria-label={`Color ${hex}`}
                    className={`w-6 h-6 rounded-md border transition-transform cursor-pointer hover:scale-110 ${
                      settings.backgroundColor.toLowerCase() === hex
                        ? "ring-2 ring-primary ring-offset-1 border-primary"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Dark Mode Variant */}
          <div className="space-y-2.5 pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                {isEn ? "Dark Mode Variant" : "Variante modo oscuro"}
              </Label>
              <span className="font-mono text-[10px] text-primary">
                prefers-color-scheme
              </span>
            </div>
            {darkImageSrc ? (
              <div className="flex items-center justify-between p-2.5 border border-border rounded-xl bg-muted/40">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#0c0e12] flex items-center justify-center overflow-hidden p-1 border border-white/10">
                    <img
                      src={darkImageSrc}
                      alt="Dark Icon"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-foreground block">
                      {isEn ? "Custom dark icon active" : "Icono oscuro activo"}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      favicon-dark-*.png
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onDarkImageChange(null)}
                  aria-label={isEn ? "Remove dark icon" : "Quitar icono oscuro"}
                  className="p-1.5 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => darkFileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold border border-dashed border-border rounded-xl text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors cursor-pointer"
                >
                  <Moon className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {isEn ? "Upload dark-tab icon" : "Subir icono para pestañas oscuras"}
                  </span>
                </button>
                <input
                  type="file"
                  ref={darkFileInputRef}
                  onChange={handleDarkFile}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PWA & MANIFEST SETTINGS */}
      {sidebarTab === "pwa" && (
        <div className="p-5 space-y-5">
          <div className="space-y-1.5">
            <Label
              htmlFor="favicon-app-name"
              className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider"
            >
              {isEn ? "App Name (manifest name)" : "Nombre de la app (name)"}
            </Label>
            <input
              id="favicon-app-name"
              type="text"
              value={settings.appName}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, appName: e.target.value }))
              }
              placeholder="ClearCut Studio"
              className="w-full text-xs font-medium bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="favicon-short-name"
                className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider"
              >
                {isEn ? "Short Name (home screen)" : "Nombre corto (short_name)"}
              </Label>
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  settings.shortName.length > 12
                    ? "text-[#ff4d00] font-bold"
                    : "text-muted-foreground"
                }`}
              >
                {settings.shortName.length}/12
              </span>
            </div>
            <input
              id="favicon-short-name"
              type="text"
              value={settings.shortName}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, shortName: e.target.value }))
              }
              placeholder="ClearCut"
              className="w-full text-xs font-medium bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="favicon-site-url"
              className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider"
            >
              {isEn ? "Preview Domain (SERP / Tab)" : "Dominio (vista previa SERP)"}
            </Label>
            <input
              id="favicon-site-url"
              type="text"
              value={settings.siteUrl}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, siteUrl: e.target.value }))
              }
              placeholder="studio.fabianh.me"
              className="w-full text-xs font-mono bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                theme_color
              </Label>
              <div className="flex items-center gap-2 p-1.5 rounded-lg border border-border bg-background">
                <input
                  type="color"
                  aria-label="Theme color"
                  value={settings.themeColor}
                  onChange={(e) =>
                    onSettingsChange((s) => ({ ...s, themeColor: e.target.value }))
                  }
                  className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-[11px] font-mono font-semibold text-foreground uppercase">
                  {settings.themeColor}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                background_color
              </Label>
              <div className="flex items-center gap-2 p-1.5 rounded-lg border border-border bg-background">
                <input
                  type="color"
                  aria-label="Manifest background color"
                  value={settings.manifestBackgroundColor}
                  onChange={(e) =>
                    onSettingsChange((s) => ({
                      ...s,
                      manifestBackgroundColor: e.target.value,
                    }))
                  }
                  className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="text-[11px] font-mono font-semibold text-foreground uppercase">
                  {settings.manifestBackgroundColor}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "PWA Display Mode" : "Modo de pantalla (display)"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {DISPLAY_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSettingsChange((s) => ({ ...s, display: mode }))}
                  className={`py-1.5 px-2.5 rounded-lg font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                    settings.display === mode
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="favicon-start-url"
              className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider"
            >
              start_url
            </Label>
            <input
              id="favicon-start-url"
              type="text"
              value={settings.startUrl}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, startUrl: e.target.value }))
              }
              placeholder="/"
              className="w-full text-xs font-mono bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-background cursor-pointer">
            <div>
              <span className="text-xs font-bold text-foreground block">
                {isEn ? "Include Windows Start Tile" : "Incluir Windows Start Tile"}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">
                mstile-150x150.png + browserconfig.xml
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.includeWindowsTile}
              onChange={(e) =>
                onSettingsChange((s) => ({
                  ...s,
                  includeWindowsTile: e.target.checked,
                }))
              }
              className="w-4 h-4 accent-[#1e40ff] cursor-pointer"
            />
          </label>
        </div>
      )}

      {/* TAB 3: PUBLIC PATH PREFIX & FILE MANIFEST */}
      {sidebarTab === "paths" && (
        <div className="p-5 space-y-5">
          <div className="space-y-2">
            <Label
              htmlFor="favicon-path-input"
              className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider"
            >
              {isEn ? "Public Path Prefix" : "Ruta pública de los favicons"}
            </Label>
            <input
              id="favicon-path-input"
              type="text"
              value={settings.path}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, path: e.target.value }))
              }
              placeholder="/favicon/"
              className="w-full text-xs font-mono bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PATH_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onSettingsChange((s) => ({ ...s, path: preset }))}
                  className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold border transition-colors cursor-pointer ${
                    normalizedPath === preset
                      ? "bg-primary text-white border-primary"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
              {isEn
                ? "All links in <head>, site.webmanifest, and Next.js metadata automatically resolve to:"
                : "Todos los enlaces en <head>, site.webmanifest y Next.js se resolverán automáticamente en:"}
            </p>
            <div className="px-3 py-2 rounded-lg bg-[#0c0e12] text-emerald-400 font-mono text-[11px] truncate border border-[#242936]">
              {resolveAssetUrl(settings.path, "favicon.ico")}
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {isEn ? "FILES IN ZIP BUNDLE" : "ARCHIVOS EN EL PAQUETE ZIP"}
              </span>
              <span className="font-mono text-[10px] font-bold text-primary">
                {plannedFiles.length} {isEn ? "files" : "archivos"}
              </span>
            </div>
            <div className="rounded-xl border border-border bg-background divide-y divide-border/70 max-h-[320px] overflow-y-auto">
              {plannedFiles.map((f) => (
                <div
                  key={f.name}
                  className="px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-mono"
                >
                  <span className="text-foreground truncate">
                    {resolveAssetUrl(settings.path, f.name)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[9px] shrink-0">
                    {f.size}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
