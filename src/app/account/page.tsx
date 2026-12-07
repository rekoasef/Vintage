import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Mi cuenta" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:py-28">
      <h1 className="font-serif text-[clamp(2.3rem,4vw,3.25rem)] leading-none font-medium">No necesitás cuenta</h1>
      <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-muted">
        En {site.shortName} comprás sin registrarte. Armá tu bolsa, mandanos el pedido por WhatsApp y nosotras nos ocupamos del resto. Tu bolsa y tus favoritos quedan guardados en este dispositivo.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/wishlist" variant="outline">
          Ver favoritos
        </ButtonLink>
        <ButtonLink href={buildWhatsAppUrl("¡Hola! Quisiera consultar por un pedido.")} target="_blank" rel="noopener noreferrer">
          Consultar por un pedido
        </ButtonLink>
      </div>
      <p className="mt-8 text-xs text-muted">
        ¿Buscás otra cosa? <Link href="/info/faq" className="underline underline-offset-4">Visitá el centro de ayuda</Link>.
      </p>
    </div>
  );
}
