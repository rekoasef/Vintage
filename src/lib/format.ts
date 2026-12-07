import { site } from "@/config/site";

const priceFormatter = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/** Formats an integer amount in pesos as `$89.000`. */
export function formatPrice(amount: number): string {
  // Intl outputs "$ 89.000" (with NBSP) for es-AR; the brand uses the compact "$89.000".
  return priceFormatter.format(amount).replace(/\s/g, "");
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
