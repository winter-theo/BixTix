import { getCurrentUser } from "@/lib/auth";
import { getCartItemCount } from "@/lib/queries/cart";
import { NavLink } from "./NavLink";

export async function CartBadge() {
  const user = await getCurrentUser();

  // Si pas connecte, on affiche quand meme le lien mais sans compteur
  if (!user) {
    return <NavLink href="/panier">Panier</NavLink>;
  }

  const count = await getCartItemCount(user.id);

  return (
    <NavLink href="/panier">
      Panier
      {count > 0 && (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ticket px-1.5 text-xs font-medium text-ink tabular-nums no-underline">
          {count}
          <span className="sr-only"> {count > 1 ? "articles" : "article"}</span>
        </span>
      )}
    </NavLink>
  );
}
