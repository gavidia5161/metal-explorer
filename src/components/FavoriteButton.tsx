"use client";

import type { Album } from "@/lib/types";
import { useFavorites } from "./FavoritesProvider";

export function FavoriteButton({ album }: { album: Album }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(album.id);

  return (
    <button
      type="button"
      className="fav-button"
      aria-pressed={active}
      aria-label={`Favorito: ${album.title}`}
      onClick={() => toggleFavorite(album)}
    >
      <span aria-hidden="true">{active ? "♥" : "♡"}</span>
      <span>{active ? "Guardado" : "Guardar"}</span>
    </button>
  );
}
