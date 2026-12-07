import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getProducts } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    { url: `${site.url}/shop`, priority: 0.9 },
    ...getProducts().map((p) => ({ url: `${site.url}/product/${p.slug}`, priority: 0.8 })),
  ];
}
