"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import type { AuthDictionary, OAuthProvider } from "./types";

interface OAuthButtonsProps {
  authDict: AuthDictionary;
  onSelectProvider?: (provider: OAuthProvider) => Promise<void> | void;
  disabled?: boolean;
  compact?: boolean;
}

const PROVIDER_DISPLAY_NAME: Record<OAuthProvider, string> = {
  google: "Google",
  microsoft: "Microsoft",
  github: "GitHub",
};

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function MicrosoftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 21 21" aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function OAuthButtons({
  authDict,
  onSelectProvider,
  disabled = false,
  compact = false,
}: OAuthButtonsProps) {
  const [loadingProvider, setLoadingProvider] = useState<OAuthProvider | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const providers: Array<{
    id: OAuthProvider;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "google",
      label: authDict.oauth.google,
      icon: <GoogleIcon className="w-4 h-4 shrink-0" />,
    },
    {
      id: "microsoft",
      label: authDict.oauth.microsoft,
      icon: <MicrosoftIcon className="w-4 h-4 shrink-0" />,
    },
    {
      id: "github",
      label: authDict.oauth.github,
      icon: <GitHubIcon className="w-4 h-4 shrink-0 text-foreground" />,
    },
  ];

  const handleClick = async (provider: OAuthProvider) => {
    setNotice(null);
    if (!onSelectProvider) {
      setNotice(
        authDict.oauth.pendingNotice.replace(
          "{provider}",
          PROVIDER_DISPLAY_NAME[provider]
        )
      );
      return;
    }

    try {
      setLoadingProvider(provider);
      await onSelectProvider(provider);
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <div className={compact ? "space-y-2.5 pt-1" : "space-y-3 pt-1"}>
      <div className="relative py-1">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-card px-3 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            {authDict.oauth.divider}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2.5">
        {providers.map((provider) => {
          const isLoading = loadingProvider === provider.id;
          return (
            <button
              key={provider.id}
              type="button"
              disabled={disabled || loadingProvider !== null}
              onClick={() => handleClick(provider.id)}
              title={provider.label}
              aria-label={provider.label}
              className="h-10 w-14 rounded-xl bg-card hover:bg-card-hover active:scale-[0.97] border border-border hover:border-foreground/30 text-foreground flex items-center justify-center transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-2xs"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-primary" aria-hidden="true" />
              ) : (
                provider.icon
              )}
            </button>
          );
        })}
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-primary/25 bg-primary/5 px-3.5 py-2.5 text-xs text-foreground/90 font-accent leading-relaxed text-center"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
