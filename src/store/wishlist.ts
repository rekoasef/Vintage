"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type WishlistState = {
  ids: string[];
  toggle: (id: string) => boolean;
  has: (id: string) => boolean;
};

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const present = get().ids.includes(id);
        set({ ids: present ? get().ids.filter((x) => x !== id) : [...get().ids, id] });
        return !present;
      },
      has: (id) => get().ids.includes(id),
    }),
    { name: "vintage-love-wishlist", storage: createJSONStorage(() => localStorage) },
  ),
);
