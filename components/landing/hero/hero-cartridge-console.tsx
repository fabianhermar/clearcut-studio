"use client";

import React from "react";
import { STUDIO_TOOLS } from "@/lib/tools-catalog";
import { ToolIcon } from "@/components/studio/tool-icon";
import { ArrowUpRight, Sparkles, Upload } from "lucide-react";
import { LENSES, type ActiveLensSlug } from "./hero-constants";

interface HeroCartridgeConsoleProps {
  activeLens: ActiveLensSlug;
  isEs: boolean;
  currentToolShortName: string;
  onSwitchLens: (slug: ActiveLensSlug) => void;
  onLaunchTool: (slug: ActiveLensSlug) => void;
  onTriggerUpload: () => void;
}

export function HeroCartridgeConsole({
  activeLens,
  isEs,
  currentToolShortName,
  onSwitchLens,
  onLaunchTool,
  onTriggerUpload,
}: HeroCartridgeConsoleProps) {
  return (
    <div className="lg:col-span-4 bg-[#10131b] p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between gap-4 border-t lg:border-t-0 border-[#242936]">
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#242936]">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            {isEs ? "06 // SELECTOR DE LENTES" : "06 // LENS SELECTOR"}
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-[#181d29] border border-[#283044]">
            {isEs ? "TECLAS 1–6" : "KEYS 1–6"}
          </span>
        </div>

        {/* 6 Tactile Hardware Cartridges (2 cols on small screens, 1 stacked precision rail on lg) */}
        <div
          role="tablist"
          aria-label={
            isEs
              ? "Explorar las 6 herramientas locales de ClearCut Studio"
              : "Explore ClearCut Studio's 6 local tools"
          }
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5"
        >
          {LENSES.map((lens) => {
            const tool =
              STUDIO_TOOLS.find((t) => t.slug === lens.slug) || STUDIO_TOOLS[0];
            const copy = isEs ? tool.es : tool.en;
            const isActive = activeLens === lens.slug;

            return (
              <button
                key={lens.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSwitchLens(lens.slug)}
                onDoubleClick={() => onLaunchTool(lens.slug)}
                className={`group w-full text-left px-3 py-2 sm:py-2.5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 active:translate-y-px ${
                  isActive
                    ? "bg-[#192030] border-[#1e40ff] text-white shadow-[0_0_0_1px_rgba(30,64,255,0.35)]"
                    : "bg-[#141822]/70 border-[#222838] text-slate-300 hover:bg-[#181d2a] hover:border-[#323a50] hover:text-white"
                }`}
              >
                {/* Mechanical Index + Status LED + Mobile Icon */}
                <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-1 shrink-0 w-full sm:w-5">
                  <div className="flex sm:flex-col items-center gap-1.5 sm:gap-1">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? "text-[#60a5fa]" : "text-slate-500"
                      }`}
                    >
                      {lens.code}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-[#ff4d00] shadow-[0_0_6px_#ff4d00]"
                          : "bg-white/15 group-hover:bg-white/35"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <ToolIcon
                    slug={lens.slug}
                    className={`w-3.5 h-3.5 sm:hidden ${
                      isActive ? "text-[#60a5fa]" : "text-slate-400"
                    }`}
                  />
                </div>

                {/* Tool Icon Box (Tablet/Desktop) */}
                <div
                  className={`hidden sm:flex w-8 h-8 rounded-lg items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? "bg-[#1e40ff] text-white"
                      : "bg-[#0c0e12] text-slate-400 border border-[#242936] group-hover:text-white"
                  }`}
                >
                  <ToolIcon slug={lens.slug} className="w-4 h-4" />
                </div>

                {/* Tool Name & Technical Spec */}
                <div className="min-w-0 flex-1 w-full">
                  <div className="text-xs sm:text-[13px] font-heading font-bold truncate leading-tight">
                    {copy.shortName}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 truncate mt-0.5">
                    {isEs ? lens.specEs : lens.specEn}
                  </div>
                </div>

                {/* Quick Launch Arrow on Active */}
                {isActive && (
                  <span
                    className="hidden lg:inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/10 text-white shrink-0"
                    aria-hidden="true"
                  >
                    <Sparkles className="w-3 h-3 text-[#ff4d00]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile Launch + Direct Drop Slot */}
      <div className="pt-3 border-t border-[#242936] space-y-2">
        <button
          type="button"
          onClick={() => onLaunchTool(activeLens)}
          className="w-full py-3 px-4 rounded-xl bg-[#1e40ff] hover:bg-[#1530cc] active:translate-y-px text-white font-accent font-bold text-xs sm:text-sm flex items-center justify-between gap-2 transition-all cursor-pointer shadow-[0_10px_25px_-10px_rgba(30,64,255,0.75)]"
        >
          <span className="truncate">
            {isEs
              ? `Usar ${currentToolShortName} ahora`
              : `Launch ${currentToolShortName} now`}
          </span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </button>

        <button
          type="button"
          onClick={onTriggerUpload}
          className="w-full py-2.5 px-3.5 rounded-xl bg-[#0c0e12] hover:bg-[#161a24] border border-dashed border-[#2f374d] hover:border-[#60a5fa] text-slate-300 hover:text-white font-mono text-[11px] flex items-center justify-between gap-2 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Upload className="w-3.5 h-3.5 text-[#ff4d00] shrink-0" />
            <span className="truncate">
              {isEs
                ? "Arrastra una foto aquí o pega ⌘V"
                : "Drop any photo here or paste ⌘V"}
            </span>
          </span>
          <span className="text-[10px] text-emerald-400 shrink-0">0 B</span>
        </button>
      </div>
    </div>
  );
}
