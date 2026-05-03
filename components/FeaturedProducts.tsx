"use client";

import ProductCard from "./ui/ProductCard";
import SiteContainer from "./SiteContainer";
import { useStore } from "@/context/StoreContext";

// removed hardcoded import and IDs

interface FeaturedProduct {
  category: string;
  name: string;
  price: string;
  rating: number;
  code: string;
  image: string;
  isBig: boolean;
  description: string;
  features?: string[];
  images?: string[];
}

export default function FeaturedProducts() {
  const { products, settings, isLoaded } = useStore();

  if (!isLoaded) return null;

  const featuredProducts: FeaturedProduct[] = (settings.featuredProductIds.map((id, index) => {
    const p = products.find(product => product.id === id);
    if (!p) return null;
    return {
      category: p.category,
      name: p.name,
      price: `$${p.price}.00`,
      rating: p.rating,
      code: p.id,
      image: p.image,
      isBig: index === 0,
      description: p.description,
      features: (p as any).features || [],
      images: p.images
    };
  }).filter(p => p !== null) as FeaturedProduct[]);

  return (
    <section className="py-10 bg-[#FDFBF7]">
      <SiteContainer>
        <div className="mb-12">
          <h2
            className="text-3xl md:text-5xl font-bold text-[var(--brand-primary)] mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {settings.promoTitle || "Quietly Essential"}
          </h2>
          <p className="text-[var(--brand-secondary)] opacity-70 max-w-xl">
            {settings.promoSubtitle || "Our signature collection of daily must-haves, formulated with precision to deliver results without the noise."}
          </p>
        </div>

        {featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Big Product - spans 2 columns on large screens */}
            <div className="lg:col-span-2">
              <ProductCard {...featuredProducts[0]} />
            </div>

            {/* Small Products */}
            {featuredProducts.slice(1).map((product, index) => (
              <div key={index} className="col-span-1">
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        )}
      </SiteContainer>
    </section>
  );
}
