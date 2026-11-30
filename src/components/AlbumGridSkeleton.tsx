// Estado de carga: tarjetas "fantasma" mientras llegan los datos.
export function AlbumGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div role="status" aria-live="polite">
      <span className="visually-hidden">Cargando álbumes…</span>
      <ul className="album-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="skeleton-card">
            <div className="skeleton skeleton-cover" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line-short" />
          </li>
        ))}
      </ul>
    </div>
  );
}
