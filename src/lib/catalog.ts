import { seedAlbumId, seedAlbums } from "@/data/albums";
import covers from "@/data/covers.json";
import type { SubgenreSlug } from "@/data/subgenres";
import { findAlbumCover } from "./itunes";
import type { Album } from "./types";

// covers.json lo genera `npm run covers` (consulta a Apple por ID, una sola vez).
type StoredCover = { artworkUrl: string | null; link: string | null };
const storedCovers = covers as Record<string, StoredCover>;

type CatalogFilter = {
  subgenre?: SubgenreSlug;
  featured?: boolean;
};

/**
 * Devuelve álbumes de nuestra lista con portada y enlace.
 * Primero usa covers.json (sin llamar a Apple). Si un álbum no está ahí,
 * intenta una búsqueda en vivo como plan B.
 */
export async function getCatalog(filter: CatalogFilter = {}): Promise<Album[]> {
  const seeds = seedAlbums.filter(
    (seed) =>
      (filter.subgenre === undefined || seed.subgenre === filter.subgenre) &&
      (filter.featured === undefined || Boolean(seed.featured) === filter.featured),
  );

  return Promise.all(
    seeds.map(async (seed): Promise<Album> => {
      const id = seedAlbumId(seed);
      const found = storedCovers[id] ?? (await findAlbumCover(seed.artist, seed.title));
      return {
        id,
        title: seed.title,
        artist: seed.artist,
        year: seed.year,
        artworkUrl: found?.artworkUrl ?? null,
        link: found?.link ?? null,
        subgenre: seed.subgenre,
        genre: null,
      };
    }),
  );
}
