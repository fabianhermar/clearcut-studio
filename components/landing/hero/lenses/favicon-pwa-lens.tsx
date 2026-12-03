"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";

interface FaviconPwaLensProps {
  lang: string;
  faviconDark: boolean;
  onToggleFaviconDark: () => void;
}

export function FaviconPwaLens({
  lang,
  faviconDark,
  onToggleFaviconDark,
}: FaviconPwaLensProps) {
  return (
    <div className="absolute inset-0 darkroom-grid bg-[#0e1118] p-5 sm:p-6 flex flex-col justify-between">
      {/* Top Row: Theme Switcher */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
          16×16 · 32×32 · 180×180 · 512×512
        </span>
        <button
          type="button"
          onClick={onToggleFaviconDark}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#181d29] border border-white/15 hover:border-white/35 text-[10px] font-mono text-white cursor-pointer transition-colors"
        >
          {faviconDark ? (
            <>
              <Moon className="w-3 h-3 text-[#60a5fa]" />
              <span>DARK TAB</span>
            </>
          ) : (
            <>
              <Sun className="w-3 h-3 text-amber-400" />
              <span>LIGHT TAB</span>
            </>
          )}
        </button>
      </div>

      {/* Middle: Realistic Browser Tab + Google SERP + Mobile App Tiles */}
      <div className="grid sm:grid-cols-12 gap-3.5 my-auto py-3">
        {/* Browser Chrome Preview */}
        <div
          className={`sm:col-span-7 rounded-xl border overflow-hidden transition-colors ${
            faviconDark
              ? "bg-[#151923] border-white/15 text-white"
              : "bg-[#f4f3ef] border-[#dcdad0] text-[#0c0e12]"
          }`}
        >
          <div
            className={`px-3 pt-2.5 flex items-center gap-2 border-b ${
              faviconDark
                ? "border-white/10 bg-[#0f1219]"
                : "border-[#dcdad0] bg-[#e6e4dc]"
            }`}
          >
            <div className="flex items-center gap-1 pb-2">
              <span className="w-2 h-2 rounded-full bg-red-400/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
            </div>
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-[11px] font-medium ${
                faviconDark
                  ? "bg-[#151923] text-white"
                  : "bg-white text-[#0c0e12]"
              }`}
            >
              <img
                src="/favicon/favicon-96x96.png"
                alt="Favicon 16px preview"
                className="w-3.5 h-3.5 rounded-xs"
              />
              <span className="truncate">ClearCut Studio</span>
            </div>
          </div>
          <div className="p-3.5 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center p-1 shrink-0">
                <img
                  src="/favicon/favicon-96x96.png"
                  alt="Google SERP icon"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold truncate">
                  studio.fabianh.me
                </div>
                <div className="text-[10px] opacity-60 font-mono truncate">
                  https://studio.fabianh.me/{lang}
                </div>
              </div>
            </div>
            <div className="text-xs font-semibold text-[#1e40ff]">
              ClearCut Studio — Optical Image Workbench
            </div>
          </div>
        </div>

        {/* Mobile Homescreen + Package Sizes */}
        <div className="sm:col-span-5 rounded-xl bg-[#151923] border border-white/15 p-3.5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-around py-1">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-[13px] bg-white p-2 shadow-lg flex items-center justify-center">
                <img
                  src="/favicon/favicon-96x96.png"
                  alt="iOS icon"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-mono text-[9px] text-slate-400">
                iOS 180px
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-full bg-[#0c0e12] border border-white/20 p-2 shadow-lg flex items-center justify-center">
                <img
                  src="/favicon/favicon-96x96.png"
                  alt="Android icon"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-mono text-[9px] text-slate-400">
                PWA 512px
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-emerald-400">
            <span>MANIFEST + ICO</span>
            <span>READY .ZIP</span>
          </div>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>HTML &lt;HEAD&gt; SNIPPET INCLUDED</span>
        <span className="text-white">0 B UPLOADED</span>
      </div>
    </div>
  );
}
