# Metal Explorer

Guía para principiantes para explorar **subgéneros y álbumes de metal**. Proyecto de clase hecho con Next.js (App Router) y TypeScript.

## Qué hace

- **Inicio (`/`)**: presentación, atajos a los subgéneros y álbumes para empezar.
- **Subgéneros (`/subgeneros`)**: lista de subgéneros con su origen.
- **Detalle (`/subgeneros/[slug]`)**: descripción, cómo suena, álbumes recomendados y subgéneros relacionados.
- **Explorar (`/explorar`)**: busca por texto, filtra por subgénero y busca más álbumes en Apple Music.
- **Favoritos (`/favoritos`)**: álbumes guardados (se almacenan en el navegador, sin cuentas).
- **API propia (`/api/albums/search`)**: intermediario hacia la API de búsqueda de Apple.

## Requisitos

- Node.js **20.9 o superior** (`node -v` para comprobarlo)
- npm (viene con Node.js)

## Cómo ejecutarlo

```bash
npm install
cp .env.example .env.local   # en Windows (PowerShell): copy .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

Otros comandos:

| Comando | Para qué sirve |
|---|---|
| `npm run build` | Compila la versión de producción (haz esto antes de publicar) |
| `npm run start` | Ejecuta la versión compilada |
| `npm run lint` | Revisa el estilo del código |
| `npm run typecheck` | Revisa los tipos de TypeScript |
| `npm run covers` | Genera `src/data/covers.json` consultando a Apple por ID (ver abajo) |

## Variables de entorno

La API de Apple **no necesita clave**. Las variables son opcionales (ver `.env.example`):

| Variable | Qué hace |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública de la web (se usa en los metadatos) |
| `ITUNES_COUNTRY` | Tienda de Apple usada en las búsquedas (por defecto `US`) |

`.env.local` no se sube a GitHub (está en `.gitignore`); `.env.example` sí.

## Estructura

```
src/
  app/                    Rutas (App Router), layout, estilos, error y not-found
    api/albums/search/    Ruta de API (GET)
  components/             Componentes de servidor y de cliente
  data/                   Subgéneros y álbumes escritos por nosotros
  lib/                    Cliente de Apple, catálogo y utilidades
scripts/                  generate-covers.ts (se ejecuta con npm run covers)
```

### Componentes de servidor y de cliente

- **Servidor** (piden datos, no usan hooks): páginas, `FeaturedAlbums`, `SubgenreAlbums`, `ExploreLoader`, `AlbumCard`…
- **Cliente** (`"use client"`): `ExploreClient` usa `useState` y `useEffect` para el buscador; `FavoritesProvider` usa `useSyncExternalStore` para sincronizar los favoritos con `localStorage`; `FavoriteButton`, `NavLinks`, `FavoritesList` y `error.tsx` también son componentes de cliente.

## Cómo añadir contenido

- **Un álbum**: agrega una línea en `src/data/albums.ts`. Usa el nombre tal como aparece en las tiendas para que se encuentre la portada. Si la API no lo encuentra, se muestra una portada de reemplazo.
- **Un subgénero**: agrega su slug al tipo `SubgenreSlug` y un objeto en `src/data/subgenres.ts`.

## Cómo funciona la lista propia y la API

La app **no depende de la búsqueda**: los álbumes, años y subgéneros salen de `src/data`. El año mostrado corresponde al lanzamiento original; el enlace de Apple Music puede llevar a una reedición disponible en su catálogo. La API de Apple se usa para dos cosas:

1. **Portadas y enlaces de la lista propia:** se generan **una sola vez** con `npm run covers` y se guardan en `src/data/covers.json` (que se sube a GitHub). Así las páginas no llaman a Apple para estos álbumes.
2. **Búsqueda libre en Explorar:** consulta en vivo a través de `/api/albums/search`, con caché de una hora y mensaje de error con reintento.

### Generar las portadas (`npm run covers`)

El script consulta a Apple **por ID** en vez de por texto: obtiene el ID del artista, pide toda su discografía (`lookup?id=...&entity=album`) y busca ahí el título. Espera ~3,5 s entre llamadas por el límite de Apple (unas 20 por minuto), así que tarda un par de minutos. Si lo ejecutas de nuevo, solo completa lo que falta (`npm run covers -- --force` repite todo).

Si algún álbum no se resuelve, el script lo avisa. Puedes ayudarlo en `src/data/albums.ts` con los IDs que aparecen al final de las direcciones de Apple Music:

```ts
{ artist: "Slayer", title: "Reign in Blood", year: 1986, subgenre: "thrash-metal",
  appleArtistId: 123456 }             // ejemplo ficticio: usa el id real de Apple Music
  // o appleCollectionId: 1234567     // opcional: id del álbum, la consulta más directa
```

Si un álbum no está en `covers.json`, la app intenta una búsqueda en vivo como plan B y, si falla, muestra una portada de reemplazo (el motivo queda escrito en la terminal con `[portadas]`).

## Publicar (GitHub + Vercel)

1. Crea un repositorio vacío en GitHub.
2. En esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Primera versión de Metal Explorer"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/metal-explorer.git
   git push -u origin main
   ```
   Asegúrate de incluir `package-lock.json` (se crea con `npm install`).
3. En [vercel.com](https://vercel.com), crea un proyecto nuevo e importa el repositorio. Vercel detecta Next.js solo.
4. En *Settings > Environment Variables* agrega `NEXT_PUBLIC_SITE_URL` con la URL que te dé Vercel (opcional: `ITUNES_COUNTRY`).
5. Despliega. Cada `git push` a `main` publica una versión nueva.

## Créditos y límites

- Portadas y búsqueda: API de búsqueda de Apple (iTunes Search API). Cada tarjeta enlaza a su álbum en Apple Music y muestra el distintivo oficial **Listen on Apple Music**, servido desde las herramientas de marketing de Apple.
- Apple indica que el material promocional de la Search API debe usarse para promocionar el contenido correspondiente y junto a un distintivo aprobado. La página de términos de Search API todavía menciona el distintivo “Download on iTunes”, mientras que la guía vigente de identidad de Apple Music indica usar “Listen on Apple Music” para enlaces a álbumes de Apple Music. Para este proyecto se usa el distintivo oficial de Apple Music y enlaces directos al álbum; si se requiere certeza sobre cómo aplica la condición antigua de iTunes a este uso educativo, hay que consultarlo con el docente o con Apple antes de presentarlo como cumplimiento legal confirmado.
- Fuentes oficiales: [Apple Search API](https://performance-partners.apple.com/search-api), [Apple Music Marketing Tools](https://artists.apple.com/support/1117-apple-music-marketing-tools) y [Apple Music Identity Guidelines](https://marketing.services.apple/apple-music-identity-guidelines).
- Los textos de los subgéneros son un resumen sencillo pensado para principiantes.
