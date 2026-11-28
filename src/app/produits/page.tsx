import Link from "next/link";
import type { Metadata } from "next";
import { getProductsPaginated } from "@/lib/queries/products";
import { formatPrice, plural } from "@/lib/format";
import { DeleteProductButton } from "@/app/components/DeleteProductButton";
import { Pagination } from "@/app/components/Pagination";
import { AddToCartButton } from "@/app/components/AddToCartButton";

export const metadata: Metadata = { title: "Produits" };

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function ProduitsPage({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = params.page ? parseInt(params.page, 10) : 1;

  const { products, pagination } = await getProductsPaginated(currentPage);

  return (
    <div className="py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
            Produits
          </h1>
          <p className="mt-1 text-sm text-muted">
            {pagination.totalCount}{" "}
            {plural(pagination.totalCount, "produit")}
            {pagination.totalPages > 1 &&
              `, page ${pagination.currentPage} sur ${pagination.totalPages}`}
          </p>
        </div>
        <Link href="/produits/nouveau" className="btn btn-primary self-start sm:self-auto">
          Nouveau produit
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-line-strong px-6 py-12 text-center">
          <p className="font-medium">Aucun produit pour le moment</p>
          <p className="mt-1 text-sm text-muted">
            Créez une édition ou un module pour qu&apos;il apparaisse dans les
            tarifs.
          </p>
        </div>
      ) : (
        <>
          <div className="relative mt-8 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[46rem] text-sm">
              <thead className="border-b border-line bg-mist text-left text-muted">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-medium">Nom</th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">Prix</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">Statut</th>
                  <th scope="col" className="px-4 py-2.5">
                    <span className="sr-only">Panier</span>
                  </th>
                  <th scope="col" className="px-4 py-2.5">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => (
                  <tr key={p.id} className="align-middle">
                    <td className="px-4 py-3">
                      <div className={`font-medium ${p.isActive ? "" : "text-muted"}`}>
                        {p.name}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-muted">
                        {p.slug}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {formatPrice(p.price)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full ${
                            p.isActive ? "bg-success" : "bg-line-strong"
                          }`}
                        />
                        {p.isActive ? "En vente" : (
                          <span className="text-muted">Retiré</span>
                        )}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {p.isActive && <AddToCartButton productId={p.id} />}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-4 whitespace-nowrap">
                        <Link
                          href={`/produits/${p.id}/modifier`}
                          className="text-action"
                        >
                          Modifier
                        </Link>
                        <DeleteProductButton id={p.id} name={p.name} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            hasPrevious={pagination.hasPrevious}
            hasNext={pagination.hasNext}
            baseUrl="/produits"
          />
        </>
      )}
    </div>
  );
}
