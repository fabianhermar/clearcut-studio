import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import type { AuthDictionary } from "@/components/auth/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs
      ? "Restablecer contraseña | ClearCut Studio"
      : "Reset password | ClearCut Studio",
    description: isEs
      ? "Recupera el acceso a tu cuenta de ClearCut Studio."
      : "Recover access to your ClearCut Studio account.",
    robots: { index: false, follow: true },
  };
}

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const authDict = dict.auth as AuthDictionary;

  return (
    <AuthShell lang={lang} authDict={authDict} activeView="forgot">
      <ForgotPasswordForm lang={lang} authDict={authDict} />
    </AuthShell>
  );
}
