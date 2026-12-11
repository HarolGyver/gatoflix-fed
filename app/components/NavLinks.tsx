"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Drama", href: "/search?genre=Drama" },
  { label: "Ação", href: "/search?genre=Action" },
  { label: "Comédia", href: "/search?genre=Comedy" },
  { label: "Animação", href: "/search?genre=Animation" },
  { label: "Ficção Científica", href: "/search?genre=Sci-Fi" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegação principal">
      <ul className="hidden items-center gap-1 lg:flex">
        {NAV_ITEMS.map((item) => {
          const isHome = item.href === "/" && pathname === "/";
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isHome
                    ? "bg-white/12 text-white shadow-sm ring-1 ring-white/15"
                    : "text-zinc-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
