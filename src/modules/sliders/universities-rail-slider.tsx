"use client";

import { useMemo, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Institution } from "@/types/types";
import { CollegeCard } from "@/components/college-card";

interface UniversitiesRailSliderProps {
  universities: Institution[];
  selectedStream: string;
}

function chunkArray<T>(arr: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];

  for (let i = 0; i < arr.length; i += chunkSize) {
    chunks.push(arr.slice(i, i + chunkSize));
  }

  return chunks;
}

export default function UniversitiesRailSlider({
  universities,
  selectedStream,
}: UniversitiesRailSliderProps) {
  const slides = useMemo(() => chunkArray(universities, 2), [universities]);

  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: false,
    mode: "snap",
    slides: {
      perView: 3,
      spacing: 16,
    },
    breakpoints: {
      "(max-width: 1279px)": {
        slides: { perView: 2, spacing: 16 },
      },
      "(max-width: 767px)": {
        slides: { perView: 1, spacing: 16 },
      },
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
  });

  return (
    <div className="relative w-full">
      {/* Slider */}
      <div ref={sliderRef} className="keen-slider overflow-hidden">
        {slides.map((rowPair, index) => (
          <div key={index} className="keen-slider__slide">
            <div className="grid grid-cols-1 gap-4 min-h-[220px]">
              {rowPair.map((university) => (
                <CollegeCard
                  key={university.id}
                  university={university}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={() => instanceRef.current?.prev()}
        disabled={currentSlide === 0}
        className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md disabled:opacity-30"
      >
        <ChevronLeft />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => instanceRef.current?.next()}
        disabled={
          currentSlide === slides.length - 1 ||
          instanceRef.current?.track.details.slides.length === 0
        }
        className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md disabled:opacity-30"
      >
        <ChevronRight />
      </button>
    </div>
  );
}