"use client";

import useEmblaCarousel from "embla-carousel-react";
import ProductCard from "./ui/ProductCard";
import SiteContainer from "./SiteContainer";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

interface TopProduct {
  category: string;
  name: string;
  price: string;
  rating: number;
  code: string;
  image: string;
}

// removed static mapping

export default function TopSelling() {
  const { products } = useStore();
  
  const topProducts: TopProduct[] = products
    .filter(p => p.isBestSeller)
    .map(p => ({
      category: p.category,
      name: p.name,
      price: `$${p.price}.00`,
      rating: p.rating,
      code: p.id,
      image: p.image
    }));

  const [emblaRef] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  // Duplicate products for a truly seamless loop on larger screens
  const doubledProducts = [...topProducts, ...topProducts];

  return (
    <section className="py-10 overflow-hidden">
      <SiteContainer>
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 mb-4 block">
              Best Sellers
            </span>
            <h2
              className="text-3xl md:text-5xl font-bold text-[var(--brand-primary)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Top Selling Products
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden md:block text-sm font-semibold text-[var(--brand-primary)] hover:underline underline-offset-4"
          >
            See All Products
          </Link>
        </div>

        <div className="relative">
          {/* Edge Overlays */}
          <div className="absolute top-0 bottom-0 left-0 w-16 z-10 bg-gradient-to-r from-[var(--brand-background)] pointer-events-none hidden md:block" />
          <div className="absolute top-0 bottom-0 right-0 w-16 z-10 bg-gradient-to-l from-[var(--brand-background)] pointer-events-none hidden md:block" />

          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex -ml-4 md:-ml-8">
              {doubledProducts.map((product, idx) => (
                <div
                  key={`${product.code}-${idx}`}
                  className="embla__slide flex-[0_0_320px] md:flex-[0_0_400px] min-w-0 pl-4 md:pl-8"
                >
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
