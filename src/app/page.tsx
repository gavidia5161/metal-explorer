import type { CSSProperties } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { AlbumGridSkeleton } from "@/components/AlbumGridSkeleton";
import { FeaturedAlbums } from "@/components/FeaturedAlbums";
import { subgenres } from "@/data/subgenres";

// Esta página pide portadas a la API en cada visita (las respuestas se guardan
// en caché), así que no se genera de antemano durante el build.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Tu primera guía para entrar al metal</h1>
        <p className="lead">
          Conoce los subgéneros, escucha los álbumes que los definieron y guarda los que quieras
          volver a revisar.
        </p>
        <div className="hero-actions">
          <Link href="/subgeneros" className="button button-primary">
            Ver subgéneros
          </Link>
          <Link href="/explorar" className="button">
            Buscar álbumes
          </Link>
        </div>

        <nav aria-label="Atajos a los subgéneros">
          <ul className="band-strip">
            {subgenres.map((subgenre) => (
              <li key={subgenre.slug}>
                <Link
                  href={`/subgeneros/${subgenre.slug}`}
                  className="band"
                  style={{ "--accent": subgenre.accent } as CSSProperties}
                >
                  {subgenre.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <h2 id="featured-title">Álbumes para empezar</h2>
        <p>Un álbum por subgénero para que tengas por dónde empezar a escuchar.</p>
        <Suspense fallback={<AlbumGridSkeleton count={4} />}>
          <FeaturedAlbums />
        </Suspense>
      </section>
    </>
  );
}
