"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { subgenres, type SubgenreSlug } from "@/data/subgenres";
import { normalizeName } from "@/lib/text";
import type { Album } from "@/lib/types";
import { AlbumGrid } from "./AlbumGrid";
import { AlbumGridSkeleton } from "./AlbumGridSkeleton";

type SearchState = {
  status: "idle" | "loading" | "success" | "error";
  albums: Album[];
  message: string;
};

const MIN_ONLINE_CHARS = 3;
const DEBOUNCE_MS = 400;

export function ExploreClient({ catalog }: { catalog: Album[] }) {
  const [term, setTerm] = useState("");
  const [subgenre, setSubgenre] = useState<"all" | SubgenreSlug>("all");
  const [search, setSearch] = useState<SearchState>({ status: "idle", albums: [], message: "" });
  const [attempt, setAttempt] = useState(0);

  const query = term.trim();
  const canSearchOnline = query.length >= MIN_ONLINE_CHARS;

  // Búsqueda en Apple: espera a que termines de escribir y pide los datos a nuestra API.
  useEffect(() => {
    if (!canSearchOnline) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setSearch((previous) => ({ ...previous, status: "loading", message: "" }));

      try {
        const response = await fetch(`/api/albums/search?term=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = (await response.json().catch(() => null)) as {
          albums?: Album[];
          error?: string;
        } | null;

        if (!response.ok || !data?.albums) {
          setSearch({
            status: "error",
            albums: [],
            message: data?.error ?? "No pudimos completar la búsqueda.",
          });
          return;
        }

        setSearch({ status: "success", albums: data.albums, message: "" });
      } catch {
        if (controller.signal.aborted) return;
        setSearch({
          status: "error",
          albums: [],
          message: "No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.",
        });
      }
    }, DEBOUNCE_MS);

    // Si escribes otra letra antes de que termine, se cancela la búsqueda anterior.
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, canSearchOnline, attempt]);

  // Filtro de la lista propia (instantáneo, no usa la API).
  const normalizedQuery = normalizeName(query);
  const filteredCatalog = catalog.filter((album) => {
    const matchesSubgenre = subgenre === "all" || album.subgenre === subgenre;
    const matchesText =
      normalizedQuery === "" || normalizeName(`${album.title} ${album.artist}`).includes(normalizedQuery);
    return matchesSubgenre && matchesText;
  });

  return (
    <>
      <div className="controls">
        <div className="search-field">
          <label htmlFor="album-search">Buscar por artista o álbum</label>
          <input
            id="album-search"
            type="search"
            className="search-input"
            placeholder="Por ejemplo: Metallica"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            autoComplete="off"
          />
          <p className="field-hint">
            {query.length > 0 && !canSearchOnline
              ? `Escribe al menos ${MIN_ONLINE_CHARS} letras para buscar también en Apple Music.`
              : "Filtra la selección de la guía y, con 3 letras o más, busca más álbumes en Apple Music."}
          </p>
        </div>

        <fieldset className="filter-group">
          <legend>Subgénero</legend>
          <ul className="chip-list">
            <li>
              <button
                type="button"
                className="chip chip-button"
                aria-pressed={subgenre === "all"}
                onClick={() => setSubgenre("all")}
              >
                Todos
              </button>
            </li>
            {subgenres.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  className="chip chip-button"
                  style={{ "--accent": item.accent } as CSSProperties}
                  aria-pressed={subgenre === item.slug}
                  onClick={() => setSubgenre(item.slug)}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </fieldset>
      </div>

      <section className="section" aria-labelledby="guide-results">
        <h2 id="guide-results">Selección de la guía</h2>
        <p className="result-count" aria-live="polite">
          {filteredCatalog.length === 1 ? "1 álbum" : `${filteredCatalog.length} álbumes`}
        </p>
        {filteredCatalog.length > 0 ? (
          <AlbumGrid albums={filteredCatalog} />
        ) : (
          <div className="notice">
            <p>Ningún álbum de la guía coincide con tu búsqueda.</p>
            <p>Prueba con otro subgénero, borra el texto o busca en Apple Music más abajo.</p>
          </div>
        )}
      </section>

      {canSearchOnline ? (
        <section className="section" aria-labelledby="online-results">
          <h2 id="online-results">Resultados en Apple Music</h2>

          {search.status === "loading" || search.status === "idle" ? (
            <AlbumGridSkeleton count={4} />
          ) : null}

          {search.status === "error" ? (
            <div className="notice notice-error" role="alert">
              <p>{search.message}</p>
              <button
                type="button"
                className="button"
                onClick={() => setAttempt((value) => value + 1)}
              >
                Intentar de nuevo
              </button>
            </div>
          ) : null}

          {search.status === "success" && search.albums.length === 0 ? (
            <div className="notice">
              <p>Apple no devolvió álbumes para «{query}».</p>
              <p>Revisa la ortografía o prueba con el nombre de la banda.</p>
            </div>
          ) : null}

          {search.status === "success" && search.albums.length > 0 ? (
            <AlbumGrid albums={search.albums} />
          ) : null}
        </section>
      ) : null}
    </>
  );
}
