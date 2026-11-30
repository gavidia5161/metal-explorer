"use client";

import Link from "next/link";
import { AlbumGrid } from "./AlbumGrid";
import { AlbumGridSkeleton } from "./AlbumGridSkeleton";
import { useFavorites } from "./FavoritesProvider";

export function FavoritesList() {
  const { favorites, ready } = useFavorites();

  if (!ready) {
    return <AlbumGridSkeleton count={3} />;
  }

  if (favorites.length === 0) {
    return (
      <div className="notice">
        <p>Todavía no guardaste ningún álbum.</p>
        <p>
          Toca «Guardar» en cualquier álbum para verlo aquí.{" "}
          <Link href="/explorar" className="text-link-inline">
            Ir a explorar
          </Link>
        </p>
      </div>
    );
  }

  return <AlbumGrid albums={favorites} />;
}
