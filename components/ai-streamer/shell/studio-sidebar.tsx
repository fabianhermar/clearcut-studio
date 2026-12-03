"use client";

import React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { PROVIDERS } from "@/lib/ai-studio/providers";
import type { GoogleDriveSession, StudioSectionId } from "@/lib/ai-studio/types";
import type { VaultStatus } from "../api-vault-panel";
import { STUDIO_NAV_GROUPS } from "./studio-nav-config";

interface StudioMobileNavProps {
  activeSection: StudioSectionId;
  onSelectSection: (section: StudioSectionId) => void;
  isEn: boolean;
}

export function StudioMobileNav({
  activeSection,
  onSelectSection,
  isEn,
}: StudioMobileNavProps) {
  return (
    <div className="lg:hidden border-b border-border bg-card px-3 py-2 overflow-x-auto">
      <div className="flex items-center gap-1.5 min-w-max">
        {STUDIO_NAV_GROUPS.flatMap((g) => g.items).map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#0c0e12] text-white"
                  : "bg-background text-muted-foreground hover:text-foreground border border-border"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{isEn ? item.labelEn : item.labelEs}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface StudioSidebarProps {
  activeSection: StudioSectionId;
  onSelectSection: (section: StudioSectionId) => void;
  sidebarCollapsed: boolean;
  onToggleCollapse: () => void;
  assetsCount: number;
  vaultStatus: VaultStatus;
  configuredKeys: number;
  driveSession: GoogleDriveSession | null;
  onOpenDriveModal: () => void;
  isEn: boolean;
}

export function StudioSidebar({
  activeSection,
  onSelectSection,
  sidebarCollapsed,
  onToggleCollapse,
  assetsCount,
  vaultStatus,
  configuredKeys,
  driveSession,
  onOpenDriveModal,
  isEn,
}: StudioSidebarProps) {
  return (
    <aside
      aria-label={isEn ? "Prompt Studio Sections" : "Secciones de Prompt Studio"}
      className={`hidden lg:flex flex-col border-r border-border bg-card/90 backdrop-blur-xs transition-all duration-200 shrink-0 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] ${
        sidebarCollapsed ? "w-[74px]" : "w-[252px]"
      }`}
    >
      <div className="p-3 border-b border-border flex items-center justify-between">
        {!sidebarCollapsed && (
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-muted-foreground pl-1.5">
            ATELIER // MODULES
          </span>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer mx-auto lg:mx-0"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5">
        {STUDIO_NAV_GROUPS.map((group) => (
          <div key={group.code} className="space-y-1">
            {!sidebarCollapsed && (
              <div className="px-2 pb-1 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-muted-foreground flex items-center gap-1.5">
                <span className="text-primary">{group.code}</span>
                <span>// {isEn ? group.labelEn : group.labelEs}</span>
              </div>
            )}

            {group.items.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              const dynamicBadge =
                item.id === "library" && assetsCount > 0
                  ? String(assetsCount)
                  : item.id === "api-vault"
                  ? vaultStatus === "locked"
                    ? "LOCK"
                    : vaultStatus === "uninitialized"
                    ? "NEW"
                    : `${configuredKeys}/${PROVIDERS.length}`
                  : item.id === "google-drive"
                  ? driveSession
                    ? "ON"
                    : "OFF"
                  : item.tag;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  title={sidebarCollapsed ? (isEn ? item.labelEn : item.labelEs) : undefined}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#0c0e12] text-white shadow-soft"
                      : "text-foreground hover:bg-background border border-transparent hover:border-border"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? "text-[#60a5fa]" : "text-muted-foreground"
                      }`}
                    />
                    {!sidebarCollapsed && (
                      <span className="text-xs font-semibold truncate">
                        {isEn ? item.labelEn : item.labelEs}
                      </span>
                    )}
                  </div>

                  {!sidebarCollapsed && dynamicBadge && (
                    <span
                      className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                        active
                          ? "bg-white/15 text-white"
                          : item.id === "google-drive" && driveSession
                          ? "bg-emerald-500/15 text-emerald-800"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {dynamicBadge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom Sidebar Cloud Status Card */}
      {!sidebarCollapsed && (
        <div className="p-3 border-t border-border">
          <div className="p-3 rounded-xl bg-background border border-border space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold">
              <span className="text-muted-foreground">GOOGLE DRIVE</span>
              <span className={driveSession ? "text-emerald-700" : "text-[#ff4d00]"}>
                {driveSession ? "SYNC READY" : isEn ? "DISCONNECTED" : "SIN CONECTAR"}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-snug">
              {driveSession
                ? driveSession.user.email
                : isEn
                ? "Connect Google Drive to persist your AI photos & videos."
                : "Conecta Google Drive para guardar tus fotos y videos IA."}
            </p>
            <button
              type="button"
              onClick={() =>
                driveSession ? onSelectSection("google-drive") : onOpenDriveModal()
              }
              className="w-full py-1.5 rounded-lg bg-card hover:bg-primary hover:text-white border border-border text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {driveSession
                ? isEn
                  ? "Open Drive Vault"
                  : "Ver Carpeta Drive"
                : isEn
                ? "Connect Google Account"
                : "Conectar cuenta Google"}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
