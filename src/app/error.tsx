"use client";

import { useEffect } from "react";

// Se muestra si algo falla inesperadamente al cargar una página.
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="state-panel" role="alert">
      <h1>No pudimos cargar esta página</h1>
      <p>Ocurrió un error inesperado. Revisa tu conexión e inténtalo de nuevo.</p>
      <button type="button" className="button button-primary" onClick={reset}>
        Intentar de nuevo
      </button>
    </section>
  );
}
