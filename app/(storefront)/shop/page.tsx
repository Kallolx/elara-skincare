"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import GifBanner from "@/components/GifBanner";
import ProductCard from "@/components/ui/ProductCard";
import { Product } from "@/lib/data";
import { useStore } from "@/context/StoreContext";
import {
  IoSearchOutline,
  IoCloseOutline,
  IoChevronDownOutline,
  IoFilterOutline,
  IoSparklesOutline,
  IoWaterOutline,
  IoSunnyOutline,
  IoLeafOutline,
  IoHeartOutline,
  IoColorWandOutline,
  IoShieldCheckmarkOutline,
  IoEllipsisHorizontal,
} from "react-icons/io5";
import Image from "next/image";

const iconMap: Record<string, React.JSX.Element> = {
  "Foam Cleansers": <IoSparklesOutline />,
  "Oil Cleansers": <IoWaterOutline />,
  "Micellar Water": <IoColorWandOutline />,
  "Day Creams": <IoSunnyOutline />,
  "Night Creams": <IoHeartOutline />,
  "Face Oils": <IoLeafOutline />,
  "Vitamin C": <IoSunnyOutline />,
  Retinol: <IoShieldCheckmarkOutline />,
  "Hyaluronic Acid": <IoWaterOutline />,
  "Mineral Sunscreen": <IoShieldCheckmarkOutline />,
  "Chemical Sunscreen": <IoSunnyOutline />,
  Acne: <IoShieldCheckmarkOutline />,
  Brightening: <IoSparklesOutline />,
};

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Top Rated", value: "rating" },
];

