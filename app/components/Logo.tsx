import Image from "next/image";

/**
 * Logo animada da GatoFlix TV (`/logogatoflixtvGIf.gif`).
 * Usa `unoptimized` para preservar os frames da animação GIF e `mix-blend-screen`
 * para integrar o fundo escuro do arquivo sobre o header translúcido.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`group relative flex h-10 w-28 items-center overflow-hidden rounded-lg transition-transform duration-300 hover:scale-105 sm:h-11 sm:w-32 ${className}`}
    >
      <Image
        src="/logogatoflixtvGIf.gif"
        alt="GatoFlix TV"
        width={128}
        height={72}
        unoptimized
        priority
        className="h-full w-full object-contain mix-blend-screen drop-shadow-[0_0_12px_rgba(255,77,46,0.45)]"
      />
    </div>
  );
}
