"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { countConfiguredKeys, createEmptyVault } from "@/lib/ai-studio/providers";
import {
  loadEncryptedVaultEnvelope,
  loadRuntimeEncryptedVault,
  purgeEncryptedVault,
  saveEncryptedVault,
  unlockEncryptedVault,
  verifyStoredMasterPassword,
} from "@/lib/ai-studio/vault-crypto";
import type { AiProviderId, ApiKeyVault } from "@/lib/ai-studio/types";
import type { VaultStatus } from "../api-vault-panel";

interface UseEncryptedVaultOptions {
  isEn: boolean;
  showToast: (kind: "ok" | "err" | "info", text: string) => void;
}

export function useEncryptedVault({ isEn, showToast }: UseEncryptedVaultOptions) {
  const [vault, setVault] = useState<ApiKeyVault>(() => createEmptyVault());
  const [vaultStatus, setVaultStatus] = useState<VaultStatus>("uninitialized");
  const [encryptedKeyCount, setEncryptedKeyCount] = useState(0);
  const masterPasswordRef = useRef<string | null>(null);

  // Inspect Encrypted AES-256 Vault status and silently load runtime keys (usable even while locked)
  useEffect(() => {
    const envelope = loadEncryptedVaultEnvelope();
    if (envelope) {
      setVaultStatus("locked");
      setEncryptedKeyCount(envelope.configuredCount || 0);
      loadRuntimeEncryptedVault().then((runtimeDecrypted) => {
        if (runtimeDecrypted) {
          setVault(runtimeDecrypted);
          setEncryptedKeyCount(countConfiguredKeys(runtimeDecrypted));
        }
      });
    } else {
      setVaultStatus("uninitialized");
      setEncryptedKeyCount(0);
    }
  }, []);

  const handleInitializeVault = useCallback(
    async (masterPassword: string) => {
      const empty = createEmptyVault();
      const env = await saveEncryptedVault(empty, masterPassword);
      masterPasswordRef.current = masterPassword;
      setVault(empty);
      setEncryptedKeyCount(env.configuredCount);
      setVaultStatus("unlocked");
      showToast(
        "ok",
        isEn
          ? "Encrypted AES-256 vault initialized."
          : "Bóveda cifrada AES-256 creada y desbloqueada."
      );
    },
    [isEn, showToast]
  );

  const handleUnlockVault = useCallback(
    async (masterPassword: string) => {
      const decrypted = await unlockEncryptedVault(masterPassword);
      masterPasswordRef.current = masterPassword;
      setVault(decrypted);
      setEncryptedKeyCount(countConfiguredKeys(decrypted));
      setVaultStatus("unlocked");
      showToast(
        "ok",
        isEn ? "Vault decrypted in memory." : "Bóveda descifrada en memoria."
      );
    },
    [isEn, showToast]
  );

  const handleLockVault = useCallback(() => {
    // Lock vault management UI (require Master Password to view/add/replace/delete),
    // while keeping runtime keys active so generation works without constant unlocking!
    masterPasswordRef.current = null;
    setVaultStatus("locked");
    showToast(
      "info",
      isEn
        ? "Vault locked for viewing/editing. Saved keys remain active for generation."
        : "Bóveda bloqueada para ver o editar. Tus API keys siguen activas para generar."
    );
  }, [isEn, showToast]);

  const handlePurgeVault = useCallback(() => {
    purgeEncryptedVault();
    masterPasswordRef.current = null;
    setVault(createEmptyVault());
    setEncryptedKeyCount(0);
    setVaultStatus("uninitialized");
    showToast(
      "info",
      isEn ? "Encrypted vault purged." : "Bóveda cifrada purgada."
    );
  }, [isEn, showToast]);

  const handleVerifyPassword = useCallback(async (candidate: string) => {
    return verifyStoredMasterPassword(candidate);
  }, []);

  const handleSaveProviderEntry = useCallback(
    async (providerId: AiProviderId, entry: ApiKeyVault[AiProviderId]) => {
      const pwd = masterPasswordRef.current;
      if (!pwd) throw new Error("Vault is locked");
      const next: ApiKeyVault = {
        ...vault,
        [providerId]: entry,
      };
      const env = await saveEncryptedVault(next, pwd);
      setVault(next);
      setEncryptedKeyCount(env.configuredCount);
    },
    [vault]
  );

  const handleDeleteProviderEntry = useCallback(
    async (providerId: AiProviderId) => {
      const pwd = masterPasswordRef.current;
      if (!pwd) throw new Error("Vault is locked");
      const next: ApiKeyVault = {
        ...vault,
        [providerId]: { apiKey: "", baseUrl: "", customModel: "", verified: false },
      };
      const env = await saveEncryptedVault(next, pwd);
      setVault(next);
      setEncryptedKeyCount(env.configuredCount);
      showToast(
        "info",
        isEn ? "API key removed and vault re-encrypted." : "API key eliminada y bóveda recifrada."
      );
    },
    [isEn, showToast, vault]
  );

  const configuredKeys = countConfiguredKeys(vault);

  return {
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
  };
}
