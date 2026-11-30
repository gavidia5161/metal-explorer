"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { SubgenreSlug } from "@/data/subgenres";
import type { Album } from "@/lib/types";

// Los favoritos se guardan en el navegador (localStorage). No hay cuentas ni
// base de datos: cada persona ve solo sus propios favoritos en su dispositivo.
//
// localStorage es un sistema externo a React, así que lo leemos con
// useSyncExternalStore: React se suscribe a él y se vuelve a dibujar cuando
// cambia, sin llamar a setState dentro de un efecto.

const STORAGE_KEY = "metal-explorer:favorites:v1";

type FavoritesContextValue = {
  favorites: Album[];
  /** false en el servidor y durante la carga inicial (evita mostrar "vacío" por error). */
  ready: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (album: Album) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

// ---------- Almacén externo ----------

const listeners = new Set<() => void>();

// Copia en memoria: si el navegador bloquea localStorage, los favoritos siguen
// funcionando mientras dure la visita. undefined = usar lo que haya en localStorage.
let memoryRaw: string | null | undefined;

function subscribe(listener: () => void): () => void {
  // El evento "storage" avisa de cambios hechos desde OTRA pestaña.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      memoryRaw = undefined;
      listener();
    }
  };

  listeners.add(listener);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string | null {
  if (memoryRaw !== undefined) return memoryRaw;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null; // En el servidor no existe localStorage.
}

function writeFavorites(albums: Album[]): void {
  const raw = JSON.stringify(albums);
  memoryRaw = raw;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Si el navegador bloquea el almacenamiento, los favoritos quedan solo en memoria.
  }
  listeners.forEach((listener) => listener());
}

// "¿Ya estamos en el navegador?": falso en el servidor y al hidratar, verdadero después.
const subscribeToNothing = () => () => {};
const getReadyOnClient = () => true;
const getReadyOnServer = () => false;

// ---------- Lectura segura ----------

function safeUrl(value: unknown): string | null {
  return typeof value === "string" && value.startsWith("https://") ? value : null;
}

/** Convierte el texto guardado en álbumes, descartando datos viejos o editados a mano. */
function parseFavorites(raw: string | null): Album[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const albums: Album[] = [];
    for (const item of parsed) {
      if (typeof item !== "object" || item === null) continue;
      const data = item as Record<string, unknown>;
      if (
        typeof data.id !== "string" ||
        typeof data.title !== "string" ||
        typeof data.artist !== "string"
      ) {
        continue;
      }
      albums.push({
        id: data.id,
        title: data.title,
        artist: data.artist,
        year: typeof data.year === "number" ? data.year : null,
        artworkUrl: safeUrl(data.artworkUrl),
        link: safeUrl(data.link),
        subgenre: typeof data.subgenre === "string" ? (data.subgenre as SubgenreSlug) : null,
        genre: typeof data.genre === "string" ? data.genre : null,
      });
    }
    return albums;
  } catch {
    return [];
  }
}

// ---------- Proveedor y hook ----------

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = useSyncExternalStore(subscribeToNothing, getReadyOnClient, getReadyOnServer);
  const favorites = useMemo(() => parseFavorites(raw), [raw]);

  const isFavorite = (id: string) => favorites.some((album) => album.id === id);

  const toggleFavorite = (album: Album) => {
    // Se lee el valor más reciente, por si hubo otro cambio justo antes.
    const current = parseFavorites(getSnapshot());
    writeFavorites(
      current.some((item) => item.id === album.id)
        ? current.filter((item) => item.id !== album.id)
        : [...current, album],
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, ready, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites debe usarse dentro de <FavoritesProvider>.");
  }
  return context;
}
