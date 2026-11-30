import { slugify } from "../lib/text";
import type { SubgenreSlug } from "./subgenres";

// Lista de álbumes elegida por nosotros. La app funciona con esta lista aunque
// la API de Apple falle: en ese caso solo faltarán las portadas.
//
// Para añadir un álbum, agrega una línea. Usa el nombre del álbum tal como
// suele aparecer en las tiendas, porque así se encuentra la portada.

export type SeedAlbum = {
  artist: string;
  title: string;
  year: number;
  subgenre: SubgenreSlug;
  /** true = aparece en "Álbumes para empezar" de la página de inicio. */
  featured?: boolean;
  /**
   * Opcionales, solo para casos que `npm run covers` no resuelva solo.
   * Los ids están al final de las direcciones de Apple Music:
   *   music.apple.com/us/artist/slayer/NUMERO   -> appleArtistId
   *   music.apple.com/us/album/reign-in-blood/NUMERO -> appleCollectionId
   */
  appleArtistId?: number;
  appleCollectionId?: number;
};

/** Identificador estable de un álbum de la lista (también es la clave en covers.json). */
export function seedAlbumId(seed: Pick<SeedAlbum, "artist" | "title">): string {
  return `seed-${slugify(seed.artist)}-${slugify(seed.title)}`;
}

export const seedAlbums: SeedAlbum[] = [
  // Heavy metal
  { artist: "Black Sabbath", title: "Paranoid", year: 1970, subgenre: "heavy-metal", featured: true },
  { artist: "Judas Priest", title: "British Steel", year: 1980, subgenre: "heavy-metal" },
  { artist: "Iron Maiden", title: "The Number of the Beast", year: 1982, subgenre: "heavy-metal" },

  // Thrash metal
  { artist: "Metallica", title: "Master of Puppets", year: 1986, subgenre: "thrash-metal", featured: true },
  { artist: "Slayer", title: "Reign in Blood", year: 1986, subgenre: "thrash-metal" },
  { artist: "Megadeth", title: "Rust in Peace", year: 1990, subgenre: "thrash-metal" },

  // Death metal
  { artist: "Morbid Angel", title: "Altars of Madness", year: 1989, subgenre: "death-metal" },
  { artist: "Death", title: "Symbolic", year: 1995, subgenre: "death-metal" },
  { artist: "At the Gates", title: "Slaughter of the Soul", year: 1995, subgenre: "death-metal", featured: true },

  // Black metal
  { artist: "Bathory", title: "Under the Sign of the Black Mark", year: 1987, subgenre: "black-metal" },
  { artist: "Darkthrone", title: "A Blaze in the Northern Sky", year: 1992, subgenre: "black-metal" },
  { artist: "Emperor", title: "In the Nightside Eclipse", year: 1994, subgenre: "black-metal" },

  // Doom metal
  { artist: "Candlemass", title: "Epicus Doomicus Metallicus", year: 1986, subgenre: "doom-metal" },
  { artist: "Sleep", title: "Sleep's Holy Mountain", year: 1992, subgenre: "doom-metal" },
  { artist: "Electric Wizard", title: "Dopethrone", year: 2000, subgenre: "doom-metal" },

  // Power metal
  { artist: "Gamma Ray", title: "Land of the Free", year: 1995, subgenre: "power-metal" },
  { artist: "Blind Guardian", title: "Imaginations from the Other Side", year: 1995, subgenre: "power-metal" },
  { artist: "Sonata Arctica", title: "Ecliptica", year: 1999, subgenre: "power-metal", featured: true },
];
