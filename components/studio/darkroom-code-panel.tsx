"use client";

import type { ReactNode } from "react";
import { Check, Copy } from "lucide-react";

export interface DarkroomCodeTab<T extends string = string> {
  id: T;
  label: string;
}

interface DarkroomCodePanelProps<T extends string = string> {
  /** Optional header label when rendering a single-document panel (no tabs). */
  title?: string;
  /** Optional tab list rendered inside the darkroom top bar. */
  tabs?: readonly DarkroomCodeTab<T>[];
  activeTab?: T;
  onTabChange?: (tab: T) => void;
  /** Monospace code body rendered inside `<pre>`. */
  code: string;
  /** Copy button click handler and current confirmation state. */
  onCopy: () => void;
  copied: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  /** Optional extra action buttons next to Copy (e.g., Download JSON/SVG). */
  extraActions?: ReactNode;
  /** Optional max height class for the `<pre>` container. */
  maxHeightClass?: string;
}

/**
 * Shared Darkroom code viewer chassis used across Favicon Generator,
 * Gradient Extractor, and EXIF Stripper forensic reports.
 */
export function DarkroomCodePanel<T extends string = string>({
  title,
  tabs,
  activeTab,
  onTabChange,
  code,
  onCopy,
  copied,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  extraActions,
  maxHeightClass = "max-h-[540px]",
}: DarkroomCodePanelProps<T>) {
  return (
    <div className="rounded-2xl bg-[#0c0e12] text-white border border-[#242936] darkroom-chassis overflow-hidden">
      <div className="px-4 py-3 border-b border-[#242936] bg-[#11141c] flex flex-wrap items-center justify-between gap-2">
        {tabs && tabs.length > 0 && onTabChange ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#1e40ff] text-white"
                    : "bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-300">
            {title}
          </span>
        )}

        <div className="flex items-center gap-2">
          {extraActions}
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 font-mono text-[11px] font-semibold text-white transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <pre
        className={`p-5 text-xs font-mono text-slate-200 overflow-x-auto overflow-y-auto leading-relaxed ${maxHeightClass}`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
