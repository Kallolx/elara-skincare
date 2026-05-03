import Hero from "@/components/Hero";
import CategoryCards from "@/components/CategoryCards";
import FeaturedProducts from "@/components/FeaturedProducts";
import GifBanner from "@/components/GifBanner";
import PromotionalSection from "@/components/PromotionalSection";
import TopSelling from "@/components/TopSelling";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <main className="w-full">
        <Hero />
        <CategoryCards />
        <GifBanner />
        <FeaturedProducts />
        <PromotionalSection />
        <TopSelling />
      </main>
    </div>
  );
}
