import Link from "next/link";
import type { Metadata } from "next";
import { ProductForm } from "@/app/components/ProductForm";
import { createProduct } from "@/app/actions/products";

export const metadata: Metadata = { title: "Nouveau produit" };

export default function NouveauProduitPage() {
  return (
    <div className="max-w-xl py-12">
      <Link href="/produits" className="text-sm text-muted hover:text-ink">
        Retour aux produits
      </Link>
      <h1 className="mt-3 text-[1.75rem] leading-tight font-semibold tracking-tight">
        Nouveau produit
      </h1>
      <p className="mt-1 text-sm text-muted">
        Une fois en vente, le produit apparaît dans les tarifs.
      </p>
      <div className="mt-8">
        <ProductForm action={createProduct} />
      </div>
    </div>
  );
}
