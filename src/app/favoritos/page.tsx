import type { Metadata } from "next";
import { FavoritesList } from "@/components/FavoritesList";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Favoritos",
};

export default function FavoritesPage() {
  return (
    <>
      <PageHeader title="Favoritos">
        Tus álbumes guardados. Se almacenan solo en este navegador, así que no necesitas una
        cuenta.
      </PageHeader>

      <div className="section">
        <FavoritesList />
      </div>
    </>
  );
}
