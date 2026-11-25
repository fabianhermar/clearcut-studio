"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ChevronDown, Check, KeyRound, Search, Sparkles, X } from "lucide-react";
import {
  getProviderMeta,
  groupModelsByFamily,
  hasProviderKey,
} from "@/lib/ai-studio/providers";
import type { AiModelSpec, ApiKeyVault } from "@/lib/ai-studio/types";

interface ModelSelectorProps {
  models: AiModelSpec[];
  selectedModelId: string;
  onSelect: (modelId: string) => void;
  vault: ApiKeyVault;
  onOpenApiVault?: () => void;
  lang?: string;
  align?: "left" | "right";
  fullWidth?: boolean;
}

export function ModelSelector({
  models,
  selectedModelId,
  onSelect,
  vault,
  onOpenApiVault,
  lang = "es",
  fullWidth = false,
}: ModelSelectorProps) {
  const isEn = lang === "en";
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selectedModel = models.find((m) => m.id === selectedModelId) || models[0];
  const selectedReady = selectedModel ? hasProviderKey(vault, selectedModel.provider) : false;
  const selectedProviderMeta = selectedModel ? getProviderMeta(selectedModel.provider) : null;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return models;
    return models.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.family.toLowerCase().includes(q) ||
        m.descriptionEs.toLowerCase().includes(q) ||
        m.descriptionEn.toLowerCase().includes(q)
    );
  }, [models, query]);

  const groups = useMemo(() => groupModelsByFamily(filteredModels), [filteredModels]);

  if (!selectedModel) return null;

  return (
    <>
      {/* Trigger Pill */}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`h-10 px-3.5 rounded-full bg-background hover:bg-muted/80 border transition-all inline-flex items-center justify-between gap-2.5 cursor-pointer ${
          open ? "border-primary ring-2 ring-primary/15" : "border-border"
        } ${fullWidth ? "w-full" : "w-full sm:w-auto max-w-full sm:max-w-[360px]"}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-white"
            style={{
              backgroundColor: selectedReady
                ? "#0f766e"
                : selectedProviderMeta?.accentHex || "#94a3b8",
            }}
          />
          <div className="min-w-0 text-left leading-tight">
            <div className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground truncate">
              {selectedModel.family}
            </div>
            <div className="text-xs font-bold font-heading text-foreground truncate">
              {selectedModel.name}
            </div>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
      </button>

      {/* Responsive Centered Modal (Mobile & Desktop friendly — zero side distortion!) */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? "Select AI Model" : "Seleccionar Modelo IA"}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-[#0c0e12]/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-2xl max-h-[88vh] sm:max-h-[82vh] bg-card border border-border rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header + Search */}
            <div className="p-4 sm:p-5 border-b border-border bg-[#faf9f5] space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-primary inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {isEn ? "SELECT MODEL BY PROVIDER" : "SELECCIONAR MODELO POR PROVEEDOR"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {groups.length} {isEn ? "sections" : "secciones"} · {filteredModels.length}{" "}
                    {isEn ? "models" : "modelos"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={isEn ? "Close" : "Cerrar"}
                  className="p-2 rounded-full bg-card hover:bg-muted border border-border text-foreground cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {models.length > 5 && (
                <div className="relative">
                  <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      isEn
                        ? "Search Nano Banana, Flux, Seedream, Midjourney, Veo, Kling..."
                        : "Buscar Nano Banana, Flux, Seedream, Midjourney, Veo, Kling..."
                    }
                    className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary"
                  />
                </div>
              )}
            </div>

            {/* Scrollable Provider Sections */}
            <div
              role="listbox"
              className="flex-1 overflow-y-auto divide-y divide-border/80 p-2 sm:p-3"
            >
              {groups.length === 0 ? (
                <div className="p-8 text-center text-xs text-muted-foreground">
                  {isEn
                    ? "No matching models found."
                    : "No se encontraron modelos con ese filtro."}
                </div>
              ) : (
                groups.map((group, groupIdx) => {
                  const providerMeta = getProviderMeta(group.provider);
                  const ready = hasProviderKey(vault, group.provider);

                  return (
                    <div key={group.family} className="py-3 first:pt-1 space-y-1.5">
                      {/* Section Header */}
                      <div className="px-2 py-1 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: providerMeta.accentHex }}
                          />
                          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-foreground truncate">
                            {String(groupIdx + 1).padStart(2, "0")} // {group.family}
                          </span>
                        </div>

                        {ready ? (
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-800 border border-emerald-600/25 whitespace-nowrap shrink-0">
                            {isEn ? "KEY READY" : "KEY ACTIVA"}
                          </span>
                        ) : onOpenApiVault ? (
                          <button
                            type="button"
                            onClick={() => {
                              setOpen(false);
                              onOpenApiVault();
                            }}
                            className="inline-flex items-center gap-1 text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#ff4d00]/10 hover:bg-[#ff4d00]/20 text-[#b83700] border border-[#ff4d00]/25 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <KeyRound className="w-2.5 h-2.5" />
                            <span>+ {providerMeta.shortName}</span>
                          </button>
                        ) : null}
                      </div>

                      {/* Models inside this Section */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {group.models.map((model) => {
                          const isSelected = model.id === selectedModel.id;
                          return (
                            <button
                              key={model.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                onSelect(model.id);
                                setOpen(false);
                                setQuery("");
                              }}
                              className={`w-full p-3 rounded-xl border text-left transition-all flex items-start justify-between gap-2 cursor-pointer ${
                                isSelected
                                  ? "bg-[#0c0e12] border-[#0c0e12] text-white shadow-soft"
                                  : "bg-background/60 hover:bg-background border-border/70 hover:border-primary/40 text-foreground"
                              }`}
                            >
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-xs font-bold font-heading">
                                    {model.name}
                                  </span>
                                  <span
                                    className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                      isSelected
                                        ? "bg-[#1e40ff] text-white"
                                        : "bg-muted text-muted-foreground"
                                    }`}
                                  >
                                    {isEn ? model.badgeEn : model.badgeEs}
                                  </span>
                                </div>

                                <p
                                  className={`text-[11px] leading-snug ${
                                    isSelected ? "text-slate-300" : "text-muted-foreground"
                                  }`}
                                >
                                  {isEn ? model.descriptionEn : model.descriptionEs}
                                </p>

                                {model.featureTags && model.featureTags.length > 0 && (
                                  <div className="flex flex-wrap gap-1 pt-0.5">
                                    {model.featureTags.map((tag) => (
                                      <span
                                        key={tag}
                                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                                          isSelected
                                            ? "border-white/20 text-slate-300"
                                            : "border-border text-muted-foreground bg-card"
                                        }`}
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {isSelected && (
                                <Check className="w-4 h-4 text-[#60a5fa] shrink-0 mt-0.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
