// src/app/page.tsx
import { SignUpButton } from "@clerk/nextjs";
import { getCurrentUser } from "@/lib/auth";
import { searchProducts } from "@/lib/queries/products";
import { formatPrice } from "@/lib/format";
import { AddToCartButton } from "@/app/components/AddToCartButton";

const roleLabels: Record<string, string> = {
  CLIENT: "Client",
  AGENT: "Agent",
  ADMIN: "Administrateur",
};

export default async function Home() {
  const [user, products] = await Promise.all([
    getCurrentUser(),
    searchProducts({ isActive: true, sortBy: "price", sortOrder: "asc" }),
  ]);

  return (
    <>
      <section className="grid gap-10 pt-14 pb-14 sm:pt-20 md:grid-cols-[minmax(0,1fr)_16rem] md:items-end md:gap-16">
        <div>
          <h1 className="max-w-[20ch] text-[2.125rem] leading-[1.08] font-semibold tracking-[-0.025em] sm:text-[2.875rem]">
            Les demandes de support de votre équipe TI, au même endroit.
          </h1>
          <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed text-muted">
            BixTix reçoit les demandes, les répartit entre vos agents et garde
            l&apos;historique de chaque intervention jusqu&apos;à sa résolution.
            Commencez par une édition, puis ajoutez les modules dont vous avez
            besoin.
          </p>
          {!user && (
            <p className="mt-6 text-sm text-muted">
              <SignUpButton>
                <button type="button" className="text-action">
                  Créez un compte
                </button>
              </SignUpButton>{" "}
              pour ajouter des licences à votre panier.
            </p>
          )}
        </div>

        {user && (
          <aside className="rounded-lg border border-line p-5 text-sm">
            <h2 className="font-medium">Votre compte</h2>
            <dl className="mt-3 space-y-2">
              <div>
                <dt className="text-muted">Nom</dt>
                <dd>{user.name ?? "Non renseigné"}</dd>
              </div>
              <div>
                <dt className="text-muted">Courriel</dt>
                <dd className="break-all">{user.email}</dd>
              </div>
              <div>
                <dt className="text-muted">Rôle</dt>
                <dd>{roleLabels[user.role] ?? user.role}</dd>
              </div>
            </dl>
            <details className="mt-4 border-t border-line pt-3">
              <summary className="cursor-pointer text-muted hover:text-ink">
                Identifiants techniques
              </summary>
              <dl className="mt-2 space-y-2 font-mono text-xs break-all">
                <div>
                  <dt className="font-sans text-muted">Prisma</dt>
                  <dd>{user.id}</dd>
                </div>
                <div>
                  <dt className="font-sans text-muted">Clerk</dt>
                  <dd>{user.clerkId}</dd>
                </div>
              </dl>
            </details>
          </aside>
        )}
      </section>

      <section aria-labelledby="tarifs" className="pb-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-ink pb-3">
          <h2 id="tarifs" className="text-xl font-semibold tracking-tight">
            Tarifs
          </h2>
          <p className="text-sm text-muted">
            Prix par licence, en dollars canadiens
          </p>
        </div>

        {products.length === 0 ? (
          <p className="py-10 text-muted">
            Aucun produit n&apos;est en vente pour le moment.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {products.map((p) => (
              <li
                key={p.id}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-10"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium">{p.name}</h3>
                  <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted">
                    {p.description}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-6 sm:justify-end">
                  <p className="font-medium tabular-nums sm:w-24 sm:text-right">
                    {formatPrice(p.price)}
                  </p>
                  {user && <AddToCartButton productId={p.id} />}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
