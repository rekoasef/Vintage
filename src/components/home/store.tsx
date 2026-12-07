import Image from "next/image";
import { site } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/button";

export function Store() {
  return (
    <section aria-labelledby="store-title" className="bg-sand">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-8 md:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">
        <div className="relative aspect-[3/4] w-full max-w-[520px] justify-self-center overflow-hidden">
          <Image src="/images/brand/local.jpg" alt="Fachada del local Vintage Love con sus vidrieras" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="max-w-md">
          <p className="label text-muted">Nuestro local</p>
          <h2 id="store-title" className="mt-3 font-script text-[clamp(2.8rem,5vw,4rem)] leading-tight text-espresso">
            Somos Vintage Love
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-charcoal/85">
            Encontrás todo lo que necesitás para cada momento, cada plan y cada versión de vos.
          </p>
          <ul className="mt-6 space-y-3 border-t border-beige pt-6 text-[14px]">
            <li>6 cuotas sin interés con Valor, hasta el 24/12.</li>
            <li>20% de ahorro con tarjetas de crédito Visa Macro vía viüMi, del 18 al 23/12. Tope de reintegro $20.000 por cuenta, por mes.</li>
          </ul>
          <ButtonLink href={buildWhatsAppUrl(site.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="mt-8">
            Escribinos por WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
