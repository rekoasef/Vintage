"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.15 + i * 0.1, ease } }),
};

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-hero-wall">
      <div className="grid md:min-h-[clamp(500px,70vh,660px)] md:grid-cols-2">
        <div className="order-2 flex flex-col items-center justify-center px-5 py-12 text-center md:order-1 md:px-10">
          <motion.p variants={rise} initial="hidden" animate="show" custom={0} className="label text-espresso">
            Somos Vintage Love
          </motion.p>
          <motion.h1 id="hero-title" variants={rise} initial="hidden" animate="show" custom={1} className="mt-4 font-serif text-[clamp(2.9rem,5.4vw,5rem)] leading-[0.95] font-medium text-espresso">
            La ocasión
            <span className="block font-script text-[1.35em] leading-[1.05] font-normal">sos vos</span>
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="show" custom={2} className="mt-5 max-w-[26rem] text-[15px] leading-relaxed text-charcoal/85">
            No hace falta esperar una ocasión especial para estrenar, para sentirte linda o para vestirte como te gusta.
          </motion.p>
          <motion.div variants={rise} initial="hidden" animate="show" custom={3} className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <ButtonLink href="/shop?filter=new">Ver novedades</ButtonLink>
            <Link href="/shop?collection=festivo" className="label group inline-flex items-center gap-2 py-3">
              <span className="link-underline">Look festivo</span>
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Marco rayado, como la bolsa de la tienda */}
        <div className="stripes order-1 flex items-center justify-center p-5 sm:p-8 md:order-2 md:p-10">
          <div className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden border-[6px] border-warm-white">
            <Image
              src="/images/products/top-bordado-modelo.jpg"
              alt="Modelo con top blanco bordado y jean claro"
              fill
              priority
              sizes="(min-width:768px) 440px, 100vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
