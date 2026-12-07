import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-espresso text-ivory">
      <div className="mx-auto flex min-h-9 max-w-[1440px] items-center justify-center px-4 py-1.5 text-center text-[11.5px] tracking-[0.02em] sm:justify-between sm:px-8 lg:px-12">
        <p>Navidad en Vintage Love · 6 cuotas sin interés con Valor en el local, hasta el 24/12</p>
        <nav aria-label="Ayuda" className="hidden whitespace-nowrap md:block">
          <Link href="/info/faq" className="link-underline">Centro de ayuda</Link>
        </nav>
      </div>
    </div>
  );
}
