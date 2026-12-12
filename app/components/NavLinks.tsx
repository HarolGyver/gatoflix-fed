"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Itens principais da barra superior seguindo o formato de pills (`rounded-[24px]`)
 * coletado da Netflix desktop. Para adicionar novas rotas, inclua em `NAV_ITEMS`.
 */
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
      <ul className="hidden items-center gap-1.5 lg:flex">
        {NAV_ITEMS.map((item) => {
          const isHome = item.href === "/" && pathname === "/";
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`rounded-[24px] px-4 py-2.5 text-sm font-normal whitespace-nowrap transition-all duration-200 xl:text-base ${
                  isHome
                    ? "bg-white/20 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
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
