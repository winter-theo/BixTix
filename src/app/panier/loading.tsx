// Squelette affiche pendant le chargement du panier
function Bar({ className }: { className: string }) {
  return <div className={`rounded bg-mist motion-safe:animate-pulse ${className}`} />;
}

export default function Loading() {
  return (
    <div className="py-12" aria-busy="true">
      <span className="sr-only">Chargement du panier…</span>
      <Bar className="h-8 w-28" />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <ul className="divide-y divide-line border-y border-line">
          {[1, 2, 3].map((i) => (
            <li key={i} className="flex items-center gap-6 py-5">
              <div className="flex-1 space-y-2">
                <Bar className="h-4 w-40" />
                <Bar className="h-3 w-28" />
              </div>
              <Bar className="hidden h-8 w-40 sm:block" />
              <Bar className="h-4 w-20" />
            </li>
          ))}
        </ul>
        <div className="h-56 rounded-lg bg-ticket-pale motion-safe:animate-pulse" />
      </div>
    </div>
  );
}
