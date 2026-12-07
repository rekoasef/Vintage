"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, X } from "lucide-react";
import type { Product, ProductColor } from "@/lib/products";
import { formatPrice, cn } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { WishlistButton } from "@/components/product/wishlist-button";

export function ProductCard({ product, priority = false, sizes = "(min-width:1280px) 22vw, (min-width:768px) 30vw, 46vw" }: { product: Product; priority?: boolean; sizes?: string }) {
  const [quickOpen, setQuickOpen] = useState(false);
  const [first, second] = product.images;

  return (
    <article className="group relative" onPointerLeave={(e) => e.pointerType === "mouse" && setQuickOpen(false)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0 block">
          <Image
            src={first.src}
            alt={first.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn(
              "object-cover transition-[transform,opacity] duration-[900ms] ease-out-expo group-hover:scale-[1.035]",
              second && "lg:group-hover:opacity-0",
            )}
            style={{ objectPosition: first.position }}
          />
          {second && (
            <Image
              src={second.src}
              alt=""
              fill
              sizes={sizes}
              className="hidden object-cover opacity-0 transition-[transform,opacity] duration-[900ms] ease-out-expo group-hover:scale-[1.035] group-hover:opacity-100 lg:block"
              style={{ objectPosition: second.position }}
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex gap-1.5">
          {product.onSale && <span className="label bg-warm-white/90 px-2 py-1 text-[10px]">Sale</span>}
        </div>

        <WishlistButton product={product} className="absolute top-2 right-2 size-9 rounded-full text-charcoal transition-colors hover:bg-warm-white/80" />

        <QuickAdd product={product} open={quickOpen} setOpen={setQuickOpen} />
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="text-[13px] leading-snug">
          <Link href={`/product/${product.slug}`} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
      </div>
      <p className="tabular mt-1 flex gap-2 text-[13px]">
        <span className={product.onSale ? "text-[#7a3e2a]" : undefined}>{formatPrice(product.price)}</span>
        {product.onSale && <s className="text-muted">{formatPrice(product.compareAtPrice!)}</s>}
        <span className="sr-only">{product.onSale ? "Precio con descuento" : ""}</span>
      </p>
    </article>
  );
}

function QuickAdd({ product, open, setOpen }: { product: Product; open: boolean; setOpen: (o: boolean) => void }) {
  const add = useCart((s) => s.add);
  const showToast = useUI((s) => s.showToast);
  const singleColor = product.colors.length === 1;
  const [color, setColor] = useState<ProductColor | null>(singleColor ? product.colors[0] : null);
  const [hint, setHint] = useState(false);

  const addSize = (size: string) => {
    if (!color) {
      setHint(true);
      return;
    }
    add({ product, size, color });
    setOpen(false);
    setHint(false);
    showToast({ title: "Agregado a tu bolsa", description: `${product.name} · ${size} · ${color.name}`, image: product.images[0].src, action: "cart" });
  };

  return (
    <>
      {/* Touch / small screens: explicit toggle */}
      <button
        type="button"
        aria-label={open ? "Cerrar compra rápida" : `Compra rápida: ${product.name}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="absolute right-2 bottom-2 z-[2] grid size-9 place-items-center rounded-full bg-warm-white/90 text-charcoal transition-colors hover:bg-warm-white lg:hidden"
      >
        {open ? <X size={15} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
      </button>

      {/* Desktop hover hint */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        tabIndex={open ? -1 : 0}
        className={cn(
          "label absolute inset-x-3 bottom-3 hidden h-10 items-center justify-center bg-warm-white/92 text-[10.5px] opacity-0 transition-[opacity,transform] duration-500 ease-out-expo focus-visible:opacity-100 lg:flex",
          !open && "translate-y-2 group-hover:translate-y-0 group-hover:opacity-100",
          open && "pointer-events-none",
        )}
      >
        Compra rápida
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.18 } }}
            transition={{ duration: 0.4 }}
            className="absolute inset-x-2 bottom-2 z-[1] bg-warm-white/96 p-3 pr-12 lg:inset-x-3 lg:bottom-3 lg:pr-3"
          >
            {!singleColor && (
              <div className="mb-2.5">
                <p className={cn("text-[11px]", hint ? "text-[#8a3b22]" : "text-muted")}>{hint ? "Elegí un color primero" : color ? color.name : "Color"}</p>
                <div className="mt-1.5 flex gap-1.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      aria-label={c.name}
                      aria-pressed={color?.name === c.name}
                      onClick={() => {
                        setColor(c);
                        setHint(false);
                      }}
                      className={cn("size-6 rounded-full border p-0.5 transition-colors", color?.name === c.name ? "border-charcoal" : "border-transparent")}
                    >
                      <span className="block size-full rounded-full border border-black/10" style={{ background: c.hex }} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <p className="text-[11px] text-muted">Elegí tu talle para agregar</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => addSize(s)}
                  className="tabular h-8 min-w-8 border border-line px-2 text-[11.5px] transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                  aria-label={`Agregar ${product.name}, talle ${s}, a la bolsa`}
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
