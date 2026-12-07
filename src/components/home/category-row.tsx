import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/products";

export function CategoryRow() {
  return (
    <section aria-label="Comprar por categoría" className="border-b border-line bg-warm-white">
      <ul className="no-scrollbar mx-auto flex max-w-[1440px] snap-x snap-mandatory scroll-px-5 gap-5 sm:scroll-px-8 overflow-x-auto px-5 py-8 sm:px-8 md:gap-0 md:py-10 lg:justify-between lg:px-[clamp(3rem,6vw,7rem)]">
        {categories.map((c) => (
          <li key={c.slug} className="shrink-0 snap-start md:flex-1">
            <Link href={`/shop?category=${c.slug}`} className="group flex flex-col items-center gap-3.5">
              <span className="relative block size-[92px] overflow-hidden rounded-full bg-ivory ring-1 ring-line transition-shadow duration-500 group-hover:ring-taupe sm:size-[112px] lg:size-[clamp(104px,9vw,132px)]">
                <Image
                  src={c.image.src}
                  alt=""
                  fill
                  sizes="132px"
                  className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.08]"
                  style={{ objectPosition: c.image.position }}
                />
              </span>
              <span className="text-[13px] tracking-[0.01em]">
                <span className="link-underline">{c.shortLabel}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
