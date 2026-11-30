import Link from "next/link";

export default function NotFound() {
  return (
    <section className="state-panel">
      <h1>Esta página no existe</h1>
      <p>Puede que el enlace esté mal escrito o que el subgénero ya no esté en la guía.</p>
      <Link href="/subgeneros" className="button button-primary">
        Ver todos los subgéneros
      </Link>
    </section>
  );
}
