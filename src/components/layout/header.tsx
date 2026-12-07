"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { mainNav, type NavItem } from "@/config/site";
import { Logo } from "@/components/layout/logo";
import { useCart, cartCount } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/format";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const setSearchOpen = useUI((s) => s.setSearchOpen);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const menuOpen = useUI((s) => s.menuOpen);
  const setMenuOpen = useUI((s) => s.setMenuOpen);
  const items = useCart((s) => s.items);
  const wishCount = useWishlist((s) => s.ids.length);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 bg-warm-white/95 backdrop-blur-[6px] transition-[box-shadow,background-color] duration-500",
          scrolled ? "shadow-[0_1px_0_var(--line)]" : "shadow-[0_1px_0_transparent]",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-8 lg:h-[76px] lg:px-12">
          <button
            type="button"
            className="-ml-2 grid size-10 place-items-center lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={21} strokeWidth={1.4} />
          </button>

          <Logo className="max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2" />

          <Suspense fallback={<DesktopNav activeHref="" />}>
            <DesktopNavWithParams />
          </Suspense>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1.5">
            <IconButton label="Buscar" onClick={() => setSearchOpen(true)}>
              <Search size={19} strokeWidth={1.4} />
            </IconButton>
            <Link href="/account" aria-label="Mi cuenta" className="hidden size-10 place-items-center rounded-full transition-colors hover:bg-sand sm:grid">
              <User size={19} strokeWidth={1.4} />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Favoritos${hydrated && wishCount ? `, ${wishCount} guardados` : ""}`}
              className="relative hidden size-10 place-items-center rounded-full transition-colors hover:bg-sand sm:grid"
            >
              <Heart size={19} strokeWidth={1.4} />
              {hydrated && wishCount > 0 && <span className="absolute top-2 right-2 size-1.5 rounded-full bg-taupe" aria-hidden />}
            </Link>
            <IconButton label={`Bolsa de compras, ${count} ${count === 1 ? "producto" : "productos"}`} onClick={() => setCartOpen(true)}>
              <ShoppingBag size={19} strokeWidth={1.4} />
              <AnimatePresence initial={false}>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 26 }}
                    className="tabular absolute top-1 right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-espresso px-1 text-[10px] leading-none font-medium text-ivory"
                    aria-hidden
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </IconButton>
          </div>
        </div>
      </header>
      <MobileMenu />
    </>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="relative grid size-10 place-items-center rounded-full transition-colors hover:bg-sand">
      {children}
    </button>
  );
}

function useActiveHref() {
  const pathname = usePathname();
  const params = useSearchParams();
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

function DesktopNavWithParams() {
  return <DesktopNav activeHref={useActiveHref()} />;
}

function DesktopNav({ activeHref }: { activeHref: string }) {
  return (
    <nav aria-label="Principal" className="ml-8 hidden lg:block xl:ml-14">
      <ul className="flex items-center gap-5 text-[13px] whitespace-nowrap xl:gap-9">
        {mainNav.map((item) =>
          item.children ? (
            <Dropdown key={item.label} item={item} activeHref={activeHref} />
          ) : (
            <li key={item.label}>
              <Link href={item.href} className="link-underline flex items-center py-2" aria-current={activeHref === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

function Dropdown({ item, activeHref }: { item: NavItem; activeHref: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = `menu-${item.label.toLowerCase()}`;
  const wide = item.children!.some((c) => c.description);

  useEffect(() => setOpen(false), [activeHref]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 120);
      }}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        className="link-underline flex items-center gap-1 py-2"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {item.label}
        <ChevronDown size={13} strokeWidth={1.5} className={cn("transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35 }}
            className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-5"
          >
            <ul
              className={cn(
                "border border-line bg-warm-white p-6 shadow-[0_18px_40px_-24px_rgba(33,27,23,0.35)]",
                wide ? "grid w-[520px] grid-cols-2 gap-x-8 gap-y-5" : "w-56 space-y-3",
              )}
            >
              {item.children!.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="group block" onClick={() => setOpen(false)}>
                    <span className={cn("link-underline", wide ? "font-serif text-xl" : "text-[13px]")}>{c.label}</span>
                    {c.description && <span className="mt-1 block text-xs text-muted">{c.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu() {
  const open = useUI((s) => s.menuOpen);
  const setOpen = useUI((s) => s.setMenuOpen);
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname, setOpen]);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <motion.div className="absolute inset-0 bg-espresso/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.nav
            aria-label="Navegación móvil"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%", transition: { duration: 0.3 } }}
            transition={{ duration: 0.5 }}
            className="absolute inset-y-0 left-0 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-warm-white"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Logo />
              <button ref={closeRef} type="button" aria-label="Cerrar menú" className="-mr-2 grid size-10 place-items-center" onClick={() => setOpen(false)}>
                <X size={21} strokeWidth={1.4} />
              </button>
            </div>
            <ul className="flex-1 px-5 py-4">
              {mainNav.map((item) => (
                <li key={item.label} className="border-b border-line/70">
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-serif text-[1.65rem] leading-none">
                        {item.label}
                        <ChevronDown size={18} strokeWidth={1.3} className="transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="space-y-3 pb-5 pl-1">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <Link href={c.href} className="text-sm text-muted" onClick={() => setOpen(false)}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href} className="block py-4 font-serif text-[1.65rem] leading-none" onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-line bg-ivory px-5 py-6 text-sm">
              <Link href="/wishlist" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                <Heart size={17} strokeWidth={1.4} /> Favoritos
              </Link>
              <Link href="/account" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                <User size={17} strokeWidth={1.4} /> Mi cuenta
              </Link>
              <Link href="/info/faq" className="block text-muted" onClick={() => setOpen(false)}>
                Centro de ayuda
              </Link>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