export default function ShopPage() {
  const searchParams = useSearchParams();
  const { products, settings } = useStore();

  const categories = settings?.categories || [];

  const initialCategory = searchParams.get("category") || "All";
  const initialSubcategory = searchParams.get("subcategory");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    initialSubcategory,
  );
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    initialCategory !== "All" ? initialCategory : null,
  );
  const [priceRange, setPriceRange] = useState(100);
  const [sortBy, setSortBy] = useState("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== "All") params.set("category", selectedCategory);
    if (selectedSubcategory) params.set("subcategory", selectedSubcategory);
    const queryString = params.toString();
    const newUrl = `/shop${queryString ? `?${queryString}` : ""}`;
    window.history.replaceState(null, "", newUrl);
  }, [selectedCategory, selectedSubcategory]);

  const toggleCategory = (name: string) => {
    setSelectedCategory(name);
    setSelectedSubcategory(null);
    setExpandedCategory(expandedCategory === name ? null : name);
  };

  const handleSubcategoryClick = (catName: string, subName: string) => {
    setSelectedCategory(catName);
    setSelectedSubcategory(subName);
    setIsFilterOpen(false);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
      if (selectedSubcategory) {
        result = result.filter((p) => p.subcategory === selectedSubcategory);
      }
    }

    result = result.filter((p) => p.price <= priceRange);

    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    priceRange,
    sortBy,
    products,
  ]);

  const currentSortLabel = sortOptions.find(
    (opt) => opt.value === sortBy,
  )?.label;

  return (
    <div className="min-h-screen bg-[var(--brand-background)] pb-10">
      <GifBanner
        src="/vids/banner.gif"
        height="h-24 md:h-32"
        containerClassName="max-w-[1440px]"
      />

      <div className="max-w-[1440px] mx-auto px-6 mb-12 mt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1
              className="text-5xl md:text-6xl font-extrabold text-[var(--brand-primary)] leading-[0.9]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              The Collection
            </h1>
            <p className="text-sm md:text-base text-[var(--brand-secondary)] opacity-60 mt-3">
              Discover your perfect ritual from our curated range.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="relative w-72 group">
              <IoSearchOutline className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-[var(--brand-primary)] opacity-30 group-focus-within:opacity-100 transition-opacity" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-black/5 rounded-2xl py-3.5 pl-14 pr-6 text-sm outline-none shadow-sm"
              />
            </div>
            <div className="relative" ref={sortRef}>
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center gap-3 px-6 py-3.5 bg-white border border-black/5 rounded-2xl text-sm font-bold shadow-sm transition-all"
              >
                <span className="opacity-40">Sort:</span>
                <span>{currentSortLabel}</span>
                <IoChevronDownOutline
                  className={`transition-transform duration-500 ${isSortOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`absolute right-0 mt-2 w-56 bg-white border border-black/5 rounded-2xl p-2 z-[100] transition-all duration-300 origin-top-right ${isSortOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}
              >
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSortBy(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors ${sortBy === opt.value ? "bg-[var(--brand-primary)] text-white" : "hover:bg-black/5 text-[var(--brand-primary)]"}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-8">
          <div
            className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] lg:hidden transition-opacity duration-500 ${isFilterOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            onClick={() => setIsFilterOpen(false)}
          />

          <aside
            className={`fixed top-0 left-0 h-full w-[85vw] max-w-sm bg-white z-[201] p-6 overflow-y-auto transition-transform duration-500 lg:relative lg:block lg:z-0 lg:w-72 lg:h-auto lg:p-0 lg:bg-transparent lg:translate-x-0 ${isFilterOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="flex items-center justify-between lg:hidden mb-6 text-[var(--brand-primary)]">
              <span className="font-bold text-xl">Filters</span>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center"
              >
                <IoCloseOutline size={20} />
              </button>
            </div>

            {/* Price Filter - Restored Original Style */}
            <div className="mb-6 bg-black/[0.03] p-5 rounded-[2rem] border border-black/5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-40">
                  Price Range
                </h3>
                <span className="text-sm font-bold text-[var(--brand-primary)]">
                  ${priceRange}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-[var(--brand-primary)] cursor-pointer appearance-none bg-black/10 h-1 rounded-full"
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold opacity-30 uppercase tracking-tighter">
                <span>$0</span>
                <span>$100</span>
              </div>
            </div>

            {/* Category Filter - Restored Original Style */}
            <div className="mb-8">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-40 mb-4 px-2">
                Categories
              </h3>
              <div className="flex flex-col gap-2">
                <div
                  className={`flex flex-col rounded-xl transition-all duration-500 hover:bg-black/[0.02]`}
                >
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedSubcategory(null);
                      setExpandedCategory(null);
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all ${selectedCategory === "All" ? "bg-[var(--brand-primary)] text-white" : "text-[var(--brand-primary)]"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden bg-black/5 flex-shrink-0">
                        <Image
                          src="/categories/serums.png"
                          alt="All"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="text-base md:text-lg font-medium">
                        All Products
                      </span>
                    </div>
                    <span
                      className={`text-[9px] font-bold bg-white rounded-full px-2 py-1 transition-colors ${selectedCategory === "All" ? "text-[var(--brand-primary)]" : "text-[var(--brand-primary)] opacity-60"}`}
                    >
                      {products.length}
                    </span>
                  </button>
                </div>

                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.name;
                  const isExpanded = expandedCategory === cat.name;
                  const totalCount = products.filter(
                    (p) => p.category === cat.name,
                  ).length;

                  return (
                    <div
                      key={cat.id}
                      className={`flex flex-col rounded-xl transition-all duration-500 ${isExpanded ? "bg-black/[0.03] pb-3" : "hover:bg-black/[0.02]"}`}
                    >
                      <button
                        onClick={() => toggleCategory(cat.name)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all ${isSelected ? "bg-[var(--brand-primary)] text-white" : "text-[var(--brand-primary)]"}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden bg-black/5 flex-shrink-0">
                            <Image
                              src={cat.image}
                              alt={cat.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className="text-base md:text-lg font-medium">
                            {cat.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[9px] font-bold bg-white rounded-full px-2 py-1 transition-colors ${isSelected ? "text-[var(--brand-primary)]" : "text-[var(--brand-primary)] opacity-60"}`}
                          >
                            {totalCount}
                          </span>
                          <IoChevronDownOutline
                            size={14}
                            className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </div>
                      </button>

                      {(cat.subcategories || []).length > 0 && isExpanded && (
                        <div className="flex flex-col gap-1 px-3 pt-2">
                          {cat.subcategories.map((sub: any, subIdx: number) => {
                            const subName =
                              typeof sub === "string" ? sub : sub.name;
                            const subCount = products.filter(
                              (p) => p.subcategory === subName,
                            ).length;
                            const isSubSelected =
                              selectedSubcategory === subName;
                            return (
                              <button
                                key={typeof sub === "string" ? subIdx : sub.id}
                                onClick={() =>
                                  handleSubcategoryClick(cat.name, subName)
                                }
                                className={`flex items-center justify-between py-2 px-3 rounded-md transition-all ${isSubSelected ? "bg-white text-[var(--brand-primary)]" : "opacity-40 hover:opacity-100 hover:bg-black/5"}`}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-base">
                                    {iconMap[subName] || (
                                      <IoEllipsisHorizontal />
                                    )}
                                  </span>
                                  <span className="text-sm font-bold">
                                    {subName}
                                  </span>
                                </div>
                                <span
                                  className={`text-[9px] font-bold ${isSubSelected ? "text-[var(--brand-primary)]" : "text-[var(--brand-primary)] opacity-40"}`}
                                >
                                  {subCount}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                {selectedCategory !== "All" && (
                  <div className="flex items-center gap-2 bg-[var(--brand-primary)] text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    <span>{selectedCategory}</span>
                    <button
                      onClick={() => {
                        setSelectedCategory("All");
                        setSelectedSubcategory(null);
                      }}
                    >
                      <IoCloseOutline size={14} />
                    </button>
                  </div>
                )}
                {selectedSubcategory && (
                  <div className="flex items-center gap-2 bg-white text-[var(--brand-primary)] px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border border-black/5 shadow-sm">
                    <span>{selectedSubcategory}</span>
                    <button onClick={() => setSelectedSubcategory(null)}>
                      <IoCloseOutline size={14} />
                    </button>
                  </div>
                )}
              </div>
              <span className="text-sm font-bold text-[var(--brand-primary)] opacity-30">
                Showing {filteredProducts.length} results
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  category={product.category}
                  name={product.name}
                  price={`$${product.price}`}
                  rating={product.rating}
                  code={product.id}
                  image={product.image}
                  description={product.description}
                />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="py-24 text-center bg-black/[0.02] rounded-[2rem] border border-dashed border-black/10">
                <h2 className="text-2xl font-bold opacity-20">
                  No products found
                </h2>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedSubcategory(null);
                    setSearchQuery("");
                    setPriceRange(100);
                  }}
                  className="mt-4 px-8 py-3 bg-[var(--brand-primary)] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
