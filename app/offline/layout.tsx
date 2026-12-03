import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Sin conexión — ClearCut Studio",
  description:
    "ClearCut Studio está sin conexión a internet. Reintentaremos reconectar automáticamente en cuanto vuelva tu red.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen flex flex-col bg-[#f4f3ef] text-foreground font-accent">
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
