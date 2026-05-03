"use client";

import Image from "next/image";

interface GifBannerProps {
  src?: string;
  alt?: string;
  height?: string;
  containerClassName?: string;
}

export default function GifBanner({ 
  src = "/vids/banner.gif", 
  alt = "Atmospheric Banner",
  height = "h-32 md:h-32",
  containerClassName = "max-w-6xl"
}: GifBannerProps) {
  return (
    <section className="w-full py-3 md:py-6">
      <div className={`${containerClassName} mx-auto px-6`}>
        <div className={`w-full ${height} relative overflow-hidden rounded-2xl md:rounded-md bg-black/5`}>
          <Image 
            src={src} 
            alt={alt} 
            fill 
            unoptimized 
            className="object-cover"
          />
          {/* Subtle Brand Filter */}
          <div className="absolute inset-0 bg-[#F9F8F6]/5 mix-blend-overlay" />
        </div>
      </div>
    </section>
  );
}
