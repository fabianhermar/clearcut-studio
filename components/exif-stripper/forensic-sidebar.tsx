"use client";

import { useState, useMemo } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Camera,
  MapPin,
  Calendar,
  Cpu,
  CheckCircle2,
  SlidersHorizontal,
  Search,
  Copy,
  Check,
  Lock,
  ExternalLink,
  Scan,
  Download,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  StripResult,
  StripOptions,
  ExifCategory,
  ExifOutputFormat,
} from "./types";
import { formatBytes } from "./stripper";

export type ForensicSidebarTab = "summary" | "metadata" | "export";
type FilterCat = "all" | ExifCategory;

interface ForensicSidebarProps {
  isEn: boolean;
  result: StripResult;
  options: StripOptions;
  onOptionsChange: React.Dispatch<React.SetStateAction<StripOptions>>;
  sidebarTab: ForensicSidebarTab;
  onSidebarTabChange: (tab: ForensicSidebarTab) => void;
  anonymizeName: boolean;
  onAnonymizeChange: (value: boolean) => void;
  outputFileName: string;
  onDownload: () => void;
  copiedAudit: boolean;
  onCopyAudit: () => void;
}

export function ForensicSidebar({
  isEn,
  result,
  options,
  onOptionsChange,
  sidebarTab,
  onSidebarTabChange,
  anonymizeName,
  onAnonymizeChange,
  outputFileName,
  onDownload,
  copiedAudit,
  onCopyAudit,
}: ForensicSidebarProps) {
  const [filterCat, setFilterCat] = useState<FilterCat>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return result.rawEntries.filter((entry) => {
      if (filterCat !== "all" && entry.category !== filterCat) return false;
      if (
        q &&
        !entry.key.toLowerCase().includes(q) &&
        !entry.value.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [result.rawEntries, filterCat, searchQuery]);

  const riskLevel = result.assessment.level;
  const hasGps = Boolean(
    result.exifData?.latitude != null && result.exifData?.longitude != null
  );

  return (
    <aside className="w-full lg:w-[375px] border-t lg:border-t-0 lg:border-r border-border bg-card flex flex-col shrink-0 order-2 lg:order-1 lg:overflow-y-auto">
      {/* Sidebar Tab Switcher */}
      <div className="p-3 border-b border-border bg-background/60">
        <div
          role="tablist"
          aria-label={isEn ? "EXIF Inspector sections" : "Secciones del inspector EXIF"}
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-border"
        >
          {(
            [
              { id: "summary", icon: ShieldCheck, label: isEn ? "Summary" : "Resumen" },
              {
                id: "metadata",
                icon: Scan,
                label: isEn
                  ? `Tags (${result.assessment.totalTags})`
                  : `Datos (${result.assessment.totalTags})`,
              },
              { id: "export", icon: SlidersHorizontal, label: isEn ? "Export" : "Exportar" },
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
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: PRIVACY RISK SUMMARY */}
      {sidebarTab === "summary" && (
        <div className="p-5 space-y-5">
          {/* Darkroom Forensic Verdict Card */}
          <div className="rounded-2xl bg-[#0c0e12] text-white border border-[#242936] p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                FORENSIC AUDIT // RESULT
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{result.verifiedClean ? "0 EXIF" : "CLEAN"}</span>
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  riskLevel === "high"
                    ? "bg-[#ff4d00]/15 border-[#ff4d00]/40 text-[#ff834d]"
                    : riskLevel === "medium"
                    ? "bg-amber-500/15 border-amber-400/40 text-amber-300"
                    : "bg-emerald-500/15 border-emerald-400/40 text-emerald-400"
                }`}
              >
                {riskLevel === "clean" ? (
                  <ShieldCheck className="w-5 h-5" />
                ) : (
                  <ShieldAlert className="w-5 h-5" />
                )}
              </div>
              <div>
                <h2 className="text-sm font-heading font-bold text-white leading-snug">
                  {riskLevel === "high"
                    ? isEn
                      ? "High-Risk Leaks Scrubbed"
                      : "Fugas críticas eliminadas"
                    : riskLevel === "medium"
                    ? isEn
                      ? "Private Metadata Stripped"
                      : "Metadatos privados purgados"
                    : isEn
                    ? "Clean Pixel Buffer Verified"
                    : "Buffer de píxeles limpio"}
                </h2>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {result.assessment.totalTags > 0
                    ? isEn
                      ? `${result.assessment.totalTags} embedded tags detected in source and completely removed from output.`
                      : `Se detectaron ${result.assessment.totalTags} etiquetas ocultas en el origen y se purgaron al 100%.`
                    : isEn
                    ? "No readable EXIF/GPS tags found. Freshly re-encoded pixel copy is ready."
                    : "No se encontraron etiquetas EXIF/GPS legibles. Copia limpia re-codificada lista."}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Privacy Category Status Cards */}
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Privacy Categories Scanned" : "Categorías auditadas"}
            </Label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  {
                    icon: MapPin,
                    label: isEn ? "GPS Location" : "Ubicación GPS",
                    found: result.assessment.hasGps,
                    highRisk: true,
                  },
                  {
                    icon: Camera,
                    label: isEn ? "Camera & Lens" : "Cámara y Lente",
                    found: result.assessment.hasCamera,
                    highRisk: false,
                  },
                  {
                    icon: Calendar,
                    label: isEn ? "Timestamps" : "Fecha y Hora",
                    found: result.assessment.hasDates,
                    highRisk: false,
                  },
                  {
                    icon: Cpu,
                    label: isEn ? "Software / ID" : "Software / Autor",
                    found: result.assessment.hasSoftwareOrAuthor,
                    highRisk: false,
                  },
                ] as const
              ).map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.label}
                    className={`p-3 rounded-xl border flex flex-col justify-between gap-2 ${
                      cat.found
                        ? cat.highRisk
                          ? "bg-destructive/5 border-destructive/30"
                          : "bg-amber-500/5 border-amber-500/30"
                        : "bg-background border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        className={`w-4 h-4 ${
                          cat.found
                            ? cat.highRisk
                              ? "text-destructive"
                              : "text-amber-600"
                            : "text-muted-foreground"
                        }`}
                      />
                      <span
                        className={`font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                          cat.found
                            ? "bg-emerald-500/15 text-emerald-800 border border-emerald-600/20"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {cat.found
                          ? isEn
                            ? "SCRUBBED"
                            : "PURGADO"
                          : isEn
                          ? "NONE"
                          : "LIMPIO"}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-foreground">
                      {cat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* File Telemetry Summary */}
          <div className="rounded-xl border border-border bg-background divide-y divide-border/70 text-xs">
            <div className="px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-muted-foreground">
                {isEn ? "Original file" : "Archivo original"}
              </span>
              <span className="font-mono font-semibold text-foreground">
                {formatBytes(result.originalSize)}
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-muted-foreground">
                {isEn ? "Sanitized output" : "Salida limpia"}
              </span>
              <span className="font-mono font-bold text-emerald-700">
                {formatBytes(result.cleanSize)} ·{" "}
                {result.outputType.split("/")[1].toUpperCase()}
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-muted-foreground">
                {isEn ? "Network traffic" : "Envío a servidores"}
              </span>
              <span className="font-mono font-bold text-emerald-700">
                0 B · LOCAL
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onDownload}
            className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>
              {isEn
                ? "Download sanitized image"
                : "Descargar imagen sin metadatos"}
            </span>
          </button>
        </div>
      )}

      {/* TAB 2: FORENSIC METADATA INSPECTOR */}
      {sidebarTab === "metadata" && (
        <div className="p-5 space-y-4">
          {hasGps &&
            result.exifData?.latitude != null &&
            result.exifData?.longitude != null && (
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-destructive">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {isEn
                        ? "GPS Coordinates Exposed!"
                        : "¡Coordenadas GPS detectadas!"}
                    </span>
                  </span>
                  <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                    {isEn ? "REMOVED" : "BORRADO"}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-destructive font-semibold">
                  {result.exifData.latitude.toFixed(6)}°,{" "}
                  {result.exifData.longitude.toFixed(6)}°
                </p>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${result.exifData.latitude}&mlon=${result.exifData.longitude}#map=15/${result.exifData.latitude}/${result.exifData.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-destructive hover:underline"
                >
                  <span>
                    {isEn
                      ? "Inspect leaked pin on OpenStreetMap"
                      : "Ver ubicación filtrada en mapa"}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

          <div className="space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? "Filter EXIF tags..." : "Buscar etiqueta EXIF..."}
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: "all", label: isEn ? "All" : "Todos" },
                  { id: "gps", label: "GPS" },
                  { id: "camera", label: isEn ? "Camera" : "Cámara" },
                  { id: "datetime", label: isEn ? "Dates" : "Fechas" },
                  { id: "software", label: "Software" },
                ] as Array<{ id: FilterCat; label: string }>
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilterCat(c.id)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-bold border cursor-pointer transition-colors ${
                    filterCat === c.id
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {filteredEntries.length > 0 ? (
            <ul className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {filteredEntries.map((entry) => (
                <li
                  key={entry.key}
                  className="p-2.5 rounded-xl border border-border bg-background flex items-start justify-between gap-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          entry.risk === "high"
                            ? "bg-destructive"
                            : entry.risk === "medium"
                            ? "bg-amber-500"
                            : "bg-slate-400"
                        }`}
                      />
                      <span className="font-mono text-[10px] font-bold text-muted-foreground uppercase truncate">
                        {entry.key}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-foreground/80 line-through decoration-destructive/60 break-all">
                      {entry.value}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/12 text-emerald-800 border border-emerald-600/20 shrink-0">
                    {isEn ? "STRIPPED" : "PURGADO"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-10 px-4 text-center rounded-2xl bg-background border border-border space-y-2">
              <ShieldCheck className="w-7 h-7 text-emerald-700 mx-auto" />
              <p className="text-xs font-bold text-foreground">
                {result.assessment.totalTags === 0
                  ? isEn
                    ? "Zero hidden EXIF tags found"
                    : "Sin etiquetas EXIF ocultas"
                  : isEn
                  ? "No tags match this filter"
                  : "Ninguna etiqueta coincide con el filtro"}
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: EXPORT & ANONYMIZATION SETTINGS */}
      {sidebarTab === "export" && (
        <div className="p-5 space-y-5">
          <div className="space-y-2">
            <Label className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              {isEn ? "Output Format" : "Formato de salida"}
            </Label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "original", label: isEn ? "Original" : "Original" },
                  { id: "jpeg", label: "JPEG" },
                  { id: "png", label: "PNG" },
                  { id: "webp", label: "WebP" },
                ] as Array<{ id: ExifOutputFormat; label: string }>
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() =>
                    onOptionsChange((o) => ({ ...o, format: fmt.id }))
                  }
                  className={`py-2 px-3 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                    options.format === fmt.id
                      ? "bg-[#0c0e12] text-white border-[#0c0e12]"
                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          {result.outputType !== "image/png" && (
            <div className="space-y-2.5">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-muted-foreground uppercase font-bold">
                  {isEn ? "Re-encode Quality" : "Calidad de exportación"}
                </span>
                <span className="font-bold text-foreground">{options.quality}%</span>
              </div>
              <Slider
                min={70}
                max={100}
                step={1}
                value={[options.quality]}
                onValueChange={([val]) =>
                  onOptionsChange((o) => ({ ...o, quality: val }))
                }
              />
            </div>
          )}

          <div className="space-y-2.5 pt-3 border-t border-border">
            <label className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-border bg-background cursor-pointer">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {isEn ? "Anonymize Filename" : "Anonimizar nombre de archivo"}
                  </span>
                </span>
                <span className="text-[11px] text-muted-foreground block leading-relaxed">
                  {isEn
                    ? "Replaces names like IMG_20261014.jpg that can still leak capture dates."
                    : "Oculta nombres como IMG_20261014.jpg que también delatan la fecha de captura."}
                </span>
              </div>
              <input
                type="checkbox"
                checked={anonymizeName}
                onChange={(e) => onAnonymizeChange(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[#1e40ff] cursor-pointer shrink-0"
              />
            </label>

            <div className="px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#242936] font-mono text-[11px] text-emerald-400 truncate">
              {outputFileName}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={onDownload}
              className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                {isEn ? "Download sanitized image" : "Descargar imagen limpia"}
              </span>
            </button>

            <button
              type="button"
              onClick={onCopyAudit}
              className="w-full py-2.5 px-4 rounded-xl bg-background hover:bg-muted border border-border text-foreground font-mono text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedAudit ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{isEn ? "Audit JSON copied" : "Informe JSON copiado"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {isEn
                      ? "Copy Forensic Audit JSON"
                      : "Copiar informe forense JSON"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
