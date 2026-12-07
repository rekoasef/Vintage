"use client";

import { motion } from "motion/react";
import { site } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { useUI } from "@/store/ui";

/** General enquiry button — separate from the cart checkout flow. */
export function WhatsAppFab() {
  const hidden = useUI((s) => s.cartOpen || s.searchOpen || s.menuOpen);
  return (
    <motion.a
      href={buildWhatsAppUrl(site.whatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp (se abre en una pestaña nueva)"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: hidden ? 0 : 1, scale: hidden ? 0.8 : 1 }}
      transition={{ delay: hidden ? 0 : 1.2, duration: 0.5 }}
      style={{ pointerEvents: hidden ? "none" : "auto" }}
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex h-12 items-center gap-2 rounded-full bg-espresso pr-4 pl-3.5 text-ivory shadow-[0_12px_28px_-12px_rgba(33,27,23,0.6)] transition-colors hover:bg-[#3a302a] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={21} />
      <span className="label hidden sm:inline">Escribinos</span>
    </motion.a>
  );
}
