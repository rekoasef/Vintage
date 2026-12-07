# Vintage Love — demo de tienda con pedidos por WhatsApp

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Zustand · Zod.

```bash
npm install
npm run dev
npm run build && npm run test:e2e
```

| Qué | Dónde |
|---|---|
| Nombre, WhatsApp, redes, menú | `src/config/site.ts` |
| Catálogo y categorías | `src/lib/products.ts` |
| Mensaje de WhatsApp | `src/lib/whatsapp.ts` |
| Colores y rayas | `src/app/globals.css` |
| Promos del local | `src/components/layout/announcement-bar.tsx`, `src/components/home/store.tsx` |

## Pendiente antes de publicar
- WhatsApp y redes reales de la tienda.
- Precios, talles, colores y descripciones reales (hoy son de ejemplo).
- Quitar las promos de diciembre cuando venzan.
- Quitar `robots: noindex` en `src/app/layout.tsx`.
- Panel de carga de productos (no incluido en la demo).
