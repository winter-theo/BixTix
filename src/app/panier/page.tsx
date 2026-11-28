import Link from "next/link";
import type { Metadata } from "next";
import { SignInButton } from "@clerk/nextjs";
import { getCurrentUser } from "@/lib/auth";
import { getCartByUserId, getCartTotal } from "@/lib/queries/cart";
import { formatPrice, plural } from "@/lib/format";
import { CartItemRow } from "@/app/components/CartItemRow";
import { ClearCartButton } from "@/app/components/ClearCartButton";
import { CheckoutButton } from "@/app/components/CheckoutButton";

export const metadata: Metadata = { title: "Panier" };

function PageTitle() {
  return (
    <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
      Panier
    </h1>
  );
}

export default async function PanierPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="py-12">
        <PageTitle />
        <div className="mt-8 max-w-md">
          <p className="text-muted">
            Connectez-vous pour voir votre panier et passer une commande.
          </p>
          <SignInButton>
            <button type="button" className="btn btn-primary mt-5">
              Se connecter
            </button>
          </SignInButton>
        </div>
      </div>
    );
  }

  const cart = await getCartByUserId(user.id);
  const total = await getCartTotal(user.id);

  if (!cart || cart.items.length === 0) {
    return (
      <div className="py-12">
        <PageTitle />
        <div className="mt-8 rounded-lg border border-dashed border-line-strong px-6 py-12 text-center">
          <p className="font-medium">Votre panier est vide</p>
          <p className="mt-1 text-sm text-muted">
            Ajoutez une édition ou un module à partir des tarifs.
          </p>
          <Link href="/" className="btn btn-primary mt-5">
            Voir les tarifs
          </Link>
        </div>
      </div>
    );
  }

  const licenseCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="py-12">
      <PageTitle />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <section aria-label="Articles du panier">
          <ul className="divide-y divide-line border-y border-line">
            {cart.items.map((item) => (
              <CartItemRow
                key={item.id}
                itemId={item.id}
                productName={item.product.name}
                price={Number(item.product.price)}
                quantity={item.quantity}
              />
            ))}
          </ul>
          <div className="mt-4">
            <ClearCartButton />
          </div>
        </section>

        <aside aria-label="Récapitulatif" className="stub">
          <div className="px-6 pt-6 pb-5">
            <h2 className="font-semibold">Récapitulatif</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink/70">
                  {plural(licenseCount, "Licence")}
                </dt>
                <dd className="tabular-nums">{licenseCount}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-base font-semibold">
                <dt>Total</dt>
                <dd className="text-lg tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>
          </div>
          <div className="stub-tear px-6 pt-5 pb-6">
            <CheckoutButton />
            <p className="mt-3 text-center text-xs text-balance text-ink/70">
              Vous serez redirigé vers Stripe pour payer.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
