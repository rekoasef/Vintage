const brands = ["Falak", "Desidrata", "Cher"];
const lines = ["Línea mujer +20", "Línea mujer +40", "Línea unisex"];

export function Brands() {
  return (
    <section aria-labelledby="brands-title" className="mx-auto max-w-[1440px] px-4 py-16 text-center sm:px-8 lg:py-20">
      <h2 id="brands-title" className="font-script text-[clamp(2.5rem,5vw,3.75rem)] leading-tight text-espresso">
        Marcas destacadas
      </h2>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-16 gap-y-4 font-serif text-2xl tracking-[0.2em] uppercase">
        {brands.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className="label mt-12 text-muted">Moda para todas</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-3">
        {lines.map((l) => (
          <li key={l} className="border border-line bg-sand px-5 py-2.5 text-[13px]">
            {l}
          </li>
        ))}
      </ul>
    </section>
  );
}
