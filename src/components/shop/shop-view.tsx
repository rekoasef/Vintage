"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { allColors, categories, collections, getProducts, ONE_SIZE, type CategorySlug, type CollectionSlug } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/lib/use-dialog";
import { cn, formatPrice } from "@/lib/format";

const PRICE_BUCKETS = [
  { id: "u60", label: `Hasta ${formatPrice(59999)}`, min: 0, max: 59999 },
  { id: "60-90", label: `${formatPrice(60000)} – ${formatPrice(90000)}`, min: 60000, max: 90000 },
  { id: "90-120", label: `${formatPrice(90001)} – ${formatPrice(120000)}`, min: 90001, max: 120000 },
  { id: "120", label: `Más de ${formatPrice(120000)}`, min: 120001, max: Infinity },
];

const SORTS = [
  { id: "featured", label: "Destacados" },
  { id: "newest", label: "Más nuevos" },
  { id: "price-asc", label: "Precio: menor a mayor" },
  { id: "price-desc", label: "Precio: mayor a menor" },
  { id: "name", label: "Nombre: A–Z" },
];

const SIZE_ORDER = ["S", "M", "L", "36", "38", "40", "42", "44", ONE_SIZE];

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = params.get("category") as CategorySlug | null;
  const collection = params.get("collection") as CollectionSlug | null;
  const flag = params.get("filter"); // "new" | "sale"
  const price = params.get("price");
  const sizeParam = params.get("size") ?? "";
  const colorParam = params.get("color") ?? "";
  const sizes = useMemo(() => sizeParam.split(",").filter(Boolean), [sizeParam]);
  const colors = useMemo(() => colorParam.split(",").filter(Boolean), [colorParam]);
  const sort = params.get("sort") ?? "featured";

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const toggleList = (key: "size" | "color", list: string[], value: string) => {
    const next = list.includes(value) ? list.filter((x) => x !== value) : [...list, value];
    update({ [key]: next.join(",") || null });
  };

  const results = useMemo(() => {
    const bucket = PRICE_BUCKETS.find((b) => b.id === price);
    const list = getProducts().filter(
      (p) =>
        (!category || p.category === category) &&
        (!collection || p.collections.includes(collection)) &&
        (flag !== "new" || p.isNew) &&
        (flag !== "sale" || p.onSale) &&
        (!bucket || (p.price >= bucket.min && p.price <= bucket.max)) &&
        (!sizes.length || p.sizes.some((s) => sizes.includes(s))) &&
        (!colors.length || p.colors.some((c) => colors.includes(c.name))),
    );
    const sorted = [...list];
    if (sort === "newest") sorted.sort((a, b) => b.addedAt - a.addedAt);
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.addedAt - a.addedAt);
    return sorted;
  }, [category, collection, flag, price, sizes, colors, sort]);

  const title = collection
    ? collections[collection]?.title
    : category
      ? (categories.find((c) => c.slug === category)?.label ?? "Tienda")
      : flag === "new"
        ? "Novedades"
        : flag === "sale"
          ? "Sale"
          : "Toda la colección";
  const subtitle = collection ? collections[collection]?.subtitle : flag === "sale" ? "Prendas seleccionadas con descuento." : "Para cada momento, cada plan y cada versión de vos.";

  const activeCount = [category, collection, flag, price].filter(Boolean).length + sizes.length + colors.length;
  const clearAll = () => router.replace(sort !== "featured" ? `${pathname}?sort=${sort}` : pathname, { scroll: false });

  const filterPanel = (
    <Filters
      category={category}
      collection={collection}
      flag={flag}
      price={price}
      sizes={sizes}
      colors={colors}
      update={update}
      toggleList={toggleList}
      clearAll={clearAll}
      activeCount={activeCount}
    />
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-10 pb-20 sm:px-8 lg:px-12 lg:pt-14">
      <header className="flex flex-col gap-2 border-b border-line pb-8">
        <h1 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-none font-medium">{title}</h1>
        <p className="text-sm text-muted">{subtitle}</p>
      </header>

      <div className="sticky top-16 z-20 -mx-4 flex items-center justify-between gap-4 border-b border-line bg-warm-white/95 px-4 py-3 backdrop-blur-[6px] sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-5">
        <button type="button" onClick={() => setFiltersOpen(true)} className="label inline-flex items-center gap-2 lg:hidden">
          <SlidersHorizontal size={15} strokeWidth={1.4} />
          Filtros {activeCount > 0 && <span className="tabular">({activeCount})</span>}
        </button>
        <p className="tabular hidden text-[13px] text-muted lg:block" aria-live="polite">
          {results.length} {results.length === 1 ? "prenda" : "prendas"}
        </p>
        <label className="flex items-center gap-2 text-[13px]">
          <span className="text-muted">Ordenar</span>
          <select value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })} className="cursor-pointer border-b border-charcoal bg-transparent py-1 pr-1 outline-none">
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-10 lg:mt-2 lg:grid-cols-[220px_1fr] xl:gap-14">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="sticky top-28">{filterPanel}</div>
        </aside>

        <div>
          <p className="tabular mb-5 text-[13px] text-muted lg:hidden" aria-live="polite">
            {results.length} {results.length === 1 ? "prenda" : "prendas"}
          </p>
          {results.length === 0 ? (
            <div className="flex min-h-[40vh] flex-col items-center justify-center border border-dashed border-line px-6 text-center">
              <p className="font-serif text-2xl">No hay prendas con estos filtros</p>
              <p className="mt-2 max-w-sm text-sm text-muted">Probá quitar un talle o un color, o ampliar el rango de precio.</p>
              <Button variant="outline" className="mt-6" onClick={clearAll}>
                Limpiar filtros
              </Button>
            </div>
          ) : (
            <motion.ul layout className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 xl:gap-y-14">
              <AnimatePresence initial={false}>
                {results.map((p, i) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <ProductCard product={p} priority={i < 3} sizes="(min-width:1280px) 25vw, (min-width:768px) 30vw, 46vw" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>

      <AnimatePresence>{filtersOpen && <FilterSheet onClose={() => setFiltersOpen(false)} count={results.length}>{filterPanel}</FilterSheet>}</AnimatePresence>
    </div>
  );
}

function FilterSheet({ onClose, children, count }: { onClose: () => void; children: React.ReactNode; count: number }) {
  const ref = useDialog<HTMLDivElement>(true, onClose);
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
      <motion.div className="absolute inset-0 bg-espresso/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%", transition: { duration: 0.3 } }}
        transition={{ duration: 0.5 }}
        className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col bg-warm-white"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="font-serif text-2xl">Filtros</p>
          <button type="button" onClick={onClose} aria-label="Cerrar filtros" className="-mr-2 grid size-10 place-items-center">
            <X size={20} strokeWidth={1.4} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        <div className="border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button className="w-full" onClick={onClose}>
            Ver {count} {count === 1 ? "prenda" : "prendas"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

type FiltersProps = {
  category: string | null;
  collection: string | null;
  flag: string | null;
  price: string | null;
  sizes: string[];
  colors: string[];
  update: (patch: Record<string, string | null>) => void;
  toggleList: (key: "size" | "color", list: string[], value: string) => void;
  clearAll: () => void;
  activeCount: number;
};

function Filters({ category, collection, flag, price, sizes, colors, update, toggleList, clearAll, activeCount }: FiltersProps) {
  return (
    <div className="space-y-8 text-[13px]">
      {activeCount > 0 && (
        <button type="button" onClick={clearAll} className="label underline underline-offset-4">
          Limpiar filtros ({activeCount})
        </button>
      )}

      <FilterGroup title="Categoría">
        <ul className="space-y-2">
          <li>
            <Choice active={!category} onClick={() => update({ category: null })}>
              Todas
            </Choice>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <Choice active={category === c.slug} onClick={() => update({ category: category === c.slug ? null : c.slug })}>
                {c.label}
              </Choice>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Selección">
        <ul className="space-y-2">
          <li>
            <Choice active={flag === "new"} onClick={() => update({ filter: flag === "new" ? null : "new" })}>
              Novedades
            </Choice>
          </li>
          {(Object.keys(collections) as CollectionSlug[]).map((c) => (
            <li key={c}>
              <Choice active={collection === c} onClick={() => update({ collection: collection === c ? null : c })}>
                {collections[c].title}
              </Choice>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Precio">
        <ul className="space-y-2">
          {PRICE_BUCKETS.map((b) => (
            <li key={b.id}>
              <Choice active={price === b.id} onClick={() => update({ price: price === b.id ? null : b.id })}>
                <span className="tabular">{b.label}</span>
              </Choice>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Talle">
        <div className="flex flex-wrap gap-1.5">
          {SIZE_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={sizes.includes(s)}
              onClick={() => toggleList("size", sizes, s)}
              className={cn(
                "tabular h-9 min-w-9 border px-2 text-xs transition-colors",
                sizes.includes(s) ? "border-charcoal bg-charcoal text-ivory" : "border-line hover:border-charcoal",
              )}
            >
              {s === ONE_SIZE ? "Talle único" : s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Color">
        <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5">
          {allColors.map((c) => (
            <li key={c.name}>
              <button type="button" aria-pressed={colors.includes(c.name)} onClick={() => toggleList("color", colors, c.name)} className="group flex items-center gap-2">
                <span className={cn("grid size-5 place-items-center rounded-full border transition-colors", colors.includes(c.name) ? "border-charcoal" : "border-transparent")}>
                  <span className="size-3.5 rounded-full border border-black/10" style={{ background: c.hex }} />
                </span>
                <span className={cn(colors.includes(c.name) ? "text-charcoal" : "text-muted group-hover:text-charcoal")}>{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="label mb-3.5">{title}</legend>
      {children}
    </fieldset>
  );
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={cn("text-left transition-colors", active ? "text-charcoal underline underline-offset-4" : "text-muted hover:text-charcoal")}>
      {children}
    </button>
  );
}
