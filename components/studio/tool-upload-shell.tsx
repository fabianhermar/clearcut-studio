"use client";

import type { ReactNode } from "react";
import { WorkspaceHeader } from "@/components/studio/workspace-header";
import { StudioDropzone, type StudioDropzoneProps } from "@/components/studio/studio-dropzone";

export interface ToolUploadShellProps extends Omit<StudioDropzoneProps, "onClose" | "embedded"> {
  /** Subtitle shown in the sticky workspace header. */
  subtitle?: string;
  /** Back / close handler for the workspace header. */
  onClose?: () => void;
  /** Optional error banner rendered above the dropzone (role="alert"). */
  errorMessage?: string | null;
  /** Optional extra content rendered below the dropzone. */
  footer?: ReactNode;
}

/**
 * Shared "intake" screen used by every local tool before a file is loaded:
 *
 *   <WorkspaceHeader />  →  <main> [error banner] <StudioDropzone /> [footer] </main>
 *
 * Previously each tool copy-pasted this ~40-line shell in its own `upload-section.tsx`.
 * Each tool now just declares its copy/config and delegates layout here.
 */
export function ToolUploadShell({
  slug,
  lang = "es",
  subtitle,
  onClose,
  errorMessage,
  footer,
  ...dropzoneProps
}: ToolUploadShellProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WorkspaceHeader slug={slug} lang={lang} onClose={onClose} subtitle={subtitle} />

      <main className="flex-1 flex flex-col items-center justify-center">
        {errorMessage && (
          <div
            role="alert"
            className="w-full max-w-2xl mt-6 mx-4 p-4 rounded-xl bg-destructive/10 border border-destructive/25 text-destructive text-sm font-medium"
          >
            {errorMessage}
          </div>
        )}

        <StudioDropzone slug={slug} lang={lang} embedded {...dropzoneProps} />

        {footer}
      </main>
    </div>
  );
}
