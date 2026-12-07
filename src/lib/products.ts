/**
 * Catálogo de demostración de Vintage Love. Las fotos son de la tienda; los
 * precios, talles, colores y descripciones son de EJEMPLO.
 * Para conectar un backend, reimplementar `getProducts` / `getProductBySlug`.
 */

export type CategorySlug = "dresses" | "tops" | "bottoms" | "blazers" | "accessories";
export type CollectionSlug = "festivo" | "tendencias" | "basicos" | "accesorios";

export type ProductColor = {
  /** Display name in the storefront */
  name: string;
  /** Name used in the WhatsApp order message */
  es: string;
  hex: string;
};

export type ProductImage = { src: string; alt: string; position?: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  collections: CollectionSlug[];
  description: string;
  details: string[];
  price: number;
  /** Original price when on sale */
  compareAtPrice?: number;
  currency: "ARS";
  images: ProductImage[];
  sizes: string[];
  colors: ProductColor[];
  inStock: boolean;
  featured: boolean;
  isNew: boolean;
  onSale: boolean;
  /** Sort key for "newest" (higher = newer) */
  addedAt: number;
};

export const categories: { slug: CategorySlug; label: string; shortLabel: string; image: ProductImage }[] = [
  { slug: "dresses", label: "Vestidos", shortLabel: "Vestidos", image: { src: "/images/products/vestido-rojo.jpg", alt: "Vestido largo rojo", position: "50% 25%" } },
  { slug: "tops", label: "Tops y remeras", shortLabel: "Tops", image: { src: "/images/products/top-bordado.jpg", alt: "Tops bordados", position: "50% 55%" } },
  { slug: "bottoms", label: "Jeans y pantalones", shortLabel: "Pantalones", image: { src: "/images/products/jean-wide.jpg", alt: "Jean wide leg", position: "50% 30%" } },
  { slug: "blazers", label: "Blazers y conjuntos", shortLabel: "Blazers", image: { src: "/images/products/blazer-falak.jpg", alt: "Blazer Falak", position: "40% 55%" } },
  { slug: "accessories", label: "Accesorios", shortLabel: "Accesorios", image: { src: "/images/products/collar-sol-piedras.jpg", alt: "Collares con dije de sol", position: "50% 60%" } },
];

export const collections: Record<CollectionSlug, { title: string; subtitle: string }> = {
  festivo: { title: "Look Festivo", subtitle: "Para Navidad y Año Nuevo." },
  tendencias: { title: "Tendencias", subtitle: "Rayado a full." },
  basicos: { title: "Básicos", subtitle: "Los que combinan con todo." },
  accesorios: { title: "Accesorios", subtitle: "El detalle que cierra el look." },
};

const C = {
  white: { name: "Blanco", es: "Blanco", hex: "#F7F4EF" },
  black: { name: "Negro", es: "Negro", hex: "#1E1B19" },
  grey: { name: "Gris carbón", es: "Gris carbón", hex: "#3C3C3E" },
  brown: { name: "Chocolate", es: "Chocolate", hex: "#6B4436" },
  red: { name: "Rojo", es: "Rojo", hex: "#C8161D" },
  navy: { name: "Azul marino", es: "Azul marino", hex: "#1F2A44" },
  denim: { name: "Denim", es: "Denim", hex: "#5B7391" },
  lightDenim: { name: "Denim claro", es: "Denim claro", hex: "#A9BACB" },
  camel: { name: "Camel", es: "Camel", hex: "#A8602F" },
  beige: { name: "Beige rayado", es: "Beige rayado", hex: "#C9AE92" },
  green: { name: "Verde oliva", es: "Verde oliva", hex: "#6C7340" },
  coral: { name: "Coral", es: "Coral", hex: "#D9776B" },
  amber: { name: "Ámbar", es: "Ámbar", hex: "#A8662F" },
  blackGold: { name: "Negro y dorado", es: "Negro y dorado", hex: "#2A2420" },
} satisfies Record<string, ProductColor>;

const APPAREL = ["S", "M", "L"];
const JEANS = ["36", "38", "40", "42", "44"];
export const ONE_SIZE = "Único";

const img = (file: string, alt: string, position?: string): ProductImage => ({ src: `/images/products/${file}.jpg`, alt, position });

