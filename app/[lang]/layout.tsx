import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "../globals.css";

export const viewport: Viewport = {
  themeColor: "#f4f3ef",
  minimumScale: 1,
  initialScale: 1,
  width: "device-width",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "ClearCut Studio — Tu Estudio Local de Imagen, Documentos y Medios",
    template: "%s",
  },
  description:
    "Estudio local privacy-first en tu navegador (0 bytes subidos): elimina fondos con IA, comprime a WebP/AVIF, limpia metadatos EXIF, extrae paletas CSS, genera favicons y edita activos visuales sin registros ni marcas de agua.",
  keywords:
    "eliminar fondo, remover fondo, fondo transparente, background remover, optimizador de imágenes, webp, avif, limpiar exif, generador de favicons, extraer colores, clearcut studio",
  metadataBase: new URL("https://studio.fabianh.me"),
  alternates: {
    canonical: "/es",
    languages: {
      es: "/es",
      en: "/en",
      "x-default": "/es",
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/favicon/site.webmanifest",
  applicationName: "ClearCut Studio",
  appleWebApp: {
    title: "ClearCut Studio",
  },
  openGraph: {
    type: "website",
    title: "ClearCut Studio — Tu Estudio Local de Imagen, Documentos y Medios",
    description:
      "Estudio local en tu navegador con 0 bytes subidos: IA WebAssembly, compresión AVIF/WebP, limpieza EXIF, paletas CSS y herramientas creativas sin marcas de agua.",
    url: "https://studio.fabianh.me",
    images: [
      {
        url: "https://res.cloudinary.com/dvjzjasfg/image/upload/v1780438455/CleanCut-OpenGraph_oabyky.png",
        width: 1280,
        height: 720,
        alt: "ClearCut Studio — Estudio Local de Precisión en el Navegador",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearCut Studio — Tu Estudio Local de Imagen, Documentos y Medios",
    description:
      "Tu estudio local privacy-first (0 bytes subidos): recorta fondos con IA WebAssembly, optimiza a AVIF/WebP y protege tu privacidad directo en el navegador.",
    images: [
      "https://res.cloudinary.com/dvjzjasfg/image/upload/v1780438455/CleanCut-OpenGraph_oabyky.png",
    ],
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { lang } = await params;
  return (
    <html lang={lang} className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-accent text-foreground bg-[#f4f3ef]">
        <div className="flex-1 flex flex-col">{children}</div>

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ziidunhx2r");
          `}
        </Script>
      </body>
    </html>
  );
}
