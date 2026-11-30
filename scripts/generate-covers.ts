/**
 * Genera src/data/covers.json con la portada y el enlace de cada álbum de
 * src/data/albums.ts, consultando a Apple POR ID en vez de por texto.
 *
 * Uso:
 *   npm run covers            # completa solo los álbumes que faltan
 *   npm run covers -- --force # vuelve a consultar todos
 *
 * Pasos para cada álbum:
 *   1) Si el álbum tiene appleCollectionId -> consulta directa por ese id.
 *   2) Si no, obtiene el id del artista (o usa appleArtistId), pide TODOS los
 *      álbumes de ese artista (lookup?id=...&entity=album) y busca el título ahí.
 *
 * Apple limita la API a unas 20 llamadas por minuto, así que el script espera
 * entre llamadas y reintenta si recibe un error. Tarda un par de minutos.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { seedAlbumId, seedAlbums, type SeedAlbum } from "../src/data/albums";
import { normalizeName, normalizeTitle } from "../src/lib/text";

type Cover = {
  artworkUrl: string;
  link: string | null;
  collectionId: number;
  artistId: number | null;
};

type Item = {
  wrapperType?: string;
  collectionId?: number;
  collectionName?: string;
  artistId?: number;
  artistName?: string;
  artworkUrl100?: string;
  collectionViewUrl?: string;
  primaryGenreName?: string;
};

const OUTPUT = path.join(process.cwd(), "src", "data", "covers.json");
const COUNTRY = process.env.ITUNES_COUNTRY ?? "US";
const PAUSE_MS = Number(process.env.COVERS_PAUSE_MS ?? 3500);
const MAX_ATTEMPTS = 3;
const force = process.argv.includes("--force");

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Llama a la API de Apple con pausa previa y reintentos si responde con error. */
async function callApi(endpoint: "search" | "lookup", params: Record<string, string>): Promise<Item[]> {
  const query = new URLSearchParams({ ...params, country: COUNTRY });
  const url = `https://itunes.apple.com/${endpoint}?${query.toString()}`;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    await sleep(PAUSE_MS);
    const response = await fetch(url);

    if (response.ok) {
      const data = (await response.json()) as { results?: Item[] };
      return data.results ?? [];
    }

    console.warn(`   Apple respondió ${response.status} (intento ${attempt} de ${MAX_ATTEMPTS}).`);
    await sleep(attempt * PAUSE_MS * 3);
  }

  throw new Error(`Apple no respondió bien a la consulta «${endpoint}».`);
}

function toCover(item: Item): Cover {
  return {
    // Apple entrega 100x100; pedimos una versión más grande.
    artworkUrl: (item.artworkUrl100 ?? "").replace(/\/\d+x\d+bb\.(jpg|png|webp)$/, "/400x400bb.$1"),
    link: item.collectionViewUrl ?? null,
    collectionId: item.collectionId ?? 0,
    artistId: item.artistId ?? null,
  };
}

/** Elige el álbum con ese título entre todos los de un artista. */
function pickAlbum(items: Item[], title: string): Item | null {
  const wanted = normalizeTitle(title);
  const albums = items.filter(
    (item) => item.wrapperType === "collection" && item.collectionId && item.collectionName && item.artworkUrl100,
  );

  const exact = albums.filter((item) => normalizeTitle(item.collectionName ?? "") === wanted);
  const pool =
    exact.length > 0
      ? exact
      : albums.filter((item) => normalizeTitle(item.collectionName ?? "").includes(wanted));

  // Entre varias ediciones, preferimos el nombre más corto (suele ser la edición normal).
  pool.sort((a, b) => (a.collectionName ?? "").length - (b.collectionName ?? "").length);
  return pool[0] ?? null;
}

/** Busca posibles ids del artista (con el nombre exacto), priorizando los de género metal. */
async function findArtistIds(artist: string): Promise<number[]> {
  const items = await callApi("search", { term: artist, media: "music", entity: "musicArtist", limit: "10" });
  const wanted = normalizeName(artist);

  const exact = items.filter(
    (item) => item.artistId && item.artistName && normalizeName(item.artistName) === wanted,
  );
  const metalScore = (item: Item) => (/metal/i.test(item.primaryGenreName ?? "") ? 1 : 0);
  exact.sort((a, b) => metalScore(b) - metalScore(a));

  const ids = exact.map((item) => item.artistId as number);
  return [...new Set(ids)].slice(0, 3);
}

async function resolveAlbum(seed: SeedAlbum): Promise<Cover | null> {
  // Caso 1: id del álbum escrito a mano.
  if (seed.appleCollectionId) {
    const items = await callApi("lookup", { id: String(seed.appleCollectionId) });
    const item = items.find((entry) => entry.collectionId === seed.appleCollectionId && entry.artworkUrl100);
    return item ? toCover(item) : null;
  }

  // Caso 2: por artista.
  const artistIds = seed.appleArtistId ? [seed.appleArtistId] : await findArtistIds(seed.artist);

  if (artistIds.length === 0) {
    console.warn(`   No se encontró un artista llamado «${seed.artist}» en Apple.`);
    return null;
  }

  for (const artistId of artistIds) {
    const items = await callApi("lookup", { id: String(artistId), entity: "album", limit: "200" });
    const match = pickAlbum(items, seed.title);
    if (match) return toCover(match);

    const seen = items
      .filter((item) => item.wrapperType === "collection")
      .map((item) => item.collectionName)
      .slice(0, 6);
    console.warn(`   El artista ${artistId} no tiene «${seed.title}». Algunos álbumes que sí tiene:`, seen);
  }

  return null;
}

async function readExisting(): Promise<Record<string, Cover>> {
  try {
    return JSON.parse(await readFile(OUTPUT, "utf8")) as Record<string, Cover>;
  } catch {
    return {};
  }
}

/** Guarda en el mismo orden de la lista de álbumes. */
async function save(covers: Record<string, Cover>): Promise<void> {
  const ordered: Record<string, Cover> = {};
  for (const seed of seedAlbums) {
    const id = seedAlbumId(seed);
    if (covers[id]) ordered[id] = covers[id];
  }
  await writeFile(OUTPUT, JSON.stringify(ordered, null, 2) + "\n", "utf8");
}

async function main() {
  const covers: Record<string, Cover> = force ? {} : await readExisting();
  const failed: SeedAlbum[] = [];

  console.log(`Tienda: ${COUNTRY}. Pausa entre llamadas: ${PAUSE_MS} ms.\n`);

  for (const [index, seed] of seedAlbums.entries()) {
    const id = seedAlbumId(seed);
    const label = `[${index + 1}/${seedAlbums.length}] ${seed.artist} - ${seed.title}`;

    if (covers[id]) {
      console.log(`${label}: ya estaba guardado.`);
      continue;
    }

    console.log(label);

    let cover: Cover | null = null;
    try {
      cover = await resolveAlbum(seed);
    } catch (error) {
      console.warn("   Error:", error instanceof Error ? error.message : error);
    }

    if (cover) {
      covers[id] = cover;
      await save(covers);
      console.log("   Listo.");
    } else {
      failed.push(seed);
    }
  }

  await save(covers);

  console.log(`\nGuardados: ${Object.keys(covers).length} de ${seedAlbums.length}. Archivo: ${OUTPUT}`);

  if (failed.length > 0) {
    console.log("\nNo se resolvieron estos álbumes:");
    for (const seed of failed) console.log(`  - ${seed.artist}: ${seed.title}`);
    console.log(
      "\nPuedes volver a ejecutar `npm run covers` (retoma donde quedó) o escribir appleArtistId / appleCollectionId en src/data/albums.ts.",
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
