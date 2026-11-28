// Squelette affiche pendant le chargement de la liste des produits
function Bar({ className }: { className: string }) {
  return <div className={`rounded bg-mist motion-safe:animate-pulse ${className}`} />;
}

export default function Loading() {
  return (
    <div className="py-12" aria-busy="true">
      <span className="sr-only">Chargement des produits…</span>
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <Bar className="h-8 w-32" />
          <Bar className="h-4 w-44" />
        </div>
        <Bar className="h-10 w-36" />
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-line">
        <div className="h-10 border-b border-line bg-mist" />
        <div className="divide-y divide-line">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-6 px-4 py-4">
              <div className="flex-1 space-y-2">
                <Bar className="h-4 w-40" />
                <Bar className="h-3 w-24" />
              </div>
              <Bar className="h-4 w-16" />
              <Bar className="hidden h-4 w-20 sm:block" />
              <Bar className="h-4 w-28" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
