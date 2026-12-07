"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { useUI } from "@/store/ui";

export function Toaster() {
  const toast = useUI((s) => s.toast);
  const dismiss = useUI((s) => s.dismissToast);
  const setCartOpen = useUI((s) => s.setCartOpen);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismiss, 4200);
    return () => clearTimeout(t);
  }, [toast, dismiss]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-[72px] z-[45] flex justify-center px-4 lg:top-[92px] lg:justify-end lg:px-12">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.45 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-4 border border-line bg-warm-white p-3 pr-4 shadow-[0_20px_40px_-24px_rgba(33,27,23,0.45)]"
            role="status"
          >
            {toast.image ? (
              <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-sand">
                <Image src={toast.image} alt="" fill sizes="48px" className="object-cover" />
              </div>
            ) : (
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sand">
                <Check size={16} strokeWidth={1.6} />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium">{toast.title}</p>
              {toast.description && <p className="truncate text-xs text-muted">{toast.description}</p>}
              {toast.action === "cart" && (
                <button
                  type="button"
                  onClick={() => {
                    dismiss();
                    setCartOpen(true);
                  }}
                  className="label mt-1.5 underline underline-offset-4"
                >
                  Ver bolsa
                </button>
              )}
              {toast.action === "wishlist" && (
                <Link href="/wishlist" onClick={dismiss} className="label mt-1.5 inline-block underline underline-offset-4">
                  Ver favoritos
                </Link>
              )}
            </div>
            <button type="button" onClick={dismiss} aria-label="Cerrar aviso" className="grid size-8 place-items-center self-start rounded-full hover:bg-sand">
              <X size={15} strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
