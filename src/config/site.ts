/**
 * Central store configuration. Change the brand name, WhatsApp number or
 * social links here and they propagate across the whole storefront.
 */
export const site = {
  name: "Vintage Love",
  shortName: "Vintage Love",
  tagline: "La ocasión sos vos.",
  description: "Moda para cada momento, cada plan y cada versión de vos. Armá tu pedido y envialo por WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es-AR",
  currency: "ARS",
  /** PENDIENTE: reemplazar por el WhatsApp de la tienda (formato internacional, solo dígitos). */
  whatsappNumber: "5493471343991",
  whatsappDisplay: "+54 9 3471 343991",
  whatsappGreeting: "¡Hola Vintage Love! Quisiera hacer una consulta.",
  /** Completar con las URLs reales. Vacío = el ícono no es un enlace. */
  social: {
    instagram: "",
    facebook: "",
    pinterest: "",
    tiktok: "",
  },
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string; description?: string }[] };

export const mainNav: NavItem[] = [
  { label: "Novedades", href: "/shop?filter=new" },
  {
    label: "Tienda",
    href: "/shop",
    children: [
      { label: "Ver todo", href: "/shop" },
      { label: "Vestidos", href: "/shop?category=dresses" },
      { label: "Tops y remeras", href: "/shop?category=tops" },
      { label: "Jeans y pantalones", href: "/shop?category=bottoms" },
      { label: "Blazers y conjuntos", href: "/shop?category=blazers" },
      { label: "Accesorios", href: "/shop?category=accessories" },
    ],
  },
  {
    label: "Colecciones",
    href: "/shop",
    children: [
      { label: "Look Festivo", href: "/shop?collection=festivo", description: "Para Navidad y Año Nuevo." },
      { label: "Tendencias", href: "/shop?collection=tendencias", description: "Rayado a full." },
      { label: "Básicos", href: "/shop?collection=basicos", description: "Los que combinan con todo." },
      { label: "Accesorios", href: "/shop?collection=accesorios", description: "El detalle que cierra el look." },
    ],
  },
  { label: "Vestidos", href: "/shop?category=dresses" },
  { label: "Tops", href: "/shop?category=tops" },
  { label: "Pantalones", href: "/shop?category=bottoms" },
];

export const footerNav = {
  Tienda: [
    { label: "Novedades", href: "/shop?filter=new" },
    { label: "Vestidos", href: "/shop?category=dresses" },
    { label: "Tops", href: "/shop?category=tops" },
    { label: "Pantalones", href: "/shop?category=bottoms" },
    { label: "Accesorios", href: "/shop?category=accessories" },
  ],
  Ayuda: [
    { label: "Cambios", href: "/info/returns" },
    { label: "Envíos", href: "/info/shipping" },
    { label: "Guía de talles", href: "/info/size-guide" },
    { label: "Preguntas frecuentes", href: "/info/faq" },
    { label: "Contacto", href: "/info/contact" },
  ],
  Nosotros: [{ label: "Somos Vintage Love", href: "/info/our-story" }],
  Legales: [
    { label: "Términos y condiciones", href: "/info/terms" },
    { label: "Política de privacidad", href: "/info/privacy" },
  ],
} as const;
