"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/philosophies", label: "Writing" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="content-frame site-header">
      <nav className="site-nav" aria-label="Main navigation">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="nav-link"
            aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
