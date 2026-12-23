import type { Metadata } from "next";
import { NotFoundCanvas } from "@/components/studio/not-found-canvas";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — ClearCut Studio",
  description: "La página que buscas no existe. / The page you are looking for does not exist.",
};

// Served as a static file for every unmatched URL, so bots probing paths never run a function.
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen flex flex-col font-accent text-foreground bg-[#f4f3ef]">
        <NotFoundCanvas defaultLang="es" />
      </body>
    </html>
  );
}
