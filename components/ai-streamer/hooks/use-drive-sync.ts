"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  loadGoogleDriveSession,
  saveGoogleDriveSession,
  uploadAssetToGoogleDrive,
} from "@/lib/ai-studio/google-drive";
import type { GeneratedAsset, GoogleDriveSession } from "@/lib/ai-studio/types";

interface UseDriveSyncOptions {
  isEn: boolean;
  showToast: (kind: "ok" | "err" | "info", text: string) => void;
  setAssets: React.Dispatch<React.SetStateAction<GeneratedAsset[]>>;
}

export function useDriveSync({ isEn, showToast, setAssets }: UseDriveSyncOptions) {
  const [driveSession, setDriveSession] = useState<GoogleDriveSession | null>(null);
  const [driveModalOpen, setDriveModalOpen] = useState(false);
  const [isSyncingDrive, setIsSyncingDrive] = useState(false);

  useEffect(() => {
    const loadedDrive = loadGoogleDriveSession();
    if (loadedDrive) {
      setDriveSession(loadedDrive);
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("drive") === "connected" && loadedDrive) {
        showToast(
          "ok",
          isEn
            ? `Google Drive connected (${loadedDrive.user.email})`
            : `Google Drive conectado (${loadedDrive.user.email})`
        );
      }
    }
  }, [isEn, showToast]);

  const handleDriveSessionChange = useCallback((next: GoogleDriveSession | null) => {
    setDriveSession(next);
    saveGoogleDriveSession(next);
  }, []);

  const handleSaveSingleToDrive = useCallback(
    async (asset: GeneratedAsset) => {
      if (!driveSession) {
        setDriveModalOpen(true);
        return;
      }
      setIsSyncingDrive(true);
      try {
        const uploaded = await uploadAssetToGoogleDrive(driveSession, asset);
        if (!driveSession.folderId && uploaded.folderId) {
          handleDriveSessionChange({ ...driveSession, folderId: uploaded.folderId });
        }
        setAssets((prev) =>
          prev.map((a) =>
            a.id === asset.id
              ? { ...a, driveFileId: uploaded.fileId, driveWebViewLink: uploaded.webViewLink }
              : a
          )
        );
        showToast(
          "ok",
          isEn
            ? `Saved "${asset.name}" to Google Drive`
            : `"${asset.name}" guardado en Google Drive`
        );
      } catch (err) {
        showToast(
          "err",
          err instanceof Error ? err.message : "Google Drive upload failed"
        );
      } finally {
        setIsSyncingDrive(false);
      }
    },
    [driveSession, handleDriveSessionChange, isEn, setAssets, showToast]
  );

  const handleSaveBatchToDrive = useCallback(
    async (items: GeneratedAsset[]) => {
      if (items.length === 0) return;
      if (!driveSession) {
        setDriveModalOpen(true);
        return;
      }
      setIsSyncingDrive(true);
      let okCount = 0;
      let activeSession = driveSession;
      try {
        for (const item of items) {
          const uploaded = await uploadAssetToGoogleDrive(activeSession, item);
          if (!activeSession.folderId && uploaded.folderId) {
            activeSession = { ...activeSession, folderId: uploaded.folderId };
            handleDriveSessionChange(activeSession);
          }
          setAssets((prev) =>
            prev.map((a) =>
              a.id === item.id
                ? { ...a, driveFileId: uploaded.fileId, driveWebViewLink: uploaded.webViewLink }
                : a
            )
          );
          okCount++;
        }
        showToast(
          "ok",
          isEn
            ? `Uploaded ${okCount} files to Google Drive`
            : `${okCount} archivos guardados en Google Drive`
        );
      } catch (err) {
        showToast(
          "err",
          err instanceof Error ? err.message : `Saved ${okCount}/${items.length} files`
        );
      } finally {
        setIsSyncingDrive(false);
      }
    },
    [driveSession, handleDriveSessionChange, isEn, setAssets, showToast]
  );

  return {
    driveSession,
    driveModalOpen,
    setDriveModalOpen,
    isSyncingDrive,
    handleDriveSessionChange,
    handleSaveSingleToDrive,
    handleSaveBatchToDrive,
  };
}
