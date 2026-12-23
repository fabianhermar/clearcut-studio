"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  HardDrive,
  KeyRound,
  Lock,
  Archive,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Coins,
} from "lucide-react";
import { WorkspaceHeader } from "@/components/studio/workspace-header";
import { useAuth } from "@/components/auth/auth-provider";
import { PROVIDERS } from "@/lib/ai-studio/providers";
import { downloadAssetsAsZip, formatFileSize } from "@/lib/ai-studio/export-utils";
import type { GeneratedAsset, StudioSectionId } from "@/lib/ai-studio/types";

import { CreateImagePanel } from "./create-image-panel";
import { useEncryptedVault } from "./hooks/use-encrypted-vault";
import { useDriveSync } from "./hooks/use-drive-sync";
import { StudioMobileNav, StudioSidebar } from "./shell/studio-sidebar";
import { BatchSelectionDock } from "./shell/batch-selection-dock";
import { AssetLightboxModal } from "./shell/asset-lightbox-modal";

const PanelLoader = () => (
  <div className="flex items-center justify-center py-20 text-xs font-mono text-muted-foreground gap-2">
    <Loader2 className="w-4 h-4 animate-spin text-primary" />
    <span>LOADING MODULE...</span>
  </div>
);

const CreateVideoPanel = dynamic(
  () => import("./create-video-panel").then((m) => m.CreateVideoPanel),
  { ssr: false, loading: PanelLoader }
);
const CreateAudioPanel = dynamic(
  () => import("./create-audio-panel").then((m) => m.CreateAudioPanel),
  { ssr: false, loading: PanelLoader }
);
const ResizeImagePanel = dynamic(
  () => import("./resize-image-panel").then((m) => m.ResizeImagePanel),
  { ssr: false, loading: PanelLoader }
);
const EditImagePanel = dynamic(
  () => import("./edit-image-panel").then((m) => m.EditImagePanel),
  { ssr: false, loading: PanelLoader }
);
const EditVideoPanel = dynamic(
  () => import("./edit-video-panel").then((m) => m.EditVideoPanel),
  { ssr: false, loading: PanelLoader }
);
const MoodboardPanel = dynamic(
  () => import("./moodboard-panel").then((m) => m.MoodboardPanel),
  { ssr: false, loading: PanelLoader }
);
const LibraryPanel = dynamic(
  () => import("./library-panel").then((m) => m.LibraryPanel),
  { ssr: false, loading: PanelLoader }
);
const GoogleDrivePanel = dynamic(
  () => import("./google-drive-panel").then((m) => m.GoogleDrivePanel),
  { ssr: false, loading: PanelLoader }
);
const GoogleDriveConnectModal = dynamic(
  () => import("./google-drive-panel").then((m) => m.GoogleDriveConnectModal),
  { ssr: false }
);
const ApiVaultPanel = dynamic(
  () => import("./api-vault-panel").then((m) => m.ApiVaultPanel),
  { ssr: false, loading: PanelLoader }
);

interface AiStreamerAppProps {
  onClose?: () => void;
  dict?: any;
  lang?: string;
}

