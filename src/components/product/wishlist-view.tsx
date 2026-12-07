"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/lib/use-hydrated";
import { getProducts } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";

export function WishlistView() {
  const hydrated = useHydrated();
  const ids = useWishlist((s) => s.ids);
  const saved = hydrated ? getProducts().filter((p) => ids.includes(p.id)) : [];

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-10 pb-24 sm:px-8 lg:px-12 lg:pt-14">
      <header className="border-b border-line pb-8">
        <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-none font-medium">Favoritos</h1>
        <p className="mt-2 text-sm text-muted">{hydrated ? `${saved.length} ${saved.length === 1 ? "prenda guardada" : "prendas guardadas"} en este dispositivo.` : " "}</p>
      </header>
      {hydrated && saved.length === 0 ? (
        <div className="flex min-h-[45vh] flex-col items-center justify-center text-center">
          <Heart size={32} strokeWidth={1} className="text-taupe" aria-hidden />
          <p className="mt-5 font-serif text-2xl">Todavía no guardaste nada</p>
          <p className="mt-2 max-w-xs text-sm text-muted">Tocá el corazón de cualquier prenda para guardarla acá.</p>
          <ButtonLink href="/shop" className="mt-7">
            Descubrir la colección
          </ButtonLink>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {saved.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
