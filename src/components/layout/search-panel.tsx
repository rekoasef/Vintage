"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useUI } from "@/store/ui";
import { categories, searchProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { useDialog } from "@/lib/use-dialog";

export function SearchPanel() {
  const open = useUI((s) => s.searchOpen);
  const setOpen = useUI((s) => s.setSearchOpen);
  return <AnimatePresence>{open && <Panel onClose={() => setOpen(false)} />}</AnimatePresence>;
}

function Panel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const results = searchProducts(deferred);
  const ref = useDialog<HTMLDivElement>(true, onClose);
  const trimmed = deferred.trim();

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Buscar productos">
      <motion.div className="absolute inset-0 bg-espresso/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%", transition: { duration: 0.3 } }}
        transition={{ duration: 0.55 }}
        className="absolute inset-x-0 top-0 max-h-[88dvh] overflow-y-auto bg-warm-white"
      >
        <div className="mx-auto max-w-[1200px] px-4 pt-5 pb-10 sm:px-8 sm:pt-8">
          <div className="flex items-center gap-3 border-b border-charcoal pb-3">
            <Search size={20} strokeWidth={1.3} aria-hidden />
            <label htmlFor="site-search" className="sr-only">
              Buscar en la colección
            </label>
            <input
              id="site-search"
              data-autofocus
              type="search"
              autoComplete="off"
              placeholder="Buscá blazers, jeans, collares…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent font-serif text-2xl outline-none placeholder:text-taupe sm:text-4xl"
            />
            <button type="button" onClick={onClose} aria-label="Cerrar búsqueda" className="grid size-10 place-items-center rounded-full hover:bg-sand">
              <X size={20} strokeWidth={1.4} />
            </button>
          </div>

          {!trimmed && (
            <div className="mt-8">
              <p className="label text-muted">Categorías</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/shop?category=${c.slug}`} onClick={onClose} className="block border border-line px-4 py-2 text-sm transition-colors hover:border-charcoal">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {trimmed && (
            <div className="mt-8" aria-live="polite">
              <p className="text-sm text-muted">
                {results.length ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"} para “${trimmed}”` : `No encontramos nada para “${trimmed}”.`}
              </p>
              {results.length === 0 ? (
                <p className="mt-3 max-w-md text-sm text-muted">
                  Probá con una palabra más general, como “blazer”, “punto” o “cartera”, o{" "}
                  <Link href="/shop" onClick={onClose} className="text-charcoal underline underline-offset-4">
                    mirá toda la colección
                  </Link>
                  .
                </p>
              ) : (
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
                  {results.slice(0, 10).map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={onClose} className="group block">
                        <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                          <Image
                            src={p.images[0].src}
                            alt={p.images[0].alt}
                            fill
                            sizes="(min-width:1024px) 220px, 45vw"
                            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                            style={{ objectPosition: p.images[0].position }}
                          />
                        </div>
                        <p className="mt-3 text-[13px]">{p.name}</p>
                        <p className="tabular text-[13px] text-muted">{formatPrice(p.price)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {results.length > 10 && (
                <Link href="/shop" onClick={onClose} className="label mt-8 inline-flex items-center gap-2">
                  Ver todo <ArrowRight size={14} />
                </Link>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
