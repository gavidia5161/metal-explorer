import type { CSSProperties } from "react";
import Link from "next/link";
import { getSubgenre } from "@/data/subgenres";
import type { Album } from "@/lib/types";
import { FavoriteButton } from "./FavoriteButton";

// No usa hooks, así que funciona tanto en componentes de servidor como de cliente.
export function AlbumCard({ album }: { album: Album }) {
  const subgenre = album.subgenre ? getSubgenre(album.subgenre) : undefined;
  const style = subgenre ? ({ "--accent": subgenre.accent } as CSSProperties) : undefined;

  return (
    <article className="album-card" style={style}>
      <div className="album-cover">
        {album.artworkUrl ? (
          // Se usa <img> a propósito: las portadas vienen de un dominio externo de Apple.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={album.artworkUrl}
            alt={`Portada de ${album.title}, de ${album.artist}`}
            width={400}
            height={400}
            loading="lazy"
          />
        ) : (
          <div className="album-cover-empty" role="img" aria-label="Portada no disponible">
            {album.title.charAt(0)}
          </div>
        )}
      </div>

      <div className="album-body">
        <h3 className="album-title">{album.title}</h3>
        <p className="album-artist">{album.artist}</p>
        <p className="album-year">{album.year ?? "Año desconocido"}</p>

        {subgenre ? (
          <p className="album-tags">
            <Link href={`/subgeneros/${subgenre.slug}`} className="chip">
              {subgenre.name}
            </Link>
          </p>
        ) : album.genre ? (
          <p className="album-tags">
            <span className="chip">{album.genre}</span>
          </p>
        ) : null}

        <div className="album-actions">
          {album.link ? (
            <a
              href={album.link}
              className="apple-music-badge-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escuchar ${album.title} de ${album.artist} en Apple Music`}
            >
              {/* Distintivo oficial de Apple Music; enlaza directamente a este álbum. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="apple-music-badge"
                src="https://tools.applemediaservices.com/api/badges/listen-on-apple-music/badge/es-es?size=250x54"
                alt="Escucha en Apple Music"
                width={250}
                height={54}
                loading="lazy"
              />
            </a>
          ) : (
            <span />
          )}
          <FavoriteButton album={album} />
        </div>
      </div>
    </article>
  );
}
