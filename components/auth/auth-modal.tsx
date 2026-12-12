"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ClearCutLogo } from "@/components/studio/clearcut-logo";
import { LoginForm, type LoginFormValues } from "./login-form";
import { RegisterForm, type RegisterFormValues } from "./register-form";
import type { AuthDictionary, OAuthProvider } from "./types";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
  authDict: AuthDictionary;
  defaultTab?: "login" | "register";
  onSubmitCredentials?: (values: LoginFormValues) => Promise<void> | void;
  onSubmitRegistration?: (values: RegisterFormValues) => Promise<void> | void;
  onSelectOAuth?: (provider: OAuthProvider) => Promise<void> | void;
}

export function AuthModal({
  open,
  onOpenChange,
  lang,
  authDict,
  defaultTab = "login",
  onSubmitCredentials,
  onSubmitRegistration,
  onSelectOAuth,
}: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "register">(defaultTab);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px] max-h-[90vh] overflow-y-auto bg-card border-border p-6 rounded-2xl">
        <DialogHeader className="space-y-2 text-left">
          <ClearCutLogo variant="full" theme="light" className="h-7 w-auto" />
          <DialogTitle className="text-xl font-bold font-heading text-foreground">
            {authDict.modal.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground font-accent">
            {authDict.modal.subtitle}
          </DialogDescription>
        </DialogHeader>

        <div
          role="tablist"
          className="grid grid-cols-2 p-1 rounded-xl bg-muted border border-border/80 mt-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "login"}
            onClick={() => setTab("login")}
            className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all font-accent cursor-pointer ${
              tab === "login"
                ? "bg-card text-foreground shadow-2xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {authDict.tabs.login}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "register"}
            onClick={() => setTab("register")}
            className={`py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all font-accent cursor-pointer ${
              tab === "register"
                ? "bg-card text-foreground shadow-2xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {authDict.tabs.register}
          </button>
        </div>

        <div className="pt-2">
          {tab === "login" ? (
            <LoginForm
              lang={lang}
              authDict={authDict}
              compact
              onSubmitCredentials={onSubmitCredentials}
              onSelectOAuth={onSelectOAuth}
              onSwitchToRegister={() => setTab("register")}
            />
          ) : (
            <RegisterForm
              lang={lang}
              authDict={authDict}
              compact
              onSubmitRegistration={onSubmitRegistration}
              onSelectOAuth={onSelectOAuth}
              onSwitchToLogin={() => setTab("login")}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
