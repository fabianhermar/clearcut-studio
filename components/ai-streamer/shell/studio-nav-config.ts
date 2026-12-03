import React from "react";
import {
  Sparkles,
  Film,
  Volume2,
  Maximize2,
  SlidersHorizontal,
  Scissors,
  LayoutGrid,
  FolderOpen,
  HardDrive,
  KeyRound,
} from "lucide-react";
import type { StudioSectionId } from "@/lib/ai-studio/types";

export interface NavGroup {
  code: string;
  labelEs: string;
  labelEn: string;
  items: Array<{
    id: StudioSectionId;
    labelEs: string;
    labelEn: string;
    tag?: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
}

export const STUDIO_NAV_GROUPS: NavGroup[] = [
  {
    code: "01",
    labelEs: "CREAR (IA)",
    labelEn: "CREATE (AI)",
    items: [
      { id: "create-image", labelEs: "Imágenes por Lotes", labelEn: "Batch Images", tag: "2–8×", icon: Sparkles },
      { id: "create-video", labelEs: "Video IA", labelEn: "AI Video", tag: "MOTION", icon: Film },
      { id: "create-audio", labelEs: "Audio & Voz IA", labelEn: "AI Audio", tag: "TTS", icon: Volume2 },
    ],
  },
  {
    code: "02",
    labelEs: "ESTUDIO",
    labelEn: "STUDIO",
    items: [
      { id: "resize-image", labelEs: "Redimensionar", labelEn: "Resize Images", tag: "LOTE", icon: Maximize2 },
      { id: "edit-image", labelEs: "Editar Imagen", labelEn: "Edit Image", tag: "AI+2D", icon: SlidersHorizontal },
      { id: "edit-video", labelEs: "Editar Video", labelEn: "Edit Video", tag: "TRIM", icon: Scissors },
      { id: "moodboard", labelEs: "Moodboard", labelEn: "Moodboard", icon: LayoutGrid },
    ],
  },
  {
    code: "03",
    labelEs: "BIBLIOTECA",
    labelEn: "ASSETS",
    items: [
      { id: "library", labelEs: "Sesión Local", labelEn: "Session Library", icon: FolderOpen },
      { id: "google-drive", labelEs: "Google Drive", labelEn: "Google Drive", icon: HardDrive },
    ],
  },
  {
    code: "04",
    labelEs: "CONFIGURACIÓN",
    labelEn: "SYSTEM",
    items: [
      { id: "api-vault", labelEs: "Bóveda API Keys", labelEn: "API Keys Vault", icon: KeyRound },
    ],
  },
];
