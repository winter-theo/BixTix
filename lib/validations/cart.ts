import { z } from "zod";

export const addToCartSchema = z.object({
  productId: z.string().min(1, "Produit invalide"),
  quantity: z.coerce
    .number({ message: "La quantité doit être un nombre" })
    .int("La quantité doit être un entier")
    .min(1, "La quantité minimale est 1")
    .max(99, "La quantité maximale est 99")
    .default(1),
});

export const updateCartItemSchema = z.object({
  itemId: z.string().min(1, "Article invalide"),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "La quantité minimale est 1")
    .max(99, "La quantité maximale est 99"),
});

export const removeCartItemSchema = z.object({
  itemId: z.string().min(1, "Article invalide"),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
