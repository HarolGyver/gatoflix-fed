/**
 * Mapeia classificações indicativas (padrão americano e brasileiro) para cores Tailwind.
 * Mantém compatibilidade com os testes unitários em `__tests__/components/MovieRating.test.tsx`.
 */
export const textColor = (rating: string) => {
  switch (rating.toLowerCase()) {
    case "pg":
    case "l":
      return "text-green-500";
    case "pg-13":
    case "12":
    case "14":
    case "a14":
      return "text-yellow-500";
    case "a16":
    case "16":
      return "text-amber-400";
    case "r":
      return "text-red-500";
    case "nc-17":
    case "18":
      return "text-red-700";
    default:
      return "text-white";
  }
};

export function MovieRating({ rating }: { rating: string }) {
  const normalized = rating.toLowerCase();
  const isBrazilianAge = ["a16", "a14", "16", "14", "12", "18", "l"].includes(
    normalized
  );

  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-bold tracking-wider uppercase ${
        isBrazilianAge
          ? "border-amber-500/50 bg-amber-500/15"
          : "border-gray-700 bg-black/40"
      } ${textColor(rating)}`}
    >
      {rating}
    </span>
  );
}
