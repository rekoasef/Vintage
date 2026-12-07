"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Minus, Plus, Ruler, X } from "lucide-react";
import type { Product, ProductColor } from "@/lib/products";
import { ONE_SIZE } from "@/lib/products";
import { formatPrice, cn } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useDialog } from "@/lib/use-dialog";
import { Button } from "@/components/ui/button";
import { Quantity } from "@/components/ui/quantity";
import { WishlistButton } from "@/components/product/wishlist-button";

export function ProductDetail({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const showToast = useUI((s) => s.showToast);
  const singleSize = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(singleSize ? product.sizes[0] : null);
  const [color, setColor] = useState<ProductColor | null>(product.colors.length === 1 ? product.colors[0] : null);
  const [qty, setQty] = useState(1);
  const [errors, setErrors] = useState<{ size?: boolean; color?: boolean }>({});
  const [added, setAdded] = useState(false);
  const [active, setActive] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);

  const onAdd = () => {
    const nextErrors = { size: !size, color: !color };
    setErrors(nextErrors);
    if (!size || !color) return;
    add({ product, size, color, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
    showToast({ title: "Agregado a tu bolsa", description: `${product.name} · ${size} · ${color.name} · ×${qty}`, image: product.images[0].src, action: "cart" });
  };

  const isApparel = !singleSize && !/^\d/.test(product.sizes[0]);

  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-4 pt-6 pb-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:px-12 lg:pb-24 xl:gap-24">
      {/* Gallery */}
      <div className="lg:grid lg:grid-cols-[76px_1fr] lg:gap-4">
        {product.images.length > 1 && (
          <ul className="hidden flex-col gap-3 lg:flex" aria-label="Imágenes del producto">
            {product.images.map((im, i) => (
              <li key={im.src}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Ver imagen ${i + 1}`}
                  aria-current={active === i}
                  className={cn("relative block aspect-[3/4] w-full overflow-hidden bg-sand transition-opacity", active === i ? "opacity-100 ring-1 ring-charcoal ring-offset-2 ring-offset-warm-white" : "opacity-60 hover:opacity-100")}
                >
                  <Image src={im.src} alt="" fill sizes="76px" className="object-cover" style={{ objectPosition: im.position }} />
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className={cn(product.images.length === 1 && "lg:col-span-2")}>
          {/* Desktop: crossfading main image */}
          <div className="relative hidden aspect-[4/5] overflow-hidden bg-sand lg:block">
            <AnimatePresence initial={false}>
              <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                <Image
                  src={product.images[active].src}
                  alt={product.images[active].alt}
                  fill
                  priority
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: product.images[active].position }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Mobile: swipeable strip */}
          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto sm:-mx-8 lg:hidden" aria-label="Imágenes del producto">
            {product.images.map((im, i) => (
              <li key={im.src} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-sand">
                <Image src={im.src} alt={im.alt} fill priority={i === 0} sizes="100vw" className="object-cover" style={{ objectPosition: im.position }} />
                {product.images.length > 1 && (
                  <span className="tabular absolute right-3 bottom-3 bg-warm-white/90 px-2 py-1 text-[11px]">
                    {i + 1} / {product.images.length}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Info */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        {product.isNew && <p className="label text-muted">Novedad</p>}
        <h1 className="mt-2 font-serif text-[clamp(2.1rem,3.4vw,3rem)] leading-[1.04] font-medium">{product.name}</h1>
        <p className="tabular mt-4 flex items-baseline gap-3 text-lg">
          <span className={product.onSale ? "text-[#7a3e2a]" : undefined}>{formatPrice(product.price)}</span>
          {product.onSale && (
            <>
              <s className="text-sm text-muted">{formatPrice(product.compareAtPrice!)}</s>
              <span className="label text-[10px] text-muted">−{Math.round((1 - product.price / product.compareAtPrice!) * 100)}%</span>
            </>
          )}
        </p>
        <p className="mt-6 max-w-[44ch] text-[14.5px] leading-relaxed text-charcoal/85">{product.description}</p>

        {/* Color */}
        <fieldset className="mt-8">
          <legend className="flex w-full items-center justify-between text-[13px]">
            <span>
              Color: <span className="text-muted">{color?.name ?? "Elegí un color"}</span>
            </span>
          </legend>
          <div className="mt-3 flex gap-2">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                aria-label={c.name}
                aria-pressed={color?.name === c.name}
                onClick={() => {
                  setColor(c);
                  setErrors((e) => ({ ...e, color: false }));
                }}
                className={cn("grid size-9 place-items-center rounded-full border transition-colors", color?.name === c.name ? "border-charcoal" : "border-transparent hover:border-line")}
              >
                <span className="size-7 rounded-full border border-black/10" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
          {errors.color && <p className="mt-2 text-xs text-[#8a3b22]" role="alert">Elegí un color.</p>}
        </fieldset>

        {/* Size */}
        <fieldset className="mt-7">
          <legend className="flex w-full items-center justify-between text-[13px]">
            <span>
              Talle: <span className="text-muted">{size === ONE_SIZE ? "Talle único" : (size ?? "Elegí un talle")}</span>
            </span>
          </legend>
          {isApparel && (
            <button type="button" onClick={() => setGuideOpen(true)} className="float-right -mt-5 inline-flex items-center gap-1.5 text-xs underline underline-offset-4">
              <Ruler size={13} strokeWidth={1.4} /> Guía de talles
            </button>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setErrors((e) => ({ ...e, size: false }));
                }}
                className={cn(
                  "tabular h-11 min-w-12 border px-3 text-[13px] transition-colors",
                  size === s ? "border-charcoal bg-charcoal text-ivory" : "border-line hover:border-charcoal",
                  errors.size && "border-[#8a3b22]/60",
                )}
              >
                {s === ONE_SIZE ? "Talle único" : s}
              </button>
            ))}
          </div>
          {errors.size && <p className="mt-2 text-xs text-[#8a3b22]" role="alert">Elegí un talle.</p>}
        </fieldset>

        {/* Quantity + CTA */}
        <div className="mt-8 flex flex-wrap gap-3">
          <Quantity value={qty} onChange={setQty} label="Cantidad" />
          <Button onClick={onAdd} className="min-w-[200px] flex-1" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span key="ok" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                  <Check size={15} strokeWidth={1.6} /> Agregado a la bolsa
                </motion.span>
              ) : (
                <motion.span key="add" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                  Agregar a la bolsa · <span className="tabular">{formatPrice(product.price * qty)}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
        <WishlistButton product={product} withLabel className="mt-4 h-11 w-full border border-line transition-colors hover:border-charcoal" />

        <div className="mt-8 border-t border-line">
          <Accordion title="Detalles del producto" defaultOpen>
            <ul className="list-disc space-y-1.5 pl-4">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs">Art. {product.id}</p>
          </Accordion>
          <Accordion title="Envíos y pedidos">
            <p>
              Los pedidos se hacen por WhatsApp: agregá tus prendas a la bolsa y mandanos el pedido. Antes de cobrar nada, te confirmamos stock, costo de envío y formas de
              pago.
            </p>
          </Accordion>
        </div>
      </div>

      <AnimatePresence>{guideOpen && <SizeGuide apparel={isApparel} onClose={() => setGuideOpen(false)} />}</AnimatePresence>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-4 text-left text-[13px] font-medium">
        {title}
        {open ? <Minus size={14} strokeWidth={1.4} /> : <Plus size={14} strokeWidth={1.4} />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
            <div className="pb-5 text-[13px] leading-relaxed text-muted">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const APPAREL_GUIDE = [
  ["XS", "34", "80–83", "62–65", "88–91"],
  ["S", "36", "84–87", "66–69", "92–95"],
  ["M", "38", "88–92", "70–74", "96–100"],
  ["L", "40", "93–97", "75–79", "101–105"],
  ["XL", "42", "98–103", "80–85", "106–111"],
];
const SHOE_GUIDE = [
  ["35", "22.5"],
  ["36", "23.0"],
  ["37", "23.5"],
  ["38", "24.5"],
  ["39", "25.0"],
  ["40", "25.5"],
];

export function SizeGuide({ apparel, onClose }: { apparel: boolean; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(true, onClose);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="size-guide-title">
      <motion.div className="absolute inset-0 bg-espresso/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
        className="relative max-h-[85dvh] w-full max-w-xl overflow-y-auto bg-warm-white p-6 sm:p-8"
      >
        <div className="flex items-start justify-between">
          <h2 id="size-guide-title" className="font-serif text-3xl">Guía de talles</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar guía de talles" className="-mt-1 -mr-2 grid size-10 place-items-center">
            <X size={20} strokeWidth={1.4} />
          </button>
        </div>
        <p className="mt-2 text-sm text-muted">{apparel ? "Medidas del cuerpo en centímetros. ¿Estás entre dos talles? Elegí el más grande para un calce relajado." : "Largo del pie en centímetros."}</p>
        <table className="tabular mt-6 w-full text-left text-[13px]">
          <thead className="border-b border-charcoal">
            <tr>{(apparel ? ["Talle", "AR", "Busto", "Cintura", "Cadera"] : ["Talle AR", "Pie (cm)"]).map((h) => <th key={h} className="py-2 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {(apparel ? APPAREL_GUIDE : SHOE_GUIDE).map((row) => (
              <tr key={row[0]} className="border-b border-line">
                {row.map((c, i) => (
                  <td key={i} className="py-2.5">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 text-xs text-muted">Medidas de ejemplo: pueden variar según la marca. ¿Dudas con el talle? Escribinos por WhatsApp.</p>
      </motion.div>
    </div>
  );
}
