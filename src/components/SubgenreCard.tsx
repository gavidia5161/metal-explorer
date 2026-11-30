import type { CSSProperties } from "react";
import Link from "next/link";
import type { Subgenre } from "@/data/subgenres";

export function SubgenreCard({ subgenre }: { subgenre: Subgenre }) {
  return (
    <Link
      href={`/subgeneros/${subgenre.slug}`}
      className="subgenre-card"
      style={{ "--accent": subgenre.accent } as CSSProperties}
    >
      <h3>{subgenre.name}</h3>
      <p>{subgenre.tagline}</p>
      <p className="subgenre-origin">{subgenre.origin}</p>
    </Link>
  );
}
