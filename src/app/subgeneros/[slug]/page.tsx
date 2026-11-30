import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AlbumGridSkeleton } from "@/components/AlbumGridSkeleton";
import { SubgenreAlbums } from "@/components/SubgenreAlbums";
import { getSubgenre, type Subgenre } from "@/data/subgenres";

// Las portadas se piden a la API al visitar la página (con caché).
export const dynamic = "force-dynamic";

type PageProps = {
  // En Next.js 16, params es una promesa: hay que esperarla con await.
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const subgenre = getSubgenre(slug);

  if (!subgenre) return { title: "Subgénero no encontrado" };

  return { title: subgenre.name, description: subgenre.tagline };
}

export default async function SubgenrePage({ params }: PageProps) {
  const { slug } = await params;
  const subgenre = getSubgenre(slug);

  if (!subgenre) notFound();

  const related = subgenre.related
    .map((relatedSlug) => getSubgenre(relatedSlug))
    .filter((item): item is Subgenre => item !== undefined);

  return (
    <article style={{ "--accent": subgenre.accent } as CSSProperties}>
      <p className="back-link">
        <Link href="/subgeneros">Volver a subgéneros</Link>
      </p>

      <header className="detail-header">
        <h1>{subgenre.name}</h1>
        <p className="lead">{subgenre.tagline}</p>
      </header>

      <div className="detail-grid">
        <p>{subgenre.description}</p>
        <dl className="facts">
          <div>
            <dt>Cómo suena</dt>
            <dd>{subgenre.sound}</dd>
          </div>
          <div>
            <dt>Origen</dt>
            <dd>{subgenre.origin}</dd>
          </div>
        </dl>
      </div>

      <section className="section" aria-labelledby="albums-title">
        <h2 id="albums-title">Álbumes para empezar</h2>
        <Suspense fallback={<AlbumGridSkeleton count={3} />}>
          <SubgenreAlbums slug={subgenre.slug} />
        </Suspense>
      </section>

      {related.length > 0 ? (
        <section className="section" aria-labelledby="related-title">
          <h2 id="related-title">Subgéneros relacionados</h2>
          <ul className="chip-list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/subgeneros/${item.slug}`}
                  className="chip chip-link"
                  style={{ "--accent": item.accent } as CSSProperties}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
