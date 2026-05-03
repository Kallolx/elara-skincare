"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { IoCloseOutline } from "react-icons/io5";
import Link from "next/link";
import Image from "next/image";

export default function MobileMenu() {
  const { isMobileMenuOpen, setIsMobileMenuOpen, setIsMenuOpen, setIsAuthOpen } = useCart();

  const handleShopAll = () => {
    setIsMobileMenuOpen(false);
    setTimeout(() => setIsMenuOpen(true), 300); // Small delay to let top menu close
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] transition-opacity duration-500 ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu - Top to Down */}
      <div className={`fixed top-0 left-0 w-full bg-[var(--brand-background)] z-[201] transition-transform duration-500 ease-in-out shadow-2xl origin-top ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="flex flex-col p-6 pt-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <Image src="/logo.svg" alt="Elara" width={80} height={64} className="w-auto h-10" />
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center text-2xl hover:bg-black hover:text-white transition-all"
            >
              <IoCloseOutline />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-6">
            <button 
              onClick={handleShopAll}
              className="text-2xl font-bold text-left hover:translate-x-2 transition-transform"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Shop All
            </button>
            <Link 
              href="/best-sellers" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bold hover:translate-x-2 transition-transform"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Best Sellers
            </Link>
            <Link 
              href="/new-arrivals" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bold hover:translate-x-2 transition-transform"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              New Arrivals
            </Link>
            <Link 
              href="/about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bold hover:translate-x-2 transition-transform"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              About Us
            </Link>
            <Link 
              href="/journal" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bold hover:translate-x-2 transition-transform"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Journal
            </Link>
          </nav>

          {/* Footer Info in Mobile Menu */}
          <div className="mt-16 pt-8 border-t border-black/5">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest opacity-40">
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAuthOpen(true);
                }}
              >
                My Account
              </button>
              <Link href="/help">Need Help?</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
