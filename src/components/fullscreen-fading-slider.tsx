"use client";

import { useState, useEffect } from "react";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";

export function FullscreenFadingSlider({ images }: any) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // Verify we have images before starting the interval
    if (!images?.data?.length) return;

    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.data.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images]); // Add images as a dependency

  // Guard against invalid images prop
  if (!images?.data?.length) {
    return null;
  }

  return (
    <div className="relative w-full h-full">
      {images.data.map((item: any, index: any) => (
        <div
          key={item.url || index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <ImageExtended
            src={item.url}
            alt={item.name || `Slide ${index + 1}`}
            fill={true}
            blurDataURL={item.blurhash}
            className="object-cover object-center"
            priority={index === 0} // Prioritize loading the first image
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
