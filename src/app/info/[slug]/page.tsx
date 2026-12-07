import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/button";

/**
 * Páginas de ayuda e institucionales de ejemplo. El texto está marcado como
 * contenido demo; reemplazar por las políticas reales antes de publicar.
 */
const pages: Record<string, { title: string; body: string[] }> = {
  returns: { title: "Cambios", body: ["Escribinos por WhatsApp con los datos de tu compra y te contamos las condiciones de cambio."] },
  shipping: { title: "Envíos", body: ["El envío o el retiro en el local se coordinan por WhatsApp al confirmar tu pedido."] },
  "size-guide": {
    title: "Guía de talles",
    body: ["Los talles pueden variar según la marca. Consultanos por WhatsApp y te ayudamos a elegir."],
  },
  faq: {
    title: "Centro de ayuda",
    body: [
      "¿Cómo compro? Agregá prendas a la bolsa, abrila y tocá “Finalizar pedido por WhatsApp”. Tu pedido llega escrito; solo tenés que revisarlo y enviarlo.",
      "¿Cómo pago? Una vez confirmado el stock, te pasamos por chat los medios de pago disponibles. Nunca pedimos datos de tarjeta en este sitio.",
      "¿Necesito una cuenta? No. Tu bolsa y tus favoritos se guardan en tu dispositivo.",
    ],
  },
  contact: { title: "Contacto", body: [`WhatsApp: ${site.whatsappDisplay}.`] },
  "our-story": {
    title: "Somos Vintage Love",
    body: [
      "En Vintage Love encontrás todo lo que necesitás para cada momento, cada plan y cada versión de vos.",
      "Porque no hace falta esperar una ocasión especial para estrenar, para sentirte linda o para vestirte como te gusta. La ocasión sos vos.",
    ],
  },
  terms: { title: "Términos y condiciones", body: ["Se publicarán antes del lanzamiento."] },
  privacy: {
    title: "Política de privacidad",
    body: ["Esta tienda no crea cuentas ni guarda datos de pago. Tu bolsa y tus favoritos se guardan solo en tu navegador."],
  },
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: pages[slug]?.title ?? "No encontrado" };
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <h1 className="font-serif text-[clamp(2.3rem,4vw,3.25rem)] leading-none font-medium">{page.title}</h1>
      <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-charcoal/85">
        {page.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <p className="mt-10 border-t border-line pt-5 text-xs text-muted">Contenido de ejemplo — reemplazar por los datos y políticas reales de la tienda antes del lanzamiento.</p>
      <ButtonLink href={buildWhatsAppUrl(site.whatsappGreeting)} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-8">
        Escribinos por WhatsApp
      </ButtonLink>
    </article>
  );
}
