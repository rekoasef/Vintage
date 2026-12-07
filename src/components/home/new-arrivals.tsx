import { getNewArrivals } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function NewArrivals() {
  const items = getNewArrivals(4);
  return (
    <section aria-labelledby="new-arrivals-title" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(220px,0.85fr)_3.6fr] lg:gap-12">
        <Reveal className="flex flex-col lg:pt-6">
          <h2 id="new-arrivals-title" className="font-serif text-[clamp(2rem,3vw,2.6rem)] leading-[1.05] font-medium">
            Novedades
          </h2>
          <p className="mt-4 max-w-[17rem] text-[14px] leading-relaxed text-muted">Recién llegados. Sé la primera en elegir lo nuevo de la temporada.</p>
          <ButtonLink href="/shop?filter=new" className="mt-8 self-start">
            Ver todo
          </ButtonLink>
        </Reveal>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-4">
          {items.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={i * 0.08}>
                <ProductCard product={p} sizes="(min-width:1024px) 19vw, (min-width:768px) 24vw, 46vw" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
