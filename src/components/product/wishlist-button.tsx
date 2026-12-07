"use client";

import { Heart } from "lucide-react";
import { motion, useAnimationControls } from "motion/react";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/format";
import type { Product } from "@/lib/products";

export function WishlistButton({ product, className, withLabel = false }: { product: Product; className?: string; withLabel?: boolean }) {
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.ids.includes(product.id)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);
  const showToast = useUI((s) => s.showToast);
  const controls = useAnimationControls();

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggle(product.id);
        controls.start({ scale: [1, 1.28, 1], transition: { duration: 0.45 } });
        showToast({
          title: added ? "Guardado en favoritos" : "Quitado de favoritos",
          description: product.name,
          image: product.images[0].src,
          action: added ? "wishlist" : undefined,
        });
      }}
      className={cn("inline-flex items-center justify-center gap-2", className)}
    >
      <motion.span animate={controls} className="inline-flex">
        <Heart size={withLabel ? 17 : 16} strokeWidth={1.4} className={cn("transition-colors duration-300", saved ? "fill-espresso text-espresso" : "fill-transparent")} />
      </motion.span>
      {withLabel && <span className="label">{saved ? "Guardado" : "Favoritos"}</span>}
    </button>
  );
}
