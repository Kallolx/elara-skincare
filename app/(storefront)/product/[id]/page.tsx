"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import ImageGallery from "@/components/ui/ImageGallery";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import ProductCard from "@/components/ui/ProductCard";
import SiteContainer from "@/components/SiteContainer";
import {
  IoChevronForwardOutline,
  IoHeartOutline,
  IoHeart,
  IoStar,
  IoStarHalf,
  IoStarOutline,
  IoBagOutline,
} from "react-icons/io5";
import { AiOutlineArrowRight } from "react-icons/ai";
import { useCart } from "@/context/CartContext";

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const unwrappedParams = use(params);
  const { products } = useStore();
  const product = products.find((p) => p.id === unwrappedParams.id);
  const { addItem } = useCart();

  if (!product) {
    notFound();
  }

  // Normalize sizes to always be objects { name, price }
  const sizes = (product.sizes || []).map((s: any) => 
    typeof s === 'string' ? { name: s, price: product.price } : s
  );

  const [selectedSize, setSelectedSize] = useState<any>(sizes[0] || { name: "", price: product.price });
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [showAllQA, setShowAllQA] = useState(false);

  // Helper to render stars
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i)
        stars.push(<IoStar key={i} className="text-yellow-500" />);
      else if (rating >= i - 0.5)
        stars.push(<IoStarHalf key={i} className="text-yellow-400" />);
      else
        stars.push(
          <IoStarOutline
            key={i}
            className="text-[var(--brand-primary)] opacity-20"
          />,
        );
    }
    return stars;
  };

  const handleAddToCart = () => {
    if (!product) return;
    setCartLoading(true);

    // Simulate network request for UX
    setTimeout(() => {
      addItem({
        id: product.id,
        name: `${product.name} ${selectedSize?.name ? `(${selectedSize.name})` : ""}`,
        price: selectedSize?.price || product.price,
        image: product.image,
        category: product.category,
      });
      setCartLoading(false);
    }, 600);
  };

  const displayedQA = showAllQA ? product.faq : product.faq?.slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--brand-background)] pb-20">
      <div className="max-w-[1440px] mx-auto px-6 pt-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-40 mb-8 md:mb-12">
          <Link href="/shop" className="hover:opacity-100 transition-opacity">
            Shop
          </Link>
          <IoChevronForwardOutline />
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:opacity-100 transition-opacity"
          >
            {product.category}
          </Link>
          <IoChevronForwardOutline />
          <span className="opacity-100">{product.name}</span>
        </nav>

        {/* Hero Section: Gallery + Details */}
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-24 mb-24">
          {/* Left: Image Gallery */}
          <div className="w-full lg:w-1/2">
            <ImageGallery
              images={product.images || [product.image]}
              productName={product.name}
            />
          </div>

          {/* Right: Product Details */}
          <div className="w-full lg:w-1/2 flex flex-col justify-start pt-2">
            {/* Meta */}
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-40 mb-2 block">
                {product.brand}
              </span>
              <h1
                className="text-4xl md:text-5xl font-extrabold text-[var(--brand-primary)] leading-[1.1] mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {product.name}
              </h1>

              <div className="flex items-center gap-4 text-sm font-bold">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-[var(--brand-primary)] opacity-40">
                  {product.rating} ({product.reviewsCount} reviews)
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div className="mb-4 flex items-center flex-wrap gap-4">
              <span className="text-3xl font-bold text-[var(--brand-primary)]">
                ${selectedSize?.price || product.price}
              </span>
              {product.originalPrice && (
                <div className="flex items-center gap-6">
                  <span className="text-xl font-bold text-[var(--brand-primary)] opacity-30 line-through">
                    ${Math.round((selectedSize?.price || product.price) * (product.originalPrice / product.price))}
                  </span>
                  <span className="bg-[#C1FF00] text-[#292118] text-[12px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg leading-none">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                </div>
              )}
              {product.offers && product.offers.map((offer, idx) => (
                <span
                  key={idx}
                  className="bg-[#C1FF00] text-[#292118] text-[10px] md:text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-lg leading-none"
                >
                  {offer}
                </span>
              ))}
            </div>

            <p className="text-base text-[var(--brand-secondary)] opacity-80 leading-relaxed mb-6">
              {product.briefDescription}
            </p>

            {/* Sizes */}
            {sizes.length > 0 && (
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-40">
                    Select Size
                  </span>
                  <span className="text-xs font-bold text-[var(--brand-primary)] hover:underline cursor-pointer">
                    Size Guide
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((size: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-2xl text-md font-medium transition-all border-2 flex flex-col items-start gap-1 ${
                        selectedSize?.name === size.name
                          ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white shadow-xl shadow-black/10 scale-105"
                          : "border-black/5 hover:border-black/20 text-[var(--brand-primary)] bg-white"
                      }`}
                    >
                      <span className="text-xs">{size.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4 mb-12">
              <button
                onClick={handleAddToCart}
                disabled={cartLoading}
                className="flex-1 flex items-center justify-center gap-3 bg-[var(--brand-primary)] text-[var(--brand-background)] h-16 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-black transition-colors disabled:opacity-70"
              >
                {cartLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <IoBagOutline className="text-xl" />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="w-16 h-16 flex items-center justify-center border-2 border-black/5 rounded-2xl text-2xl transition-colors hover:border-black/20 text-[var(--brand-primary)]"
              >
                {isWishlisted ? (
                  <IoHeart className="text-red-500" />
                ) : (
                  <IoHeartOutline />
                )}
              </button>
            </div>

            {/* Accordions */}
            <Accordion>
              <AccordionItem title="Description" defaultOpen={true}>
                {product.description}
              </AccordionItem>
              {product.ingredients && (
                <AccordionItem title="Ingredients" defaultOpen={true}>
                  {product.ingredients}
                </AccordionItem>
              )}
              {product.routine && product.routine.length > 0 && (
                <AccordionItem title="How to Use" defaultOpen={true}>
                  <div className="flex flex-col gap-3">
                    {product.routine.map((step, idx) => (
                      <p key={idx}>{step}</p>
                    ))}
                  </div>
                </AccordionItem>
              )}
            </Accordion>

            {/* Meta Tags/SKU */}
            <div className="mt-8 pt-8 border-t border-black/5 flex flex-col gap-2 text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)] opacity-40">
              <p>SKU: {product.sku}</p>
              <p>Category: {product.category}</p>
              <p>Tags: {product.tags.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Selling: Related Products */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <div className="mb-16 pt-16 border-t border-black/5">
          <SiteContainer>
            <div className="flex items-end justify-between mb-10">
              <h2
                className="text-3xl md:text-5xl font-extrabold text-[var(--brand-primary)]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Related Products
              </h2>
              <Link
                href="/shop"
                className="text-sm font-medium uppercase opacity-40 hover:opacity-100 transition-opacity hidden md:block"
              >
                Shop All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {product.relatedProducts.map((relId) => {
                const relProduct = products.find((p) => p.id === relId);
                if (!relProduct) return null;
                return (
                  <ProductCard
                    key={relProduct.id}
                    category={relProduct.category}
                    name={relProduct.name}
                    price={`$${relProduct.price}`}
                    rating={relProduct.rating}
                    code={relProduct.id}
                    image={relProduct.image}
                    description={relProduct.description}
                    offers={relProduct.offers}
                  />
                );
              })}
            </div>
          </SiteContainer>
        </div>
      )}

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="pt-16 border-t border-black/5">
          <SiteContainer>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
              <div>
                <h2
                  className="text-3xl md:text-5xl font-extrabold text-[var(--brand-primary)] mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Pure Feedback
                </h2>
                <p className="text-[var(--brand-secondary)] opacity-60">
                  Real results from real Elara users.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="flex justify-end gap-1 mb-1">
                    {renderStars(product.rating)}
                  </div>
                  <p className="text-xs font-medium uppercase tracking-widest opacity-40">
                    Based on {product.reviewsCount} reviews
                  </p>
                </div>
                <button className="px-8 py-4 bg-[var(--brand-primary)] text-[var(--brand-background)] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors">
                  Write a Review
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {product.reviews.map((review) => (
                <div
                  key={review.id}
                  className="p-8 md:p-10 bg-white border border-black/5 rounded-[2.5rem] flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg font-bold text-[var(--brand-primary)]">
                          {review.user}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-lg text-[var(--brand-secondary)] opacity-80 leading-relaxed italic">
                    "{review.comment}"
                  </p>
                </div>
              ))}
            </div>
          </SiteContainer>
        </div>
      )}

      {/* Q&A Section - 3 Item prioritized with Overlay */}
      {product.faq && product.faq.length > 0 && (
        <div className="py-16 pt-24">
          <SiteContainer>
            <div className="max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-5xl font-extrabold text-[var(--brand-primary)] mb-12 text-center"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Questions & Answers
              </h2>

              <div className="relative">
                <div
                  className={`flex flex-col gap-10 ${!showAllQA && product.faq.length > 3 ? "max-h-[500px] overflow-hidden" : ""}`}
                >
                  {displayedQA?.map((item, idx) => (
                    <div key={idx} className="group">
                      <div className="flex gap-4 mb-3">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-black/5 border border-black/5 flex items-center justify-center text-[11px] font-black text-[var(--brand-primary)]">
                          U
                        </div>
                        <h3 className="text-lg font-bold text-[var(--brand-primary)] pt-2">
                          {item.question}
                        </h3>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--brand-accent)] border border-[var(--brand-primary)]/10 flex items-center justify-center text-[11px] font-black text-[var(--brand-primary)] shadow-sm">
                          E
                        </div>
                        <p className="text-base text-[var(--brand-secondary)] opacity-70 leading-relaxed pt-2">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {!showAllQA && product.faq.length > 3 && (
                  <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--brand-background)] via-[var(--brand-background)]/80 to-transparent flex items-end justify-center pb-4 z-20">
                    <button
                      onClick={() => setShowAllQA(true)}
                      className="px-10 py-4 bg-[var(--brand-primary)] text-[var(--brand-background)] rounded-full text-xs font-medium uppercase tracking-[0.2em] transition-transform hover:scale-95 shadow-2xl border-2 border-white/10"
                    >
                      See All {product.faq.length} Questions
                    </button>
                  </div>
                )}
              </div>

              {/* Ask Question Input */}
              <div className="mt-10">
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Ask a question about this product..."
                    className="flex-1 bg-white border border-black/10 rounded-2xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm"
                  />
                  <button className="p-5 bg-[var(--brand-primary)] text-[var(--brand-background)] rounded-full text-xs font-medium uppercase tracking-[0.2em] hover:scale-95 transition-transform shadow-2xl border-2 border-white/10">
                    <AiOutlineArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </SiteContainer>
        </div>
      )}
    </div>
  );
}
