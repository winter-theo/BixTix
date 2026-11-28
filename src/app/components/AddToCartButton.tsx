"use client";

import { useActionState, useEffect, useState } from "react";
import { addToCart } from "@/app/actions/cart";
import { initialActionState } from "@/lib/types";
import type { ActionState } from "@/lib/types";
import { SubmitButton } from "./SubmitButton";

type Props = {
  productId: string;
};

export function AddToCartButton({ productId }: Props) {
  const [state, formAction] = useActionState(addToCart, initialActionState);
  // Dernier resultat dont le message a deja ete masque
  const [dismissed, setDismissed] = useState<ActionState | null>(null);

  // Masquer le message 3 secondes apres une action
  useEffect(() => {
    if (!state.message) return;
    const timer = setTimeout(() => setDismissed(state), 3000);
    return () => clearTimeout(timer);
  }, [state]);

  const showFeedback = state.message !== "" && dismissed !== state;
  const justAdded = showFeedback && state.success;

  return (
    <form action={formAction} className="relative flex flex-col items-end gap-1.5">
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="quantity" value="1" />
      <SubmitButton
        pendingText="Ajout…"
        className="btn btn-secondary btn-sm min-w-[5.5rem]"
      >
        {justAdded ? (
          <>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path
                d="M3 8.5l3 3 7-7"
                fill="none"
                stroke="var(--color-success)"
                strokeWidth="2"
              />
            </svg>
            Ajouté
          </>
        ) : (
          "Ajouter"
        )}
      </SubmitButton>

      <p
        role="status"
        className={
          showFeedback && !state.success
            ? "max-w-[16rem] text-right text-xs text-danger"
            : "sr-only"
        }
      >
        {showFeedback ? state.message : ""}
      </p>
    </form>
  );
}
