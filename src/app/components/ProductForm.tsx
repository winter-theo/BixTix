"use client";

import Link from "next/link";
import { useActionState } from "react";
import { initialActionState } from "@/lib/types";
import type { ActionState } from "@/lib/types";
import { SubmitButton } from "./SubmitButton";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string | null;
  isActive: boolean;
  version: number;
};

type Props = {
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  product?: Product; // undefined = creation, defini = edition
};

type FieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (describedBy: string | undefined) => React.ReactNode;
};

// Libelle + champ + aide + erreur, toujours dans le meme ordre
function Field({ id, label, hint, error, children }: FieldProps) {
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children(describedBy)}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ProductForm({ action, product }: Props) {
  const [state, formAction] = useActionState(action, initialActionState);
  const isEdit = !!product;
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-6">
      {/* Champs caches pour l'edition (id + version) */}
      {isEdit && (
        <>
          <input type="hidden" name="id" value={product.id} />
          <input type="hidden" name="version" value={product.version} />
        </>
      )}

      {/* Message global */}
      {state.message && (
        <div
          role={state.success ? "status" : "alert"}
          className={`rounded-md border px-4 py-3 text-sm ${
            state.success
              ? "border-success/30 bg-success/5 text-success"
              : "border-danger/30 bg-danger/5 text-danger"
          }`}
        >
          {state.message}
        </div>
      )}

      <Field id="name" label="Nom" error={errors.name?.[0]}>
        {(describedBy) => (
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={product?.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy}
            className="field"
          />
        )}
      </Field>

      <Field
        id="slug"
        label="Slug"
        hint="Utilisé dans l'adresse du produit. Lettres minuscules, chiffres et tirets seulement."
        error={errors.slug?.[0]}
      >
        {(describedBy) => (
          <input
            id="slug"
            name="slug"
            type="text"
            defaultValue={product?.slug}
            placeholder="bixtix-pro"
            spellCheck={false}
            autoCapitalize="none"
            aria-invalid={errors.slug ? true : undefined}
            aria-describedby={describedBy}
            className="field font-mono text-sm"
          />
        )}
      </Field>

      <Field id="description" label="Description" error={errors.description?.[0]}>
        {(describedBy) => (
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={product?.description}
            aria-invalid={errors.description ? true : undefined}
            aria-describedby={describedBy}
            className="field"
          />
        )}
      </Field>

      <div className="grid gap-6 sm:grid-cols-[11rem_minmax(0,1fr)]">
        <Field
          id="price"
          label="Prix par licence"
          error={errors.price?.[0]}
        >
          {(describedBy) => (
            <div className="relative">
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                inputMode="decimal"
                defaultValue={product?.price}
                aria-invalid={errors.price ? true : undefined}
                aria-describedby={describedBy}
                className="field pr-8"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted"
              >
                $
              </span>
            </div>
          )}
        </Field>

        <Field
          id="imageUrl"
          label="Image (facultatif)"
          hint="Adresse complète, commençant par https://"
          error={errors.imageUrl?.[0]}
        >
          {(describedBy) => (
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              defaultValue={product?.imageUrl ?? ""}
              placeholder="https://"
              aria-invalid={errors.imageUrl ? true : undefined}
              aria-describedby={describedBy}
              className="field"
            />
          )}
        </Field>
      </div>

      {/* Actif */}
      <div className="flex gap-3">
        <input
          id="isActive"
          name="isActive"
          type="checkbox"
          defaultChecked={product?.isActive ?? true}
          aria-describedby="isActive-hint"
          className="mt-0.5 size-4 shrink-0 accent-ink"
        />
        <div>
          <label htmlFor="isActive" className="text-sm font-medium">
            En vente
          </label>
          <p id="isActive-hint" className="mt-0.5 text-[0.8125rem] text-muted">
            Décochez pour retirer le produit de la vente sans le supprimer.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-line pt-6">
        <SubmitButton
          pendingText={isEdit ? "Enregistrement…" : "Création…"}
        >
          {isEdit ? "Enregistrer les modifications" : "Créer le produit"}
        </SubmitButton>
        <Link href="/produits" className="btn btn-secondary">
          Annuler
        </Link>
      </div>
    </form>
  );
}
