import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { AccountDashboard } from "@/components/auth/account-dashboard";
import { getDictionary, type Locale } from "@/lib/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";
  return {
    title: isEs ? "Mi Cuenta | ClearCut Studio" : "My Account | ClearCut Studio",
    description: isEs
      ? "Gestiona tu cuenta de ClearCut Studio, créditos de Prompt Studio y suscripción."
      : "Manage your ClearCut Studio account, Prompt Studio credits, and subscription.",
    robots: { index: false, follow: false },
  };
}

export default async function AccountPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="min-h-screen bg-background studio-grid flex flex-col">
      <Header dict={dict} lang={lang} />
      <main className="flex-1 pt-8 pb-20">
        <Suspense fallback={null}>
          <AccountDashboard lang={lang} />
        </Suspense>
      </main>
      <Footer dict={dict} lang={lang} />
    </div>
  );
}
