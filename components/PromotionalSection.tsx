"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IoArrowForward,
  IoLeafOutline,
  IoShieldCheckmarkOutline,
  IoWaterOutline,
  IoCartOutline,
} from "react-icons/io5";
import SiteContainer from "./SiteContainer";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";

const iconMap = {
  IoLeafOutline,
  IoShieldCheckmarkOutline,
  IoWaterOutline,
};

export default function PromotionalSection() {
  const { addItem } = useCart();
  const { settings, products, isLoaded } = useStore();

  if (!isLoaded) return null;

  const product = products.find((p) => p.id === settings.promoProductId);
  if (!product) return null;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  };

  return (
    <section className="py-16 overflow-hidden">
      <SiteContainer>
        <div className="flex flex-col border border-black/20 rounded-xl lg:flex-row items-stretch min-h-[480px]">
          {/* Image Side */}
          <div className="lg:w-1/2 relative overflow-hidden rounded-xl lg:rounded-r-none">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Text Side */}
          <div className="lg:w-1/2 flex flex-col justify-center p-8 md:p-12 bg-gray-50 rounded-xl lg:rounded-l-none">
            <div className="max-w-md">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 mb-4 block">
                Signature Edition
              </span>

              <h2
                className="text-3xl md:text-4xl font-bold mb-2 leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {product.name}
              </h2>

              <p className="text-md text-[var(--brand-secondary)] opacity-60 mb-10 leading-relaxed">
                {product.briefDescription}
              </p>

              <div className="space-y-4 mb-10">
                {(settings.promoFeatures || []).map((item, i) => {
                  const Icon = (iconMap as any)[item.icon] || IoLeafOutline;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-4 text-sm font-medium opacity-70"
                    >
                      <div className="text-[var(--brand-primary)] opacity-80">
                        <Icon size={18} />
                      </div>
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-8">
                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 px-10 py-4 bg-[var(--brand-primary)] text-white rounded-full font-bold text-sm transition-all hover:bg-[var(--brand-secondary)] active:scale-95"
                >
                  <IoCartOutline size={18} />
                  <span>Add to Cart</span>
                </button>
                <Link
                  href={`/product/${product.id}`}
                  className="flex items-center gap-2 group text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
                >
                  <span>Details</span>
                  <IoArrowForward className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
