import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Paiement réussi" };

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-md py-20 text-center sm:py-28">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-success/10">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="var(--color-success)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1 className="mt-6 text-[1.75rem] leading-tight font-semibold tracking-tight">
        Paiement réussi
      </h1>
      <p className="mt-3 leading-relaxed text-muted">
        Merci pour votre commande. Vos clés de licence seront générées dès que
        Stripe aura confirmé le paiement.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Continuer mes achats
      </Link>
    </div>
  );
}
