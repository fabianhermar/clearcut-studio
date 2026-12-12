import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import type { AuthDictionary } from "@/components/auth/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs ? "Iniciar sesión | ClearCut Studio" : "Sign in | ClearCut Studio",
    description: isEs
      ? "Inicia sesión en ClearCut Studio con Google, Microsoft, GitHub o correo electrónico para acceder a tus créditos de Prompt Studio."
      : "Sign in to ClearCut Studio with Google, Microsoft, GitHub, or email to access your Prompt Studio credits.",
    robots: { index: false, follow: true },
    alternates: {
      canonical: `https://ccut.app/${lang}/login`,
      languages: {
        es: "https://ccut.app/es/login",
        en: "https://ccut.app/en/login",
      },
    },
  };
}

export default async function LoginPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const authDict = dict.auth as AuthDictionary;

  return (
    <AuthShell lang={lang} authDict={authDict} activeView="login">
      <LoginForm lang={lang} authDict={authDict} />
    </AuthShell>
  );
}
