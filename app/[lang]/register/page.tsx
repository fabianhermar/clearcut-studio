import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/dictionaries";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import type { AuthDictionary } from "@/components/auth/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs ? "Crear cuenta | ClearCut Studio" : "Create account | ClearCut Studio",
    description: isEs
      ? "Crea tu cuenta gratuita de ClearCut Studio con Google, Microsoft, GitHub o correo electrónico."
      : "Create your free ClearCut Studio account with Google, Microsoft, GitHub, or email.",
    robots: { index: false, follow: true },
    alternates: {
      canonical: `https://ccut.app/${lang}/register`,
      languages: {
        es: "https://ccut.app/es/register",
        en: "https://ccut.app/en/register",
      },
    },
  };
}

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const authDict = dict.auth as AuthDictionary;

  return (
    <AuthShell lang={lang} authDict={authDict} activeView="register">
      <RegisterForm lang={lang} authDict={authDict} />
    </AuthShell>
  );
}
