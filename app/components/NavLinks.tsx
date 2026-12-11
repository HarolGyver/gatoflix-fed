"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Séries", href: "/search?genre=Drama" },
  { label: "Filmes", href: "/search" },
  { label: "Jogos", href: "/search?genre=Action" },
  { label: "Bombando", href: "/#em-alta" },
  { label: "Minha Gatoflix", href: "/search" },
  { label: "Navegar por idiomas", href: "/search" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegação principal">
      <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
        {NAV_ITEMS.map((item) => {
          const isHome = item.href === "/" && pathname === "/";
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`rounded-full px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition-all duration-200 xl:px-3.5 ${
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
