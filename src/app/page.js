import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryCards } from "@/components/home/CategoryCards";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { FlashSale } from "@/components/home/FlashSale";
import { CollectionBanners } from "@/components/home/CollectionBanners";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramGallery } from "@/components/home/InstagramGallery";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroBanner />
      <CategoryCards />
      <ProductCarousel title="Trending Now" />
      <FlashSale />
      <CollectionBanners />
      <ProductCarousel title="New Arrivals" subtitle="Fresh Drops" />
      <Testimonials />
      <InstagramGallery />
    </div>
  );
}
