"use client";

import Link from "next/link";
import CategoryCard from "./ui/CategoryCard";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

const categories = [
  {
    name: "Cleansers",
    image: "/categories/cleansers.png",
    href: "/shop?category=Cleansers",
  },
  {
    name: "Moisturizers",
    image: "/categories/moisturizers.png",
    href: "/shop?category=Moisturizers",
  },
  {
    name: "Serums",
    image: "/categories/serums.png",
    href: "/shop?category=Serums",
  },
  {
    name: "Sunscreen",
    image: "/categories/sunscreen.png",
    href: "/shop?category=Sunscreen",
  },
];

export default function CategoryCards() {
  const { setIsMenuOpen } = useCart();
  const [emblaRef] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  // Duplicate categories for a truly seamless loop on larger screens
  const doubledCategories = [...categories, ...categories];

  return (
    <section className="py-16 bg-[var(--brand-background)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-[var(--brand-primary)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Shop by Category
            </h2>
            <p className="mt-2 text-[var(--brand-secondary)] opacity-80 max-w-md">
              Find the perfect routine for your skin type with our collections.
            </p>
          </div>
          <button
            onClick={() => setIsMenuOpen(true)}
            className="hidden md:block text-sm font-semibold text-[var(--brand-primary)] hover:underline underline-offset-4 cursor-pointer"
          >
            View All Categories
          </button>
        </div>

        <div className="relative">
          {/* Edge Overlays */}
          <div className="absolute top-0 bottom-0 left-0 w-12 z-10 bg-gradient-to-r from-[var(--brand-background)] to-transparent pointer-events-none hidden md:block" />
          <div className="absolute top-0 bottom-0 right-0 w-12 z-10 bg-gradient-to-l from-[var(--brand-background)] to-transparent pointer-events-none hidden md:block" />

          <div className="embla overflow-hidden px-4 md:px-0" ref={emblaRef}>
            <div className="embla__container flex -ml-6 md:-ml-10">
              {doubledCategories.map((category, idx) => (
                <div
                  key={`${category.name}-${idx}`}
                  className="embla__slide flex-[0_0_280px] md:flex-[0_0_340px] min-w-0 pl-6 md:pl-10"
                >
                  <CategoryCard
                    name={category.name}
                    image={category.image}
                    href={category.href}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 md:hidden text-center">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline underline-offset-4 cursor-pointer"
          >
            View All Categories
          </button>
        </div>
      </div>
    </section>
  );
}
