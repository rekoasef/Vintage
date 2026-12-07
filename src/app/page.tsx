import { Hero } from "@/components/home/hero";
import { CategoryRow } from "@/components/home/category-row";
import { NewArrivals } from "@/components/home/new-arrivals";
import { Campaigns } from "@/components/home/campaigns";
import { Brands } from "@/components/home/brands";
import { Store } from "@/components/home/store";
import { SocialGallery } from "@/components/home/social-gallery";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryRow />
      <NewArrivals />
      <Campaigns />
      <Brands />
      <Store />
      <SocialGallery />
    </>
  );
}