export default function AiStreamerApp({
  onClose,
  lang = "es",
}: AiStreamerAppProps) {
  const isEn = lang === "en";
  const { user } = useAuth();

  const [billingMode, setBillingMode] = useState<"byok" | "credits">("byok");
  const [creditBalance, setCreditBalance] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<StudioSectionId>("create-image");

  const userId = user?.id;
  useEffect(() => {
    if (!userId) {
      setCreditBalance(null);
      setBillingMode("byok");
      return;
    }

    let active = true;
    fetch("/api/billing/balance")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { balance?: number } | null) => {
        if (active && typeof data?.balance === "number") {
          setCreditBalance(data.balance);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [userId]);

  // Aborted when leaving the studio, not when switching sections: a paid render must still
  // reach the library if the user opens another panel meanwhile.
  const studioLifetimeRef = useRef<AbortController | null>(null);
  useEffect(() => {
    const lifetime = new AbortController();
    studioLifetimeRef.current = lifetime;
    return () => lifetime.abort();
  }, []);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Cross-section handoff state
  const [resizeQueueIds, setResizeQueueIds] = useState<string[]>([]);
  const [editImageTarget, setEditImageTarget] = useState<GeneratedAsset | null>(null);
  const [editVideoTarget, setEditVideoTarget] = useState<GeneratedAsset | null>(null);
  const [videoRefTarget, setVideoRefTarget] = useState<GeneratedAsset | null>(null);
  const [videoExtendTarget, setVideoExtendTarget] = useState<GeneratedAsset | null>(null);
  const [inspectAsset, setInspectAsset] = useState<GeneratedAsset | null>(null);

  const [toast, setToast] = useState<{ kind: "ok" | "err" | "info"; text: string } | null>(null);

  const showToast = useCallback((kind: "ok" | "err" | "info", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3600);
  }, []);

  const {
    vault,
    vaultStatus,
    encryptedKeyCount,
    configuredKeys,
    handleInitializeVault,
    handleUnlockVault,
    handleLockVault,
    handlePurgeVault,
    handleVerifyPassword,
    handleSaveProviderEntry,
    handleDeleteProviderEntry,
  } = useEncryptedVault({ isEn, showToast });

  const {
    driveSession,
    driveModalOpen,
    setDriveModalOpen,
    isSyncingDrive,
    handleDriveSessionChange,
    handleSaveSingleToDrive,
    handleSaveBatchToDrive,
  } = useDriveSync({ isEn, showToast, setAssets });

  const handleAddAsset = useCallback((asset: GeneratedAsset) => {
    setAssets((prev) => [asset, ...prev]);
  }, []);

  const handleUpdateAsset = useCallback(
    (id: string, patch: Partial<GeneratedAsset>) => {
      setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
    },
    []
  );

  const handleDeleteAsset = useCallback((id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleDownloadBatchZip = useCallback(
    async (items: GeneratedAsset[]) => {
      if (items.length === 0) return;
      try {
        const res = await downloadAssetsAsZip(items, "clearcut-ai-studio-batch");
        showToast(
          "ok",
          isEn
            ? `Downloaded ZIP with ${res.fileCount} files (${formatFileSize(res.totalBytes)})`
            : `ZIP descargado con ${res.fileCount} archivos (${formatFileSize(res.totalBytes)})`
        );
      } catch (err) {
        showToast("err", err instanceof Error ? err.message : "ZIP export error");
      }
    },
    [isEn, showToast]
  );

  const selectedAssets = assets.filter((a) => selectedIds.has(a.id));
  const inspectableImages = assets.filter((a) => a.kind === "image");

  return (
    <div className="min-h-screen bg-[#f4f3ef] text-foreground flex flex-col">
      {/* Unified ClearCut Workspace Header */}
      <WorkspaceHeader
        slug="ai-image-streamer"
        lang={lang}
        onClose={onClose}
        subtitle={
          isEn
            ? "Batch AI Images · Video · Audio · Optical Resize & Edit · Google Drive"
            : "Lotes IA · Video · Audio · Redimensionar y Editar · Google Drive"
        }
        rightSlot={
          <div className="flex items-center gap-2">
            {/* Hybrid Execution Mode Switch: Credits vs BYOK */}
            <div
              role="group"
              aria-label={isEn ? "Execution mode" : "Modo de ejecución"}
              className="inline-flex items-center p-0.5 rounded-full bg-muted border border-border text-[11px] font-mono font-semibold"
            >
              <button
                type="button"
                onClick={() => {
                  if (!user) {
                    showToast(
                      "info",
                      isEn
                        ? "Credits are in experimental preview. Sign in or stay in free BYOK mode."
                        : "Créditos en fase experimental. Inicia sesión o continúa gratis en modo BYOK."
                    );
                    return;
                  }
                  setBillingMode("credits");
                  showToast(
                    "info",
                    isEn
                      ? "Experimental Credits mode active. Providers without a server key stay free in BYOK."
                      : "Modo Créditos (experimental) activo. Los proveedores sin llave en servidor siguen gratis en BYOK."
                  );
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  billingMode === "credits"
                    ? "bg-[#0c0e12] text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Coins className="w-3 h-3 text-[#58ceff]" />
                <span>
                  {user && creditBalance !== null
                    ? `${creditBalance.toLocaleString()} cr`
                    : isEn
                    ? "Credits"
                    : "Créditos"}
                </span>
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-500 text-[9px] font-bold uppercase tracking-wider">
                  EXP
                </span>
              </button>
              <button
                type="button"
                onClick={() => setBillingMode("byok")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  billingMode === "byok"
                    ? "bg-card text-foreground shadow-2xs border border-border/70"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <KeyRound className="w-3 h-3" />
                <span>BYOK</span>
              </button>
            </div>

            {billingMode === "credits" && user && (
              <Link
                href={`/${lang}/pricing#prompt-studio-plans`}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-primary/10 hover:bg-primary/15 border border-primary/25 text-primary text-[11px] font-mono font-semibold transition-colors"
              >
                <span>{isEn ? "+ Top up" : "+ Recargar"}</span>
              </Link>
            )}

            {/* API Vault Status Pill */}
            <button
              type="button"
              onClick={() => setActiveSection("api-vault")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono font-semibold transition-colors cursor-pointer ${
                configuredKeys > 0
                  ? "bg-emerald-500/12 hover:bg-emerald-500/20 border-emerald-600/25 text-emerald-900"
                  : vaultStatus === "locked"
                  ? "bg-[#0c0e12] hover:bg-primary border-[#0c0e12] text-white"
                  : "bg-[#ff4d00]/12 hover:bg-[#ff4d00]/20 border-[#ff4d00]/30 text-[#b83700]"
              }`}
            >
              {vaultStatus === "unlocked" ? (
                <KeyRound className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>
                {vaultStatus === "uninitialized"
                  ? isEn
                    ? "Setup Vault"
                    : "Crear Bóveda"
                  : vaultStatus === "locked"
                  ? isEn
                    ? `${configuredKeys || encryptedKeyCount}/${PROVIDERS.length} Active · Locked`
                    : `${configuredKeys || encryptedKeyCount}/${PROVIDERS.length} Activas · Protegida`
                  : `${configuredKeys}/${PROVIDERS.length} AES-256`}
              </span>
            </button>

            {/* Google Drive Connection Pill */}
            <button
              type="button"
              onClick={() =>
                driveSession ? setActiveSection("google-drive") : setDriveModalOpen(true)
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                driveSession
                  ? "bg-emerald-500/12 border-emerald-600/25 text-emerald-900 hover:bg-emerald-500/20"
                  : "bg-card hover:bg-muted border-border text-foreground"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  driveSession ? "bg-emerald-600" : "bg-slate-400"
                }`}
              />
              <HardDrive className="w-3.5 h-3.5 hidden sm:inline" />
              <span className="max-w-[130px] truncate">
                {driveSession
                  ? driveSession.user.email
                  : isEn
                  ? "Connect Drive"
                  : "Conectar Drive"}
              </span>
            </button>

            {/* Quick Export All ZIP */}
            {assets.length > 0 && (
              <button
                type="button"
                onClick={() => handleDownloadBatchZip(assets)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0c0e12] hover:bg-primary text-white text-xs font-semibold tactile-button transition-colors cursor-pointer"
              >
                <Archive className="w-3.5 h-3.5" />
                <span>ZIP ({assets.length})</span>
              </button>
            )}
          </div>
        }
      />

      {/* Mobile Horizontal Navigation Strip */}
      <StudioMobileNav
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isEn={isEn}
      />

      {/* Main Split Shell: Sticky Independent Left Rail + Scrollable Optical Atelier Main Canvas */}
      <div className="flex-1 flex items-start min-h-0 max-w-[1680px] w-full mx-auto">
        <StudioSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          sidebarCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          assetsCount={assets.length}
          vaultStatus={vaultStatus}
          configuredKeys={configuredKeys}
          driveSession={driveSession}
          onOpenDriveModal={() => setDriveModalOpen(true)}
          isEn={isEn}
        />

        {/* Active Workspace Content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 pb-24 overflow-y-auto">
          {activeSection === "create-image" && (
            <CreateImagePanel
              vault={vault}
              billingMode={billingMode}
              onBalanceUpdated={setCreditBalance}
              assets={assets}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onAddAsset={handleAddAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onOpenApiVault={() => setActiveSection("api-vault")}
              onSendToResize={(asset) => {
                setResizeQueueIds([asset.id]);
                setActiveSection("resize-image");
              }}
              onSendToEditImage={(asset) => {
                setEditImageTarget(asset);
                setActiveSection("edit-image");
              }}
              onSendToVideoRef={(asset) => {
                setVideoRefTarget(asset);
                setActiveSection("create-video");
              }}
              onInspectAsset={setInspectAsset}
              onDownloadBatchZip={handleDownloadBatchZip}
              lang={lang}
            />
          )}

          {activeSection === "create-video" && (
            <CreateVideoPanel
              studioLifetimeRef={studioLifetimeRef}
              vault={vault}
              billingMode={billingMode}
              onBalanceUpdated={setCreditBalance}
              assets={assets}
              initialReferenceAsset={videoRefTarget}
              initialExtendVideo={videoExtendTarget}
              onAddAsset={handleAddAsset}
              onUpdateAsset={handleUpdateAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onSendToEditVideo={(video) => {
                setEditVideoTarget(video);
                setActiveSection("edit-video");
              }}
              onOpenApiVault={() => setActiveSection("api-vault")}
              onDownloadBatchZip={handleDownloadBatchZip}
              lang={lang}
            />
          )}

          {activeSection === "create-audio" && (
            <CreateAudioPanel
              vault={vault}
              billingMode={billingMode}
              onBalanceUpdated={setCreditBalance}
              assets={assets}
              onAddAsset={handleAddAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onOpenApiVault={() => setActiveSection("api-vault")}
              lang={lang}
            />
          )}

          {activeSection === "resize-image" && (
            <ResizeImagePanel
              assets={assets}
              initialAssetIds={resizeQueueIds}
              onAddAsset={handleAddAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onDownloadBatchZip={handleDownloadBatchZip}
              lang={lang}
            />
          )}

          {activeSection === "edit-image" && (
            <EditImagePanel
              vault={vault}
              billingMode={billingMode}
              onBalanceUpdated={setCreditBalance}
              assets={assets}
              initialAsset={editImageTarget}
              onAddAsset={handleAddAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onOpenApiVault={() => setActiveSection("api-vault")}
              lang={lang}
            />
          )}

          {activeSection === "edit-video" && (
            <EditVideoPanel
              assets={assets}
              initialVideo={editVideoTarget}
              onAddAsset={handleAddAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onExtendVideoWithAi={(video) => {
                setVideoExtendTarget(video);
                setActiveSection("create-video");
              }}
              lang={lang}
            />
          )}

          {activeSection === "moodboard" && (
            <MoodboardPanel
              assets={assets}
              onAddAsset={handleAddAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onDownloadBatchZip={handleDownloadBatchZip}
              lang={lang}
            />
          )}

          {activeSection === "library" && (
            <LibraryPanel
              assets={assets}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onSelectAll={(ids) => setSelectedIds(new Set(ids))}
              onClearSelection={() => setSelectedIds(new Set())}
              onAddAsset={handleAddAsset}
              onDeleteAsset={handleDeleteAsset}
              onSaveToDrive={handleSaveSingleToDrive}
              onSaveBatchToDrive={handleSaveBatchToDrive}
              onDownloadBatchZip={handleDownloadBatchZip}
              onSendToResize={(asset) => {
                setResizeQueueIds([asset.id]);
                setActiveSection("resize-image");
              }}
              onSendToEditImage={(asset) => {
                setEditImageTarget(asset);
                setActiveSection("edit-image");
              }}
              onSendToEditVideo={(asset) => {
                setEditVideoTarget(asset);
                setActiveSection("edit-video");
              }}
              onInspectAsset={setInspectAsset}
              lang={lang}
            />
          )}

          {activeSection === "google-drive" && (
            <GoogleDrivePanel
              session={driveSession}
              onSessionChange={handleDriveSessionChange}
              assets={assets}
              onSyncBatchToDrive={handleSaveBatchToDrive}
              isSyncingBatch={isSyncingDrive}
              lang={lang}
            />
          )}

          {activeSection === "api-vault" && (
            <ApiVaultPanel
              vault={vault}
              vaultStatus={vaultStatus}
              encryptedKeyCount={encryptedKeyCount}
              onInitializeVault={handleInitializeVault}
              onUnlockVault={handleUnlockVault}
              onLockVault={handleLockVault}
              onPurgeVault={handlePurgeVault}
              onVerifyPassword={handleVerifyPassword}
              onSaveProviderEntry={handleSaveProviderEntry}
              onDeleteProviderEntry={handleDeleteProviderEntry}
              lang={lang}
            />
          )}
        </main>
      </div>

      {/* Floating Batch Selection Dock */}
      <BatchSelectionDock
        selectedAssets={selectedAssets}
        isSyncingDrive={isSyncingDrive}
        isEn={isEn}
        onDownloadZip={handleDownloadBatchZip}
        onSaveToDrive={handleSaveBatchToDrive}
        onSendToResize={(imageIds) => {
          setResizeQueueIds(imageIds);
          setActiveSection("resize-image");
        }}
        onClearSelection={() => setSelectedIds(new Set())}
      />

      {/* Full-Resolution Image Lightbox Modal */}
      <AssetLightboxModal
        asset={inspectAsset}
        inspectableImages={inspectableImages}
        isEn={isEn}
        onSelectAsset={setInspectAsset}
        onSaveToDrive={handleSaveSingleToDrive}
        onSendToResize={(asset) => {
          setResizeQueueIds([asset.id]);
          setInspectAsset(null);
          setActiveSection("resize-image");
        }}
        onSendToEditImage={(asset) => {
          setEditImageTarget(asset);
          setInspectAsset(null);
          setActiveSection("edit-image");
        }}
        onCopyPrompt={(prompt) => {
          navigator.clipboard.writeText(prompt);
          showToast("ok", isEn ? "Prompt copied" : "Prompt copiado");
        }}
      />

      {/* Google Drive Required Modal */}
      <GoogleDriveConnectModal
        open={driveModalOpen}
        onClose={() => setDriveModalOpen(false)}
        lang={lang}
      />

      {/* Status Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed top-16 right-4 z-50 px-4 py-2.5 rounded-xl border shadow-medium text-xs font-semibold flex items-center gap-2 ${
            toast.kind === "ok"
              ? "bg-card border-emerald-600/40 text-emerald-900"
              : toast.kind === "err"
              ? "bg-card border-destructive/40 text-destructive"
              : "bg-card border-border text-foreground"
          }`}
        >
          {toast.kind === "ok" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
