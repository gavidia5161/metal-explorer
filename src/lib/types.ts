import type { SubgenreSlug } from "@/data/subgenres";

/** Forma única de un álbum en toda la app (de la lista propia o de Apple). */
export type Album = {
  id: string;
  title: string;
  artist: string;
  year: number | null;
  artworkUrl: string | null;
  /** Enlace a la ficha del álbum en Apple Music, si lo tenemos. */
  link: string | null;
  /** Subgénero asignado por nosotros (solo en la lista propia). */
  subgenre: SubgenreSlug | null;
  /** Género que informa Apple (solo en resultados de búsqueda). */
  genre: string | null;
};
