"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product, ProductColor } from "@/lib/products";

export const MAX_QTY = 10;

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: ProductColor;
  quantity: number;
};

type AddInput = { product: Product; size: string; color: ProductColor; quantity?: number };

type CartState = {
  items: CartItem[];
  add: (input: AddInput) => CartItem;
  setQuantity: (key: string, quantity: number) => void;
  updateVariant: (key: string, variant: { size?: string; color?: ProductColor }) => void;
  remove: (key: string) => void;
  clear: () => void;
};

export const lineKey = (productId: string, size: string, colorName: string) => `${productId}__${size}__${colorName}`;

const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.floor(n)));

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: ({ product, size, color, quantity = 1 }) => {
        const key = lineKey(product.id, size, color.name);
        const existing = get().items.find((i) => i.key === key);
        let line: CartItem;
        if (existing) {
          line = { ...existing, quantity: clamp(existing.quantity + quantity) };
          set({ items: get().items.map((i) => (i.key === key ? line : i)) });
        } else {
          line = {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0].src,
            price: product.price,
            size,
            color,
            quantity: clamp(quantity),
          };
          set({ items: [...get().items, line] });
        }
        return line;
      },
      setQuantity: (key, quantity) =>
        set({ items: get().items.map((i) => (i.key === key ? { ...i, quantity: clamp(quantity) } : i)) }),
      updateVariant: (key, variant) => {
        const items = get().items;
        const current = items.find((i) => i.key === key);
        if (!current) return;
        const size = variant.size ?? current.size;
        const color = variant.color ?? current.color;
        const nextKey = lineKey(current.productId, size, color.name);
        if (nextKey === key) return;
        const twin = items.find((i) => i.key === nextKey);
        if (twin) {
          // Merge into the line that already has this variant.
          set({
            items: items
              .filter((i) => i.key !== key)
              .map((i) => (i.key === nextKey ? { ...i, quantity: clamp(i.quantity + current.quantity) } : i)),
          });
        } else {
          set({ items: items.map((i) => (i.key === key ? { ...i, key: nextKey, size, color } : i)) });
        }
      },
      remove: (key) => set({ items: get().items.filter((i) => i.key !== key) }),
      clear: () => set({ items: [] }),
    }),
    { name: "vintage-love-cart", storage: createJSONStorage(() => localStorage), version: 1 },
  ),
);

export const cartCount = (items: CartItem[]) => items.reduce((n, i) => n + i.quantity, 0);
export const cartSubtotal = (items: CartItem[]) => items.reduce((n, i) => n + i.price * i.quantity, 0);