const raw: Omit<Product, "id" | "currency" | "inStock" | "onSale">[] = [
  {
    slug: "blazer-falak",
    name: "Blazer Falak",
    category: "blazers",
    collections: ["basicos"],
    description: "Blazer corto sin solapas, de líneas limpias. Va con jean de día y con sastrero de noche.",
    details: ["Marca Falak", "Cuello redondo", "Bolsillos delanteros"],
    price: 89000,
    images: [img("blazer-falak", "Blazer Falak gris carbón en perchero", "40% 55%"), img("blazer-falak-detalle", "Detalle del blazer Falak", "50% 50%")],
    sizes: APPAREL,
    colors: [C.grey],
    featured: true,
    isNew: true,
    addedAt: 14,
  },
  {
    slug: "conjunto-sastrero-blanco",
    name: "Conjunto de Lino Blanco",
    category: "blazers",
    collections: ["festivo"],
    description: "Blazer y pantalón blancos al tono, livianos y frescos. El look para Año Nuevo.",
    details: ["Conjunto de dos piezas", "Blazer de un botón", "Pantalón recto de tiro alto"],
    price: 129000,
    images: [img("conjunto-lino", "Blazer y pantalón blancos colgados", "50% 55%")],
    sizes: APPAREL,
    colors: [C.white],
    featured: true,
    isNew: true,
    addedAt: 13,
  },
  {
    slug: "vestido-largo-rojo",
    name: "Vestido Largo Rojo",
    category: "dresses",
    collections: ["festivo"],
    description: "Vestido largo de gasa con escote cruzado y cintura marcada. Para que la ocasión seas vos.",
    details: ["Gasa con caída", "Escote en V", "Largo hasta el piso"],
    price: 145000,
    images: [img("vestido-rojo", "Vestido largo rojo", "50% 20%")],
    sizes: APPAREL,
    colors: [C.red],
    featured: true,
    isNew: true,
    addedAt: 12,
  },
  {
    slug: "top-bordado-festivo",
    name: "Top Bordado Festivo",
    category: "tops",
    collections: ["festivo"],
    description: "Top de breteles finos con bordado de mostacillas y volado. Brilla sin esfuerzo.",
    details: ["Bordado de mostacillas", "Breteles regulables", "Volado bajo el busto"],
    price: 59000,
    images: [img("top-bordado", "Tops bordados en chocolate, blanco y negro", "50% 55%"), img("top-bordado-modelo", "Top bordado blanco puesto", "50% 30%")],
    sizes: APPAREL,
    colors: [C.white, C.black, C.brown],
    featured: true,
    isNew: true,
    addedAt: 11,
  },
  {
    slug: "jean-bordado-claro",
    name: "Jean Wide Leg Estampado",
    category: "bottoms",
    collections: ["festivo"],
    description: "Jean claro de pierna amplia con estampa tono sobre tono.",
    details: ["Tiro alto", "Pierna amplia", "Denim estampado"],
    price: 82000,
    images: [img("jean-bordado", "Jean claro estampado con top bordado", "50% 50%")],
    sizes: JEANS,
    colors: [C.lightDenim],
    featured: false,
    isNew: true,
    addedAt: 10,
  },
  {
    slug: "jean-wide-leg",
    name: "Jean Wide Leg Gastado",
    category: "bottoms",
    collections: ["basicos"],
    description: "Jean extra amplio con lavado gastado, costuras al frente y ruedo desflecado.",
    details: ["Tiro medio", "Pierna extra amplia", "Ruedo desflecado"],
    price: 79000,
    images: [img("jean-wide", "Jean wide leg con cinturón", "50% 30%")],
    sizes: JEANS,
    colors: [C.denim],
    featured: false,
    isNew: false,
    addedAt: 9,
  },
  {
    slug: "pantalon-rayado",
    name: "Pantalón Rayado Naïf",
    category: "bottoms",
    collections: ["tendencias"],
    description: "Pantalón a rayas anchas con cinturón fino. La prenda que arma el look sola.",
    details: ["Marca Naïf", "Incluye cinturón", "Rayas verticales"],
    price: 72000,
    images: [img("pantalon-rayado", "Pantalón rayado beige y marrón", "50% 35%"), img("pantalon-rayado-mono", "Pantalón rayado con moños", "60% 55%")],
    sizes: JEANS,
    colors: [C.beige],
    featured: false,
    isNew: true,
    addedAt: 8,
  },
  {
    slug: "remera-rayada",
    name: "Remera Rayada Siddharta",
    category: "tops",
    collections: ["tendencias", "basicos"],
    description: "Remera a rayas con cuello rojo en contraste.",
    details: ["Marca Siddharta", "Cuello en contraste", "Manga corta"],
    price: 32000,
    images: [img("remera-rayada", "Remeras a rayas azul y rosa con cuello rojo", "45% 50%")],
    sizes: APPAREL,
    colors: [C.navy, C.red],
    featured: false,
    isNew: true,
    addedAt: 7,
  },
  {
    slug: "musculosa-satinada",
    name: "Musculosa Satinada",
    category: "tops",
    collections: ["basicos"],
    description: "Básico satinado para usar solo o debajo de un blazer.",
    details: ["Terminación satinada", "Escote redondo"],
    price: 28000,
    images: [img("musculosa-satin", "Musculosas satinadas en perchero", "35% 50%")],
    sizes: APPAREL,
    colors: [C.grey, C.brown, C.white],
    featured: false,
    isNew: false,
    addedAt: 6,
  },
  {
    slug: "chaleco-bordado",
    name: "Chaleco Bordado",
    category: "blazers",
    collections: ["tendencias"],
    description: "Chaleco símil gamuza con bordado artesanal en contraste.",
    details: ["Símil gamuza", "Bordado al frente", "Sin cierre"],
    price: 68000,
    images: [img("chaleco-bordado", "Chaleco camel bordado", "50% 50%")],
    sizes: APPAREL,
    colors: [C.camel],
    featured: false,
    isNew: false,
    addedAt: 5,
  },
  {
    slug: "collar-sol-piedras",
    name: "Collar Sol de Piedras",
    category: "accessories",
    collections: ["accesorios"],
    description: "Collar de piedras con dije de sol dorado.",
    details: ["Dije de sol", "Cuentas de piedra"],
    price: 24000,
    images: [img("collar-sol-piedras", "Collares con dije de sol en verde y coral", "50% 60%")],
    sizes: [ONE_SIZE],
    colors: [C.green, C.coral],
    featured: false,
    isNew: false,
    addedAt: 4,
  },
  {
    slug: "collar-sol-ambar",
    name: "Collar Sol Ámbar",
    category: "accessories",
    collections: ["accesorios"],
    description: "Cuentas color ámbar con dije de sol en espiral.",
    details: ["Dije de sol en espiral", "Cuentas color ámbar"],
    price: 22000,
    images: [img("collar-sol-ambar", "Collar ámbar con dije de sol puesto", "50% 60%")],
    sizes: [ONE_SIZE],
    colors: [C.amber],
    featured: false,
    isNew: false,
    addedAt: 3,
  },
  {
    slug: "aros-gota",
    name: "Aros Gota",
    category: "accessories",
    collections: ["accesorios", "festivo"],
    description: "Aros con eslabón dorado y gota negra mate.",
    details: ["Eslabón dorado", "Gota negra mate"],
    price: 15000,
    images: [img("aros-gota", "Par de aros gota negros y dorados", "50% 50%"), img("aros-gota-puesto", "Aro gota puesto", "60% 50%")],
    sizes: [ONE_SIZE],
    colors: [C.blackGold],
    featured: false,
    isNew: false,
    addedAt: 2,
  },
  {
    slug: "cartera-corazon",
    name: "Cartera Corazón",
    category: "accessories",
    collections: ["accesorios", "tendencias"],
    description: "Cartera con forma de corazón, con asa y correa cruzada.",
    details: ["Asa superior", "Correa desmontable"],
    price: 54000,
    images: [img("cartera-corazon", "Cartera roja con forma de corazón", "50% 50%")],
    sizes: [ONE_SIZE],
    colors: [C.red],
    featured: false,
    isNew: false,
    addedAt: 1,
  },
];

