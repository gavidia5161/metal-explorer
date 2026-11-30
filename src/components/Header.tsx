import Link from "next/link";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          Metal Explorer
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
