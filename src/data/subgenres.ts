// Subgéneros escritos por nosotros. Para añadir uno nuevo:
// 1) agrega su slug al tipo SubgenreSlug, 2) agrega un objeto a la lista.

export type SubgenreSlug =
  | "heavy-metal"
  | "thrash-metal"
  | "death-metal"
  | "black-metal"
  | "doom-metal"
  | "power-metal";

export type Subgenre = {
  slug: SubgenreSlug;
  name: string;
  tagline: string;
  description: string;
  sound: string;
  origin: string;
  related: SubgenreSlug[];
  /** Color propio del subgénero (se usa en bordes, chips y bandas). */
  accent: string;
};

export const subgenres: Subgenre[] = [
  {
    slug: "heavy-metal",
    name: "Heavy metal",
    tagline: "Una de las bases del metal: riffs firmes, voces melódicas y solos de guitarra.",
    description:
      "Surgió a finales de los años 60 y principios de los 70, con Black Sabbath como una de sus grandes referencias, y tomó su forma clásica a finales de los 70 y en los 80 con bandas como Judas Priest e Iron Maiden. Es el punto de partida más sencillo para entender el resto de los subgéneros.",
    sound:
      "Riffs de guitarra marcados, voces melódicas y a menudo agudas, y solos de guitarra protagonistas.",
    origin: "Reino Unido, desde finales de los años 60 y durante los 70 y 80.",
    related: ["thrash-metal", "power-metal", "doom-metal"],
    accent: "#e0a030",
  },
  {
    slug: "thrash-metal",
    name: "Thrash metal",
    tagline: "Más rápido y más agresivo: velocidad, riffs cortantes y mucha energía.",
    description:
      "Nació a comienzos de los años 80 al mezclar la velocidad del punk hardcore con la técnica del heavy metal clásico. Metallica, Slayer, Megadeth y Anthrax forman la llamada «Big Four» del thrash.",
    sound: "Guitarras rápidas y secas, baterías veloces y voces gritadas o rasposas.",
    origin: "Estados Unidos, principalmente California, a comienzos de los años 80.",
    related: ["heavy-metal", "death-metal"],
    accent: "#d9482b",
  },
  {
    slug: "death-metal",
    name: "Death metal",
    tagline: "Voces guturales, ritmos extremos y mucha técnica.",
    description:
      "Se desarrolló a mediados y finales de los años 80, con influencias del thrash y otros estilos extremos, y un sonido más oscuro y brutal. Con el tiempo apareció también una versión más melódica, muy ligada a la escena sueca, de la que At the Gates es una referencia.",
    sound: "Voz gutural, afinaciones graves, doble bombo veloz y riffs complejos.",
    origin: "Estados Unidos (con Florida como escena clave) y Suecia, desde mediados de los años 80.",
    related: ["thrash-metal", "black-metal"],
    accent: "#8d6bd6",
  },
  {
    slug: "black-metal",
    name: "Black metal",
    tagline: "Atmósfera fría y oscura, guitarras en tremolo y voces chillonas.",
    description:
      "Bandas como Venom y Bathory sentaron las bases en los años 80, y a comienzos de los 90 la escena noruega, con Darkthrone y Emperor, definió su sonido más reconocible. Algunas corrientes buscan una producción cruda; otras usan un sonido más definido.",
    sound:
      "Guitarras tocadas en tremolo, batería muy rápida y voz chillona; algunas corrientes usan una producción cruda.",
    origin: "Reino Unido y otros países de Europa en los años 80; Noruega a comienzos de los 90.",
    related: ["death-metal", "doom-metal"],
    accent: "#5fa8a0",
  },
  {
    slug: "doom-metal",
    name: "Doom metal",
    tagline: "Lento, pesado y oscuro: la lentitud como forma de intensidad.",
    description:
      "Toma el sonido pesado y lento de Black Sabbath y lo lleva al extremo, con tempos pausados y un ambiente sombrío. Candlemass lo desarrolló en Suecia durante los años 80, y bandas como Sleep y Electric Wizard lo acercaron al stoner.",
    sound: "Tempos lentos, riffs gruesos afinados hacia lo grave y ambientes sombríos.",
    origin: "Reino Unido, con Black Sabbath como raíz, y luego Suecia y Estados Unidos desde los años 80.",
    related: ["heavy-metal", "black-metal"],
    accent: "#7a9a4a",
  },
  {
    slug: "power-metal",
    name: "Power metal",
    tagline: "Rápido, melódico y épico, a veces con historias de fantasía.",
    description:
      "Combina velocidad y melodías brillantes con coros; sus letras a menudo tratan de fantasía, mitología y aventuras. Se consolidó en Europa a finales de los años 80 y en los 90, con Helloween, Gamma Ray, Blind Guardian y, más tarde, Sonata Arctica.",
    sound:
      "Voces agudas y limpias, doble bombo veloz, guitarras melódicas y, a veces, teclados.",
    origin: "Europa (sobre todo Alemania y Finlandia), a finales de los años 80 y en los 90.",
    related: ["heavy-metal"],
    accent: "#4a8fe0",
  },
];

export function getSubgenre(slug: string): Subgenre | undefined {
  return subgenres.find((subgenre) => subgenre.slug === slug);
}