export const products: Product[] = raw.map((p, i) => ({
  ...p,
  id: `VL-${String(i + 1).padStart(3, "0")}`,
  currency: "ARS",
  inStock: true,
  onSale: typeof p.compareAtPrice === "number" && p.compareAtPrice > p.price,
}));

export function getProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getNewArrivals(limit = 4): Product[] {
  return products.filter((p) => p.featured && p.isNew).sort((a, b) => b.addedAt - a.addedAt).slice(0, limit);
}

export function getRelated(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter((p) => p.id !== product.id && p.category === product.category);
  const sharedCollection = products.filter(
    (p) => p.id !== product.id && p.category !== product.category && p.collections.some((c) => product.collections.includes(c)),
  );
  return [...sameCategory, ...sharedCollection].slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = normalize(query);
  if (!q) return [];
  const terms = q.split(/\s+/);
  return products.filter((p) => {
    const categoryLabel = categories.find((c) => c.slug === p.category)?.label ?? "";
    const haystack = normalize(`${p.name} ${categoryLabel} ${p.description} ${p.colors.map((c) => c.name).join(" ")}`);
    return terms.every((t) => haystack.includes(t));
  });
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

export const allColors: ProductColor[] = Array.from(
  new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values(),
);

export const allSizes = [...APPAREL, ...JEANS, ONE_SIZE];
