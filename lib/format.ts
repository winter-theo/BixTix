// Helpers d'affichage

/**
 * Formate un prix a la facon canadienne-francaise : 1 499,99 $
 * Ecrit a la main plutot qu'avec Intl pour que le serveur et le navigateur
 * produisent exactement la meme chaine (evite les erreurs d'hydratation).
 */
export function formatPrice(value: number | string | { toString(): string }) {
  const amount = Number(value.toString());
  const [integer, decimals] = amount.toFixed(2).split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped},${decimals} $`;
}

/** Accorde un nom selon la quantite (regle francaise : 0 et 1 au singulier). */
export function plural(count: number, singular: string, pluralForm?: string) {
  return count > 1 ? (pluralForm ?? `${singular}s`) : singular;
}
