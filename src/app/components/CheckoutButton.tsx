"use client";

import { useFormStatus } from "react-dom";
import { createCheckoutSession } from "@/app/actions/checkout";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-primary h-11 w-full text-[0.9375rem]"
    >
      {pending ? "Redirection vers Stripe…" : "Passer au paiement"}
    </button>
  );
}

export function CheckoutButton() {
  return (
    <form action={createCheckoutSession}>
      <SubmitButton />
    </form>
  );
}
