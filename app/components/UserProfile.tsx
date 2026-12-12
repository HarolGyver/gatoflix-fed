import Image from "next/image";
import Link from "next/link";

/** Atalhos de perfil no canto direito do `Header` (modo Infantil e acesso ao login). */
export function UserProfile() {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <Link
        href="/search?genre=Animation"
        className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white md:inline-flex"
      >
        Infantil
      </Link>
      <Link
        href="/auth/login"
        aria-label="Entrar na conta GatoFlix"
        className="group flex items-center gap-2 rounded-full p-0.5 ring-1 ring-white/15 transition hover:ring-red-500/70"
      >
        <Image
          width={34}
          height={34}
          src="/profile-avatar.svg"
          alt="Perfil GatoFlix"
          className="h-8 w-8 rounded-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </Link>
    </div>
  );
}
