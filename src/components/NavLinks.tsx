"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "./FavoritesProvider";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/subgeneros", label: "Subgéneros" },
  { href: "/explorar", label: "Explorar" },
  { href: "/favoritos", label: "Favoritos" },
];

export function NavLinks() {
  const pathname = usePathname();
  const { favorites, ready } = useFavorites();

  return (
    <nav aria-label="Principal">
      <ul className="nav-list">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          const showCount = link.href === "/favoritos" && ready && favorites.length > 0;

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className="nav-link"
                aria-current={active ? "page" : undefined}
              >
                {link.label}
                {showCount ? <span className="badge">{favorites.length}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
