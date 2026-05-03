"use client";

import Link from "next/link";
import Image from "next/image";
import { AiOutlineUser } from "react-icons/ai";
import { IoBagHandleOutline, IoMenuOutline, IoSearchCircleOutline, IoSearchOutline } from "react-icons/io5";
import SiteContainer from "./SiteContainer";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";

export default function NavBar() {
  const { totalItems, setIsCartOpen, setIsMobileMenuOpen, setIsAuthOpen } = useCart();
  const { settings } = useStore();

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-[var(--brand-background)]/80 backdrop-blur-xl border-b border-black/[0.03]">
      <div className="py-2 md:py-4">
        <SiteContainer>
          <div className="flex items-center gap-4 md:gap-6">
            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 md:hidden rounded-full hover:bg-black/5 transition-colors"
            >
              <IoMenuOutline size={26} />
            </button>

            <Link href="/" className="flex items-center">
              <Image src={settings.logo || "/logo.svg"} alt="Elara" width={70} height={56} className="w-auto h-8 md:h-14" />
            </Link>

            <ul
              className="hidden md:flex text-sm gap-6 ml-6 items-center font-medium"
              role="list"
            >
              <li>
                <Link href="/shop" className="hover:underline cursor-pointer">
                  Shop All
                </Link>
              </li>
              {(settings?.categories || []).slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/shop?category=${cat.name}`} className="hover:underline">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          
            <div className="flex-1" />

            <div className="flex items-center gap-3 md:gap-6">
              <button
                aria-label="User"
                onClick={() => setIsAuthOpen(true)}
                className="p-2.5 rounded-full hover:bg-black/5 transition-colors"
              >
                <AiOutlineUser
                  size={24}
                  className="text-[var(--brand-primary)]"
                />
              </button>

              <button
                id="cart-icon"
                aria-label="Cart"
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 rounded-full hover:bg-black/5 transition-colors relative"
              >
                <IoBagHandleOutline
                  size={24}
                  className="text-[var(--brand-primary)]"
                />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-[#C1FF00] text-[var(--brand-primary)] text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsAuthOpen(true)}
                className="hidden sm:inline-flex items-center px-6 py-2.5 bg-[var(--brand-primary)] text-[var(--brand-background)] rounded-full text-sm font-bold transition-all hover:bg-[var(--brand-secondary)]"
              >
                Login
              </button>
            </div>
          </div>
        </SiteContainer>
      </div>
    </nav>
  );
}
