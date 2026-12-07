import type { Metadata } from "next";
import { WishlistView } from "@/components/product/wishlist-view";

export const metadata: Metadata = { title: "Favoritos", robots: { index: false } };

export default function WishlistPage() {
  return <WishlistView />;
}
