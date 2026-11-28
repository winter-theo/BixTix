"use client";

import { useActionState, useTransition } from "react";
import { updateCartItem, removeCartItem } from "@/app/actions/cart";
import { initialActionState } from "@/lib/types";
import { formatPrice } from "@/lib/format";

type Props = {
  itemId: string;
  productName: string;
  price: number;
  quantity: number;
};

export function CartItemRow({ itemId, productName, price, quantity }: Props) {
  const [, updateAction, isUpdating] = useActionState(
    updateCartItem,
    initialActionState
  );
  const [isPending, startTransition] = useTransition();

  function handleRemove() {
    if (!confirm(`Retirer «\u00a0${productName}\u00a0» du panier ?`)) return;

    const formData = new FormData();
    formData.append("itemId", itemId);

    startTransition(async () => {
      await removeCartItem(initialActionState, formData);
    });
  }

  const quantityId = `quantity-${itemId}`;

  return (
    <li
      className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto_7rem_4.5rem] ${
        isPending ? "opacity-50" : ""
      }`}
    >
      <div className="col-start-1 row-start-1">
        <p className="font-medium">{productName}</p>
        <p className="mt-0.5 text-sm text-muted tabular-nums">
          {formatPrice(price)} par licence
        </p>
      </div>

      <form
        action={updateAction}
        className="col-start-1 row-start-2 flex items-center gap-2 sm:col-start-2 sm:row-start-1"
      >
        <input type="hidden" name="itemId" value={itemId} />
        <label htmlFor={quantityId} className="sr-only">
          Quantité pour {productName}
        </label>
        <input
          id={quantityId}
          type="number"
          name="quantity"
          defaultValue={quantity}
          min="1"
          max="99"
          className="field h-8 w-16 px-2 text-center text-sm"
        />
        <button
          type="submit"
          disabled={isUpdating}
          className="btn btn-secondary btn-sm"
        >
          {isUpdating ? "Mise à jour…" : "Mettre à jour"}
        </button>
      </form>

      <p className="col-start-2 row-start-2 text-right font-medium tabular-nums sm:col-start-3 sm:row-start-1">
        {formatPrice(price * quantity)}
      </p>

      <div className="col-start-2 row-start-1 text-right sm:col-start-4">
        <button
          type="button"
          onClick={handleRemove}
          disabled={isPending}
          className="text-action text-muted hover:text-danger"
        >
          {isPending ? "Retrait…" : "Retirer"}
        </button>
      </div>
    </li>
  );
}
