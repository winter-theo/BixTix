"use client";

import { useTransition } from "react";
import { clearCart } from "@/app/actions/cart";

export function ClearCartButton() {
  const [isPending, startTransition] = useTransition();

  function handleClear() {
    if (!confirm("Vider tout le panier ?")) return;

    startTransition(async () => {
      await clearCart();
    });
  }

  return (
    <button
      type="button"
      onClick={handleClear}
      disabled={isPending}
      className="text-action text-muted hover:text-danger"
    >
      {isPending ? "Vidage…" : "Vider le panier"}
    </button>
  );
}
