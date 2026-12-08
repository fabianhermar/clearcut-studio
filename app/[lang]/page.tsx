import { getDictionary, Locale } from "@/lib/dictionaries";
import HomeClient from "./home-client";
import { resolveToolSlug } from "@/lib/tools-catalog";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === "es";

  const title = isEs
    ? "ClearCut Studio — Tu Estudio Local de Imagen, Documentos y Medios"
    : "ClearCut Studio — The Privacy-First Local Studio for Images, Documents & Media";

  const description = isEs
    ? "Tu estudio local privacy-first en el navegador (0 bytes subidos). Elimina fondos con IA WebAssembly, optimiza a WebP/AVIF, borra metadatos EXIF, extrae paletas CSS, genera favicons y crea sin registros ni marcas de agua."
    : "The privacy-first local studio for images, documents & media (0 bytes uploaded). Remove backgrounds with WebAssembly AI, compress to WebP/AVIF, strip EXIF metadata, extract CSS gradients, and generate favicons directly in your browser.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": "/es",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://ccut.app/${lang}`,
      siteName: "ClearCut Studio",
      locale: isEs ? "es_ES" : "en_US",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1920,
          height: 1080,
          type: "image/png",
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{ tool?: string | string[] }>;
}) {
  const { lang } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const rawTool = Array.isArray(resolvedSearchParams?.tool)
    ? resolvedSearchParams.tool[0]
    : resolvedSearchParams?.tool;
  const initialTool = resolveToolSlug(rawTool ?? null);
  const dict = await getDictionary(lang as Locale);

  return (
    <HomeClient
      dict={dict}
      lang={lang as Locale}
      initialTool={initialTool}
    />
  );
}
