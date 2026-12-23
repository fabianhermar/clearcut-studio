import { getDictionary, Locale } from "@/lib/dictionaries";
import HomeClient from "./home-client";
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
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <>
      {/* The page is static, so `?tool=` is resolved in the browser. Flag it before first
          paint to hide the landing (see globals.css) until HomeClient opens the tool. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            'if(new URLSearchParams(location.search).get("tool"))document.documentElement.dataset.toolBoot=""',
        }}
      />
      <HomeClient dict={dict} lang={lang as Locale} />
    </>
  );
}
