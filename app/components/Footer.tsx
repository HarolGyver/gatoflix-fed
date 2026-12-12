import Link from "next/link";
import { Logo } from "./Logo";

const FOOTER_LINKS = [
  { label: "Início", href: "/" },
  { label: "Drama", href: "/search?genre=Drama" },
  { label: "Ação", href: "/search?genre=Action" },
  { label: "Comédia", href: "/search?genre=Comedy" },
  { label: "Animação", href: "/search?genre=Animation" },
  { label: "Entrar", href: "/auth/login" },
];

/** Rodapé institucional da GatoFlix TV com atalhos de navegação por gênero e login. */
export function Footer() {
  return (
    <footer className="relative z-10 mt-12 border-t border-white/10 bg-[#070709]/90 px-4 py-10 backdrop-blur-md sm:px-8 lg:px-14">
      <div className="mx-auto flex max-w-[1480px] flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-2">
          <Link href="/" aria-label="GatoFlix TV">
            <Logo />
          </Link>
          <p className="max-w-sm text-xs text-zinc-400">
            Streaming cinematográfico com curadoria moderna, construído em
            Next.js 16, React 19 e Tailwind CSS v4.
          </p>
        </div>

        <nav aria-label="Links do rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-zinc-400 sm:text-sm">
            {FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1480px] flex-col justify-between gap-2 border-t border-white/5 pt-6 text-xs text-zinc-500 sm:flex-row">
        <span>© 2026 GatoFlix TV. Todos os direitos reservados.</span>
        <span>Interface modernizada · The Chosen 6ª Temporada em destaque</span>
      </div>
    </footer>
  );
}
