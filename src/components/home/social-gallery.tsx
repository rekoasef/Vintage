import Image from "next/image";
import Link from "next/link";

const tiles = [
  { src: "/images/products/collar-sol-ambar.jpg", alt: "Collar ámbar con dije de sol", href: "/shop?category=accessories" },
  { src: "/images/brand/bolsa.jpg", alt: "Bolsa rayada de Vintage Love", href: "/shop" },
  { src: "/images/products/musculosa-satin.jpg", alt: "Musculosas satinadas", href: "/shop?collection=basicos" },
  { src: "/images/brand/rayas.jpg", alt: "Tela a rayas rojas y rosas", href: "/shop?collection=tendencias" },
  { src: "/images/products/conjunto-lino.jpg", alt: "Conjunto blanco de lino", href: "/shop?collection=festivo" },
  { src: "/images/products/aros-gota-puesto.jpg", alt: "Aros gota", href: "/shop?collection=accesorios" },
];

export function SocialGallery() {
  return (
    <section aria-labelledby="gallery-title" className="py-16 lg:py-20">
      <h2 id="gallery-title" className="px-4 text-center font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight font-medium">
        Nuestra esencia, en cada detalle
      </h2>
      <ul className="no-scrollbar mt-8 flex snap-x gap-2 overflow-x-auto px-2 md:grid md:grid-cols-6 md:overflow-visible">
        {tiles.map((t) => (
          <li key={t.src} className="w-[42vw] shrink-0 snap-start sm:w-[30vw] md:w-auto">
            <Link href={t.href} className="group relative block aspect-[1/1.15] overflow-hidden bg-sand" aria-label={t.alt}>
              <Image src={t.src} alt={t.alt} fill sizes="(min-width:768px) 17vw, 42vw" className="object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.06]" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
