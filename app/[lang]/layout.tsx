import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { AuthProvider } from "@/components/auth/auth-provider";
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
  metadataBase: new URL("https://ccut.app"),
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
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/favicon/site.webmanifest",
  applicationName: "ClearCut Studio",
  appleWebApp: {
    title: "ClearCut Studio",
  },
  openGraph: {
    type: "website",
    siteName: "ClearCut Studio",
    title: "ClearCut Studio — Tu Estudio Local de Imagen, Documentos y Medios",
    description:
      "Estudio local en tu navegador con 0 bytes subidos: IA WebAssembly, compresión AVIF/WebP, limpieza EXIF, paletas CSS y herramientas creativas sin marcas de agua.",
    url: "https://ccut.app",
    images: [
      {
        url: "/og-image.png",
        width: 1920,
        height: 1080,
        type: "image/png",
        alt: "ClearCut Studio — Estudio Local de Precisión en el Navegador",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearCut Studio — Tu Estudio Local de Imagen, Documentos y Medios",
    description:
      "Tu estudio local privacy-first (0 bytes subidos): recorta fondos con IA WebAssembly, optimiza a AVIF/WebP y protege tu privacidad directo en el navegador.",
    images: ["/og-image.png"],
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { lang } = await params;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "ClearCut Studio",
        alternateName: "ccut.app",
        url: "https://ccut.app",
      },
      {
        "@type": "Organization",
        name: "ClearCut Studio",
        url: "https://ccut.app",
        logo: "https://ccut.app/favicon/web-app-manifest-512x512.png",
      },
    ],
  };

  return (
    <html lang={lang} className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-accent text-foreground bg-[#f4f3ef]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AuthProvider>
          <div className="flex-1 flex flex-col">{children}</div>
        </AuthProvider>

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
