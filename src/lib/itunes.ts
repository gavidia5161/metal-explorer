import type { Album } from "./types";
import { normalizeName, normalizeTitle } from "./text";

// Cliente de la API de búsqueda de Apple (iTunes Search API).
// No necesita clave. Apple indica un límite aproximado de 20 llamadas por
// minuto, por eso las respuestas se guardan en la caché de Next.js.

const SEARCH_URL = "https://itunes.apple.com/search";

const ONE_HOUR = 60 * 60;
const ONE_WEEK = 60 * 60 * 24 * 7;

type ITunesItem = {
  collectionId?: number;
  collectionName?: string;
  artistName?: string;
  artworkUrl100?: string;
  collectionViewUrl?: string;
  releaseDate?: string;
  primaryGenreName?: string;
};

type ITunesResponse = {
  results?: ITunesItem[];
};

/** Apple entrega la portada en 100x100; pedimos una versión más grande. */
function upgradeArtwork(url?: string): string | null {
  if (!url) return null;
  return url.replace(/\/\d+x\d+bb\.(jpg|png|webp)$/, "/400x400bb.$1");
}

function toAlbum(item: ITunesItem): Album | null {
  if (!item.collectionId || !item.collectionName || !item.artistName) return null;

  const year = item.releaseDate ? new Date(item.releaseDate).getUTCFullYear() : NaN;

  return {
    id: `apple-${item.collectionId}`,
    title: item.collectionName,
    artist: item.artistName,
    year: Number.isFinite(year) ? year : null,
    artworkUrl: upgradeArtwork(item.artworkUrl100),
    link: item.collectionViewUrl ?? null,
    subgenre: null,
    genre: item.primaryGenreName ?? null,
  };
}

/** Busca álbumes por texto. Lanza un error si Apple no responde bien. */
export async function searchAlbums(
  term: string,
  limit = 12,
  revalidateSeconds = ONE_HOUR,
): Promise<Album[]> {
  const params = new URLSearchParams({
    term,
    media: "music",
    entity: "album",
    limit: String(limit),
    country: process.env.ITUNES_COUNTRY ?? "US",
  });

  const response = await fetch(`${SEARCH_URL}?${params.toString()}`, {
    next: { revalidate: revalidateSeconds },
  });

  if (!response.ok) {
    throw new Error(`Apple respondió con el estado ${response.status}`);
  }

  const data = (await response.json()) as ITunesResponse;

  return (data.results ?? [])
    .map(toAlbum)
    .filter((album): album is Album => album !== null);
}

/**
 * Busca la portada y el enlace de un álbum de nuestra lista.
 * Si algo falla o no hay una coincidencia clara, devuelve null (la app
 * mostrará una portada de reemplazo en vez de romperse).
 */
export async function findAlbumCover(
  artist: string,
  title: string,
): Promise<Pick<Album, "artworkUrl" | "link"> | null> {
  try {
    const results = await searchAlbums(`${artist} ${title}`, 8, ONE_WEEK);

    const wantedArtist = normalizeName(artist);
    const wantedTitle = normalizeTitle(title);

    const sameArtist = results.filter((album) => {
      const candidate = normalizeName(album.artist);
      return candidate.includes(wantedArtist) || wantedArtist.includes(candidate);
    });

    const exact = sameArtist.find((album) => normalizeTitle(album.title) === wantedTitle);
    const loose = sameArtist.find((album) => normalizeTitle(album.title).includes(wantedTitle));
    const match = exact ?? loose;

    if (!match) {
      const seen = results.map((album) => `${album.artist} - ${album.title}`).slice(0, 5);
      console.warn(`[portadas] Sin coincidencia para «${title}» de ${artist}. Apple devolvió:`, seen);
      return null;
    }

    return { artworkUrl: match.artworkUrl, link: match.link };
  } catch (error) {
    console.warn(`[portadas] Falló la consulta de «${title}» de ${artist}:`, error);
    return null;
  }
}
