import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-md py-20 sm:py-28">
      <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
        Page introuvable
      </h1>
      <p className="mt-3 leading-relaxed text-muted">
        Cette adresse ne correspond à aucune page. Si vous suiviez un lien vers
        un produit, il a peut-être été supprimé.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn btn-primary">
          Voir les tarifs
        </Link>
        <Link href="/produits" className="btn btn-secondary">
          Produits
        </Link>
      </div>
    </div>
  );
}
