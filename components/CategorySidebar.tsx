"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { 
  IoCloseOutline, 
  IoChevronDownOutline, 
  IoChevronForwardOutline,
  IoSparklesOutline,
  IoWaterOutline,
  IoSunnyOutline,
  IoLeafOutline,
  IoHeartOutline,
  IoColorWandOutline,
  IoShieldCheckmarkOutline,
  IoFlameOutline,
  IoEllipsisHorizontal
} from "react-icons/io5";
import Link from "next/link";
import Image from "next/image";

const iconMap: Record<string, React.JSX.Element> = {
  "Foam Cleansers": <IoSparklesOutline size={16} />,
  "Oil Cleansers": <IoWaterOutline size={16} />,
  "Micellar Water": <IoColorWandOutline size={16} />,
  "Day Creams": <IoSunnyOutline size={16} />,
  "Night Creams": <IoHeartOutline size={16} />,
  "Face Oils": <IoLeafOutline size={16} />,
  "Vitamin C": <IoSunnyOutline size={16} />,
  "Retinol": <IoShieldCheckmarkOutline size={16} />,
  "Hyaluronic Acid": <IoWaterOutline size={16} />,
  "Mineral Sunscreen": <IoShieldCheckmarkOutline size={16} />,
  "Chemical Sunscreen": <IoSunnyOutline size={16} />,
  "Acne": <IoShieldCheckmarkOutline size={16} />,
  "Brightening": <IoSparklesOutline size={16} />,
};

export default function CategorySidebar() {
  const { isMenuOpen, setIsMenuOpen } = useCart();
  const { settings } = useStore();
  const [expanded, setExpanded] = useState<string | null>(null);

  const categories = settings.categories || [];

  const toggleExpand = (name: string) => {
    setExpanded(expanded === name ? null : name);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] transition-opacity duration-500 ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-[85vw] md:max-w-sm bg-[var(--brand-background)] z-[201] transition-transform duration-500 ease-out shadow-2xl ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-black/5">
            <div className="flex items-center gap-3">
              <Image src="/logo.svg" alt="Elara" width={100} height={80} className="w-auto h-12 md:h-14" />
            </div>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center text-2xl hover:bg-black hover:text-white transition-all"
            >
              <IoCloseOutline />
            </button>
          </div>

          {/* Search in Menu */}
          <div className="px-8 py-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search collections..." 
                className="w-full bg-black/5 border-none rounded-2xl py-4 px-6 text-sm outline-none focus:ring-1 ring-black/10 transition-all"
              />
            </div>
          </div>

          {/* Categories List */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <nav className="space-y-4">
              {categories.map((cat) => {
                const isExpanded = expanded === cat.name;
                return (
                  <div 
                    key={cat.id} 
                    className={`overflow-hidden rounded-[2rem] transition-all duration-500 ${isExpanded ? "bg-black/[0.03] pb-6" : "hover:bg-black/[0.03]"}`}
                  >
                    <button 
                      onClick={() => toggleExpand(cat.name)}
                      className="w-full flex items-center justify-between p-3 text-left group"
                    >
                      <div className="flex items-center gap-5">
                        <div className="relative w-16 h-16 overflow-hidden rounded-2xl bg-black/5 flex-shrink-0">
                          <Image 
                            src={cat.image} 
                            alt={cat.name} 
                            fill 
                            className="object-cover group-hover:scale-110 transition-transform duration-500" 
                          />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-[var(--brand-primary)]">
                          {cat.name}
                        </span>
                      </div>
                      <div className={`transition-transform duration-500 ${isExpanded ? "rotate-180" : ""}`}>
                        <IoChevronDownOutline size={20} className="opacity-30 group-hover:opacity-100" />
                      </div>
                    </button>
                    
                    {/* Subcategories */}
                    <div className={`transition-all duration-500 ease-in-out px-4 ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}>
                      <div className="mt-2 space-y-1">
                        {(cat.subcategories || []).map((sub: any, subIdx: number) => {
                          const subName = typeof sub === 'string' ? sub : sub.name;
                          return (
                            <Link 
                              key={typeof sub === 'string' ? subIdx : sub.id}
                              href={`/shop?category=${cat.name}&subcategory=${subName}`}
                              onClick={() => setIsMenuOpen(false)}
                              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-black/5 transition-all group"
                            >
                              <span className="text-[var(--brand-primary)] opacity-40 group-hover:opacity-100 transition-opacity scale-125">
                                {iconMap[subName] || <IoEllipsisHorizontal size={16} />}
                              </span>
                              <span className="text-md font-semibold opacity-60 group-hover:opacity-100 transition-opacity">{subName}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
