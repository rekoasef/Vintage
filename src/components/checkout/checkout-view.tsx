"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Copy, ExternalLink, Store, Truck } from "lucide-react";
import { useCart, cartSubtotal, type CartItem } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";
import { buildOrderMessage, buildWhatsAppUrl, checkoutSchema, type CheckoutData, type CheckoutInput, type OrderLine } from "@/lib/whatsapp";
import { formatPrice, cn } from "@/lib/format";
import { site } from "@/config/site";
import { Button, ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/brand-icons";

type Errors = Partial<Record<keyof CheckoutInput, string>>;

const toLines = (items: CartItem[]): OrderLine[] =>
  items.map((i) => ({ name: i.name, size: i.size, colorEs: i.color.es, quantity: i.quantity, unitPrice: i.price }));

export function CheckoutView() {
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [form, setForm] = useState<CheckoutInput>({ name: "", delivery: "shipping", city: "", address: "", comments: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<{ url: string; message: string; blocked: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!hydrated) return <div className="min-h-[70vh]" />;

  if (items.length === 0 && !result) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="font-serif text-4xl">Tu bolsa está vacía</h1>
        <p className="mt-3 text-sm text-muted">Agregá productos para armar tu pedido y enviarlo por WhatsApp.</p>
        <ButtonLink href="/shop" className="mt-8">
          Ver la colección
        </ButtonLink>
      </div>
    );
  }

  const set = <K extends keyof CheckoutInput>(key: K, value: CheckoutInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = checkoutSchema.safeParse(form);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof CheckoutInput;
        next[k] ??= issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    const data: CheckoutData = parsed.data;
    const message = buildOrderMessage(toLines(items), data);
    const url = buildWhatsAppUrl(message);
    // Open WhatsApp in a new tab; detach the opener manually so we can still detect popup blocking.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    setResult({ url, message, blocked: !win });
  };

  const subtotal = cartSubtotal(items);

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-8 pb-24 sm:px-8 lg:pt-12">
      <Link href="/shop" className="inline-flex items-center gap-2 text-xs text-muted hover:text-charcoal">
        <ArrowLeft size={14} strokeWidth={1.4} /> Seguir comprando
      </Link>
      <h1 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.25rem)] leading-none font-medium">Finalizar pedido</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Completá tus datos y te abrimos WhatsApp con el pedido listo para enviar. No cobramos nada online: confirmamos stock, envío y forma de pago con vos por chat.
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <AnimatePresence mode="wait" initial={false}>
          {result ? (
            <motion.section key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} aria-live="polite" className="self-start border border-line bg-ivory p-6 sm:p-8">
              <span className="grid size-11 place-items-center rounded-full bg-sand">
                <WhatsAppIcon size={20} />
              </span>
              <h2 className="mt-5 font-serif text-3xl">{result.blocked ? "Abrí WhatsApp para enviar tu pedido" : "Tu pedido está listo en WhatsApp"}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {result.blocked
                  ? "Tu navegador bloqueó la ventana emergente. Tocá el botón para abrir WhatsApp con el mensaje ya escrito."
                  : "Revisá el mensaje en WhatsApp y tocá enviar. Tu pedido todavía no fue enviado ni confirmado: te respondemos con disponibilidad, envío y forma de pago."}
              </p>
              <a
                href={result.url}
                target="_blank"
                rel="noopener noreferrer"
                className="label mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-espresso px-7 text-ivory transition-colors hover:bg-[#3a302a]"
              >
                <ExternalLink size={15} strokeWidth={1.5} />
                {result.blocked ? "Abrir WhatsApp" : "Volver a abrir WhatsApp"}
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(result.message);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="label mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2.5 border border-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                {copied ? <Check size={15} strokeWidth={1.5} /> : <Copy size={15} strokeWidth={1.5} />}
                {copied ? "Mensaje copiado" : "Copiar mensaje"}
              </button>
              <details className="mt-6 text-sm">
                <summary className="cursor-pointer text-muted">Ver el mensaje</summary>
                <pre className="mt-3 max-h-80 overflow-auto bg-warm-white p-4 font-sans text-[12.5px] leading-relaxed whitespace-pre-wrap">{result.message}</pre>
              </details>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-xs">
                <button type="button" onClick={() => setResult(null)} className="underline underline-offset-4">
                  Editar mis datos
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm("¿Vaciar la bolsa? Hacelo solo si ya enviaste el mensaje por WhatsApp.")) {
                      clear();
                      setResult(null);
                    }
                  }}
                  className="text-muted underline underline-offset-4"
                >
                  Ya envié el pedido · vaciar bolsa
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-7" aria-label="Datos para el pedido">
              <Field id="co-name" label="Nombre y apellido" required error={errors.name}>
                <input id="co-name" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls(!!errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "co-name-err" : undefined} />
              </Field>

              <fieldset>
                <legend className="mb-3 text-[13px]">
                  Método de entrega <span className="text-[#8a3b22]">*</span>
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      { value: "shipping", label: "Envío a domicilio", hint: "Coordinamos costo y plazo", Icon: Truck },
                      { value: "pickup", label: "Retiro en tienda", hint: "Te avisamos cuándo está listo", Icon: Store },
                    ] as const
                  ).map((o) => (
                    <label
                      key={o.value}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 border p-4 transition-colors",
                        form.delivery === o.value ? "border-charcoal bg-ivory" : "border-line hover:border-taupe",
                      )}
                    >
                      <input type="radio" name="delivery" value={o.value} checked={form.delivery === o.value} onChange={() => set("delivery", o.value)} className="mt-1 accent-[#211b17]" />
                      <span>
                        <span className="flex items-center gap-2 text-[13.5px]">
                          <o.Icon size={15} strokeWidth={1.4} aria-hidden /> {o.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{o.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <AnimatePresence initial={false}>
                {form.delivery === "shipping" && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-7 overflow-hidden">
                    <Field id="co-city" label="Localidad" required error={errors.city}>
                      <input id="co-city" autoComplete="address-level2" value={form.city} onChange={(e) => set("city", e.target.value)} className={inputCls(!!errors.city)} aria-invalid={!!errors.city} aria-describedby={errors.city ? "co-city-err" : undefined} />
                    </Field>
                    <Field id="co-address" label="Dirección de entrega" hint="Opcional — podés pasarla luego por chat." error={errors.address}>
                      <input id="co-address" autoComplete="street-address" value={form.address} onChange={(e) => set("address", e.target.value)} className={inputCls(!!errors.address)} />
                    </Field>
                  </motion.div>
                )}
              </AnimatePresence>

              <Field id="co-comments" label="Comentarios" hint="Opcional — horarios, consultas de talle, regalo…" error={errors.comments}>
                <textarea id="co-comments" rows={3} value={form.comments} onChange={(e) => set("comments", e.target.value)} className={cn(inputCls(!!errors.comments), "h-auto py-3")} />
              </Field>

              <div>
                <Button type="submit" className="w-full">
                  <WhatsAppIcon size={17} />
                  Finalizar pedido por WhatsApp
                </Button>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Se abrirá WhatsApp con tu pedido a {site.whatsappDisplay}. El pedido se confirma recién cuando lo envíes y te respondamos. No pedimos datos de tarjeta.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <aside aria-labelledby="summary-title" className="self-start bg-ivory p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 id="summary-title" className="font-serif text-2xl">Resumen del pedido</h2>
          <ul className="mt-5 divide-y divide-line">
            {items.map((i) => (
              <li key={i.key} className="flex gap-4 py-4">
                <div className="relative h-20 w-[60px] shrink-0 overflow-hidden bg-sand">
                  <Image src={i.image} alt={i.name} fill sizes="60px" className="object-cover" />
                  <span className="tabular absolute top-1 right-1 grid h-5 min-w-5 place-items-center rounded-full bg-espresso px-1 text-[10px] text-ivory">{i.quantity}</span>
                </div>
                <div className="min-w-0 flex-1 text-[13px]">
                  <p>{i.name}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Talle {i.size} · {i.color.es}
                  </p>
                  <p className="tabular mt-0.5 text-xs text-muted">
                    {i.quantity} × {formatPrice(i.price)}
                  </p>
                </div>
                <p className="tabular text-[13px]">{formatPrice(i.price * i.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-2 space-y-2 border-t border-charcoal pt-4 text-[13px]">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span className="tabular">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Envío</span>
              <span>A coordinar</span>
            </div>
            <div className="flex items-baseline justify-between pt-2">
              <span className="label">Total</span>
              <span className="tabular font-serif text-3xl">{formatPrice(subtotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

const inputCls = (invalid: boolean) =>
  cn("h-12 w-full border bg-warm-white px-4 text-[14px] outline-none transition-colors focus:border-charcoal", invalid ? "border-[#8a3b22]" : "border-line hover:border-taupe");

function Field({ id, label, required, hint, error, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px]">
        {label} {required && <span className="text-[#8a3b22]">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-[#8a3b22]" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}
