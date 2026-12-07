import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/format";

type Campaign = {
  title: [string, string];
  subtitle: string;
  promo?: string;
  cta: string;
  href: string;
  image: string;
  alt: string;
  position: string;
  panel: string;
};

const campaigns: Campaign[] = [
  {
    title: ["Navidad en", "Vintage Love"],
    subtitle: "Tops bordados, vestidos y detalles que brillan.",
    cta: "Ver look festivo",
    href: "/shop?collection=festivo",
    image: "/images/products/vestido-rojo.jpg",
    alt: "Vestido largo rojo",
    position: "50% 20%",
    panel: "bg-espresso",
  },
  {
    title: ["Tendencias", "a rayas"],
    subtitle: "Rayado a full.",
    cta: "Ver tendencias",
    href: "/shop?collection=tendencias",
    image: "/images/products/pantalon-rayado.jpg",
    alt: "Pantalón rayado beige y marrón",
    position: "50% 35%",
    panel: "bg-charcoal",
  },
];

export function Campaigns() {
  return (
    <section aria-label="Campañas" className="mx-auto grid max-w-[1440px] gap-4 px-4 sm:px-8 md:grid-cols-2 md:gap-5 lg:px-12">
      {campaigns.map((c, i) => (
        <Reveal key={c.href} delay={i * 0.1}>
          <Link href={c.href} className={cn("group relative grid min-h-[300px] grid-cols-[46%_54%] overflow-hidden text-ivory sm:min-h-[340px] lg:min-h-[clamp(320px,26vw,380px)]", c.panel)}>
            <div className="relative z-10 flex flex-col justify-center py-10 pr-4 pl-6 sm:pl-10 lg:pl-12">
              <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.02] font-medium">
                {c.title[0]}
                <br />
                {c.title[1]}
              </h2>
              <p className="mt-3 text-[13px] text-ivory/85">{c.subtitle}</p>
              {c.promo && <p className="label mt-5 text-[12px] tracking-[0.14em]">{c.promo}</p>}
              <span className="label mt-7 inline-flex items-center gap-2 text-[10.5px]">
                <span className="link-underline">{c.cta}</span>
                <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
              </span>
            </div>
            <div className="relative overflow-hidden">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                sizes="(min-width:768px) 27vw, 54vw"
                className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.05]"
                style={{ objectPosition: c.position }}
              />
            </div>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
