"use client";

import { useEffect, useRef } from "react";
import SiteContainer from "./SiteContainer";
import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";
import { useStore } from "@/context/StoreContext";

export default function Hero() {
  const { settings, isLoaded } = useStore();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1; // Subtle slowdown for premium feel
    }
  }, []);

  if (!isLoaded) return <div className="h-[90vh] bg-[var(--brand-background)]" />;

  return (
    <section className="mt-4 md:mt-6">
      <SiteContainer>
        <div className="relative w-full aspect-[4/5] md:aspect-[21/8] overflow-hidden rounded-3xl md:rounded-[3.5rem] bg-black/5">
          <video
            ref={videoRef}
            src={settings.heroVideo || "/vids/banner.mp4"}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Responsive Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {/* Content Wrapper */}
          <div className="absolute inset-0 flex flex-col md:flex-row justify-end md:justify-between items-center md:items-end px-4 md:px-12 pb-10 md:pb-12">
            {/* Left: Text Content */}
            <div className="max-w-md w-full md:w-auto text-center md:text-left flex flex-col items-center md:items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/70 mb-2 md:mb-4 block">New Season</span>
              <h1 
                className="text-3xl md:text-6xl font-bold text-white mb-2 md:mb-6 leading-[0.9]" 
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {settings.heroTitle || "Nature's Purest Science"}
              </h1>
              <p className="text-xs md:text-base text-white/80 leading-relaxed max-w-[280px] md:max-w-sm mb-2 md:mb-0">
                {settings.heroSubtitle || "Experience the harmony of botanical intelligence and molecular performance."}
              </p>
              
              {/* Mobile-only Buttons (appears under text) */}
              <div className="flex md:hidden items-center justify-center gap-4 mt-2">
                <Link 
                  href="/shop" 
                  className="px-8 py-4 bg-[var(--brand-background)] text-[var(--brand-primary)] rounded-full text-[10px] font-bold uppercase tracking-widest active:scale-95 transition-all"
                >
                  {settings.heroCTA || "Explore"}
                </Link>
              </div>
            </div>

            {/* Right: Desktop-only Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <Link 
                href="/shop"
                className="flex items-center gap-4 px-10 py-5 bg-[var(--brand-background)] text-[var(--brand-primary)] rounded-full text-[12px] font-bold uppercase tracking-widest hover:bg-[var(--brand-secondary)] hover:text-white transition-all group"
              >
                <span>{settings.heroCTA || "Explore the Collection"}</span>
                <IoArrowForward className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
