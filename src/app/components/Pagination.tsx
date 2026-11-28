import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
  baseUrl: string; // ex: "/produits"
};

const stepClass = "btn btn-secondary btn-sm";
const stepDisabledClass =
  "btn btn-sm border-line text-muted/60 cursor-not-allowed";

export function Pagination({
  currentPage,
  totalPages,
  hasPrevious,
  hasNext,
  baseUrl,
}: Props) {
  if (totalPages <= 1) return null;

  // Genere un tableau [1, 2, 3, ..., totalPages]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="mt-6 flex items-center justify-between gap-4 text-sm"
    >
      {/* Bouton Precedent */}
      {hasPrevious ? (
        <Link href={`${baseUrl}?page=${currentPage - 1}`} className={stepClass}>
          Précédent
        </Link>
      ) : (
        <span aria-disabled="true" className={stepDisabledClass}>
          Précédent
        </span>
      )}

      {/* Numeros de pages */}
      <ol className="flex items-center gap-1">
        {pages.map((page) => (
          <li key={page}>
            <Link
              href={`${baseUrl}?page=${page}`}
              aria-current={page === currentPage ? "page" : undefined}
              aria-label={`Page ${page}`}
              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 tabular-nums ${
                page === currentPage
                  ? "bg-ink font-medium text-white"
                  : "text-muted hover:bg-mist hover:text-ink"
              }`}
            >
              {page}
            </Link>
          </li>
        ))}
      </ol>

      {/* Bouton Suivant */}
      {hasNext ? (
        <Link href={`${baseUrl}?page=${currentPage + 1}`} className={stepClass}>
          Suivant
        </Link>
      ) : (
        <span aria-disabled="true" className={stepDisabledClass}>
          Suivant
        </span>
      )}
    </nav>
  );
}
