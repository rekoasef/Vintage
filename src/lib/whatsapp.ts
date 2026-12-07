import { z } from "zod";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/format";

export type OrderLine = {
  name: string;
  size: string;
  colorEs: string;
  quantity: number;
  unitPrice: number;
};

export const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "Ingresá tu nombre (mínimo 2 caracteres).").max(80, "El nombre es demasiado largo."),
    delivery: z.enum(["shipping", "pickup"], { message: "Elegí un método de entrega." }),
    city: z.string().trim().max(80, "La localidad es demasiado larga.").optional().default(""),
    address: z.string().trim().max(160, "La dirección es demasiado larga.").optional().default(""),
    comments: z.string().trim().max(500, "Los comentarios no pueden superar los 500 caracteres.").optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.delivery === "shipping" && data.city.length < 2) {
      ctx.addIssue({ code: "custom", path: ["city"], message: "Indicá tu localidad para calcular el envío." });
    }
  });

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutData = z.output<typeof checkoutSchema>;

export const deliveryLabels: Record<CheckoutData["delivery"], string> = {
  shipping: "Envío a domicilio",
  pickup: "Retiro en tienda",
};

export function orderTotal(lines: OrderLine[]): number {
  return lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
}

const RULE = "---------------------";

/** Builds the plain-text order summary sent to the store over WhatsApp. */
export function buildOrderMessage(lines: OrderLine[], customer: CheckoutData): string {
  const items = lines.map((l, i) =>
    [
      `${i + 1}. ${l.name}`,
      `Talle: ${l.size}`,
      `Color: ${l.colorEs}`,
      `Cantidad: ${l.quantity}`,
      `Precio unitario: ${formatPrice(l.unitPrice)}`,
      `Subtotal: ${formatPrice(l.unitPrice * l.quantity)}`,
    ].join("\n"),
  );

  const customerLines = [`Nombre: ${customer.name}`, `Entrega: ${deliveryLabels[customer.delivery]}`];
  if (customer.delivery === "shipping") {
    customerLines.push(`Localidad: ${customer.city}`);
    if (customer.address) customerLines.push(`Dirección: ${customer.address}`);
  }
  if (customer.comments) customerLines.push(`Comentarios: ${customer.comments}`);

  return [
    `¡Hola! Quiero realizar un pedido en ${site.name} 🛍️`,
    "",
    "Estos son los productos que elegí:",
    "",
    items.join("\n\n"),
    "",
    RULE,
    `TOTAL DEL PEDIDO: ${formatPrice(orderTotal(lines))}`,
    RULE,
    "",
    customerLines.join("\n"),
    "",
    "¿Me pueden confirmar la disponibilidad y cómo seguimos con el pago? ¡Gracias!",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string, number: string = site.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
