"use client";

import Link from "next/link";

export default function Error({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div className="max-w-md py-20 sm:py-28">
      <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
        L&apos;action n&apos;a pas pu être terminée
      </h1>
      <p className="mt-3 leading-relaxed text-muted">
        Une erreur est survenue sur le serveur. Réessayez ; si le problème
        persiste, revenez à l&apos;accueil et recommencez.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={() => unstable_retry()}
          className="btn btn-primary"
        >
          Réessayer
        </button>
        <Link href="/" className="btn btn-secondary">
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
