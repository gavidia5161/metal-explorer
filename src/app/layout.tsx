import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Metal Explorer",
    template: "%s | Metal Explorer",
  },
  description:
    "Guía para principiantes: descubre los subgéneros del metal, explora álbumes clave y guarda tus favoritos.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <FavoritesProvider>
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <Header />
          <main id="contenido" className="container">
            {children}
          </main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}
