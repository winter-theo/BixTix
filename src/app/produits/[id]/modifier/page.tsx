import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/app/components/ProductForm";
import { updateProduct } from "@/app/actions/products";

export const metadata: Metadata = { title: "Modifier un produit" };

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ModifierProduitPage({ params }: Props) {
  const { id } = await params;

  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  // Convertir Decimal en number pour le passer au composant client
  const productForForm = {
    ...product,
    price: Number(product.price),
  };

  return (
    <div className="max-w-xl py-12">
      <Link href="/produits" className="text-sm text-muted hover:text-ink">
        Retour aux produits
      </Link>
      <h1 className="mt-3 text-[1.75rem] leading-tight font-semibold tracking-tight">
        Modifier «&nbsp;{product.name}&nbsp;»
      </h1>
      <div className="mt-8">
        <ProductForm action={updateProduct} product={productForForm} />
      </div>
    </div>
  );
}
