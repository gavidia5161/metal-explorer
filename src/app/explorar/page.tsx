import type { Metadata } from "next";
import { Suspense } from "react";
import { AlbumGridSkeleton } from "@/components/AlbumGridSkeleton";
import { ExploreLoader } from "@/components/ExploreLoader";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Explorar",
  description: "Busca y filtra álbumes de la guía, o encuentra más en Apple Music.",
};

// Pide portadas a la API al visitar la página (con caché).
export const dynamic = "force-dynamic";

export default function ExplorePage() {
  return (
    <>
      <PageHeader title="Explorar">
        Filtra la selección de la guía por subgénero o busca un artista o álbum concreto.
      </PageHeader>

      <Suspense fallback={<AlbumGridSkeleton count={8} />}>
        <ExploreLoader />
      </Suspense>
    </>
  );
}
