import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SubgenreCard } from "@/components/SubgenreCard";
import { subgenres } from "@/data/subgenres";

export const metadata: Metadata = {
  title: "Subgéneros",
  description: "Todos los subgéneros de la guía, con su origen y cómo suenan.",
};

export default function SubgenresPage() {
  return (
    <>
      <PageHeader title="Subgéneros">
        El metal es una familia de estilos. Elige uno para ver cómo suena, de dónde viene y qué
        álbumes escuchar primero.
      </PageHeader>

      <div className="section">
        <ul className="subgenre-grid">
          {subgenres.map((subgenre) => (
            <li key={subgenre.slug}>
              <SubgenreCard subgenre={subgenre} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
