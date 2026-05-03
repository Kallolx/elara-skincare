"use client";

import Link from "next/link";
import Image from "next/image";
import { IoLogoInstagram, IoLogoTwitter, IoLogoFacebook, IoLogoPinterest, IoArrowUpOutline } from "react-icons/io5";
import SiteContainer from "./SiteContainer";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[var(--brand-background)] pt-24 pb-0 overflow-hidden border-t border-black/5">
      <SiteContainer>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24 relative z-10">
          {/* Brand Section */}
          <div className="space-y-2">
            <Link href="/" className="inline-block">
              <Image 
                src="/logo.svg" 
                alt="Elara" 
                width={80} 
                height={64} 
                className="w-auto h-10 md:h-12"
              />
            </Link>
            <p className="text-sm text-[var(--brand-secondary)] opacity-60 leading-relaxed max-w-sm mb-4">
              Crafting premium skincare rituals for the modern individual. Ethical, sustainable, and scientifically proven.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: <IoLogoInstagram />, href: "#" },
                { icon: <IoLogoTwitter />, href: "#" },
                { icon: <IoLogoFacebook />, href: "#" },
                { icon: <IoLogoPinterest />, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-lg hover:bg-black hover:text-white transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8">Shop</h4>
            <ul className="space-y-4 text-sm opacity-60">
              <li><Link href="/shop/cleansers" className="hover:opacity-100 transition-opacity">Cleansers</Link></li>
              <li><Link href="/shop/moisturizers" className="hover:opacity-100 transition-opacity">Moisturizers</Link></li>
              <li><Link href="/shop/serums" className="hover:opacity-100 transition-opacity">Serums</Link></li>
              <li><Link href="/shop/sunscreen" className="hover:opacity-100 transition-opacity">Sunscreen</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8">Company</h4>
            <ul className="space-y-4 text-sm opacity-60">
              <li><Link href="/about" className="hover:opacity-100 transition-opacity">Our Story</Link></li>
              <li><Link href="/sustainability" className="hover:opacity-100 transition-opacity">Sustainability</Link></li>
              <li><Link href="/contact" className="hover:opacity-100 transition-opacity">Contact Us</Link></li>
              <li><Link href="/careers" className="hover:opacity-100 transition-opacity">Careers</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em]">Join the Ritual</h4>
            <p className="text-sm opacity-60">Subscribe for early access, exclusive offers, and skincare tips.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-transparent border-b border-black/20 pb-4 text-sm outline-none focus:border-black transition-colors"
              />
              <button className="absolute right-0 bottom-4 opacity-40 hover:opacity-100 transition-opacity">
                <IoArrowUpOutline size={20} className="rotate-90" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center py-8 relative z-10 text-xs font-semibold opacity-60">
          <p>@ 2026 Elara Skin. All Rights Reserved.</p>
          <div className="flex items-center gap-8 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
            <Link href="/terms" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
          </div>
        </div>
      </SiteContainer>

      {/* BIG LOGO OVERLAY - Positioned Absolutely at Bottom */}
      <div className="absolute bottom-0 left-0 w-full select-none pointer-events-none translate-y-[35%] z-0 flex justify-center">
        <div className="relative w-[130vw] aspect-[4/1] opacity-[0.04] grayscale brightness-0">
          <Image 
            src="/logo.svg" 
            alt="" 
            fill
            className="object-contain"
          />
        </div>
        {/* Nice Overlay Fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-background)] via-transparent to-transparent h-full" />
      </div>

      {/* Back to top button - subtle */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-12 right-12 w-12 h-12 bg-[var(--brand-background)] border border-black/5 rounded-full shadow-lg flex items-center justify-center text-xl hover:-translate-y-2 transition-transform z-20"
      >
        <IoArrowUpOutline />
      </button>
    </footer>
  );
}
