import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/shop/shop-view";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Vestidos, tops, jeans, blazers y accesorios de Vintage Love.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ShopView />
    </Suspense>
  );
}
