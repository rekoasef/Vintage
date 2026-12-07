"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";
import { useUI } from "@/store/ui";
import { useCart, cartCount, cartSubtotal } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import { getProductById } from "@/lib/products";
import { useDialog } from "@/lib/use-dialog";
import { useHydrated } from "@/lib/use-hydrated";
import { Button, ButtonLink } from "@/components/ui/button";
import { Quantity } from "@/components/ui/quantity";
import { WhatsAppIcon } from "@/components/ui/brand-icons";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setOpen = useUI((s) => s.setCartOpen);
  return <AnimatePresence>{open && <Drawer onClose={() => setOpen(false)} />}</AnimatePresence>;
}

function Drawer({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const updateVariant = useCart((s) => s.updateVariant);
  const remove = useCart((s) => s.remove);
  const ref = useDialog<HTMLDivElement>(true, onClose);
  const count = hydrated ? cartCount(items) : 0;
  const subtotal = cartSubtotal(items);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <motion.div className="absolute inset-0 bg-espresso/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%", transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } }}
        transition={{ duration: 0.55 }}
        className="absolute inset-y-0 right-0 flex w-full flex-col bg-warm-white sm:w-[460px]"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-7">
          <h2 id="cart-title" className="font-serif text-[1.75rem] leading-none">
            Tu bolsa <span className="tabular align-middle font-sans text-sm text-muted">({count})</span>
          </h2>
          <button type="button" onClick={onClose} aria-label="Cerrar bolsa" className="-mr-2 grid size-10 place-items-center rounded-full hover:bg-sand">
            <X size={20} strokeWidth={1.4} />
          </button>
        </div>

        {hydrated && items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag size={34} strokeWidth={1} className="text-taupe" aria-hidden />
            <p className="mt-5 font-serif text-2xl">Tu bolsa está vacía</p>
            <p className="mt-2 max-w-[18rem] text-sm text-muted">Descubrí las novedades y los básicos atemporales, y después mandanos tu pedido por WhatsApp.</p>
            <ButtonLink href="/shop?filter=new" onClick={onClose} className="mt-7">
              Ver novedades
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5 sm:px-7">
              {hydrated &&
                items.map((item) => {
                  const product = getProductById(item.productId);
                  return (
                    <motion.li key={item.key} layout="position" className="flex gap-4 py-5">
                      <Link href={`/product/${item.slug}`} onClick={onClose} className="relative h-[132px] w-[100px] shrink-0 overflow-hidden bg-sand">
                        <Image src={item.image} alt={item.name} fill sizes="100px" className="object-cover" style={{ objectPosition: product?.images[0].position }} />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <Link href={`/product/${item.slug}`} onClick={onClose} className="text-[13.5px] leading-snug hover:underline">
                            {item.name}
                          </Link>
                          <p className="tabular text-[13.5px]">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                        <p className="tabular mt-0.5 text-xs text-muted">{formatPrice(item.price)} c/u</p>

                        <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                          {product && product.sizes.length > 1 ? (
                            <VariantSelect
                              label={`Talle de ${item.name}`}
                              prefix="Talle"
                              value={item.size}
                              options={product.sizes.map((s) => ({ value: s, label: s }))}
                              onChange={(size) => updateVariant(item.key, { size })}
                            />
                          ) : (
                            <span className="border border-line px-2 py-1.5 text-muted">Talle: {item.size}</span>
                          )}
                          {product && product.colors.length > 1 ? (
                            <VariantSelect
                              label={`Color de ${item.name}`}
                              prefix="Color"
                              value={item.color.name}
                              options={product.colors.map((c) => ({ value: c.name, label: c.name }))}
                              onChange={(name) => {
                                const color = product.colors.find((c) => c.name === name);
                                if (color) updateVariant(item.key, { color });
                              }}
                            />
                          ) : (
                            <span className="inline-flex items-center gap-1.5 border border-line px-2 py-1.5 text-muted">
                              <span className="size-2.5 rounded-full border border-black/10" style={{ background: item.color.hex }} aria-hidden />
                              {item.color.name}
                            </span>
                          )}
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-3">
                          <Quantity size="sm" value={item.quantity} onChange={(n) => setQuantity(item.key, n)} label={`Cantidad de ${item.name}`} />
                          <button type="button" onClick={() => remove(item.key)} className="text-xs text-muted underline underline-offset-4 hover:text-charcoal">
                            Quitar
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
            </ul>

            <div className="border-t border-line bg-ivory px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">
              <div className="flex items-baseline justify-between">
                <span className="label">Total</span>
                <span className="tabular font-serif text-[1.75rem] leading-none">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1.5 text-xs text-muted">El envío y el pago se coordinan con vos por WhatsApp.</p>
              <Button
                className="mt-4 w-full"
                onClick={() => {
                  onClose();
                  router.push("/checkout");
                }}
              >
                <WhatsAppIcon size={17} />
                Finalizar pedido por WhatsApp
              </Button>
              <Button variant="ghost" className="mt-1 w-full" onClick={onClose}>
                Seguir comprando
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}

function VariantSelect({
  label,
  prefix,
  value,
  options,
  onChange,
}: {
  label: string;
  prefix: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="relative inline-flex items-center border border-line pl-2 hover:border-charcoal">
      <span className="text-muted">{prefix}:</span>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="cursor-pointer appearance-none bg-transparent py-1.5 pr-5 pl-1 text-charcoal outline-none">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg aria-hidden width="9" height="9" viewBox="0 0 10 10" className="pointer-events-none absolute right-1.5">
        <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </label>
  );
}
