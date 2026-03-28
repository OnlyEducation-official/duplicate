"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Anton } from "next/font/google";
import { ImageAttributes } from "@/types/types";
import { SpotlightSearch } from "@/components/spotlight-search";
import { FullscreenFadingSlider } from "@/components/fullscreen-fading-slider";

const bannerImage = {
  data: [
    {
      id: 3483,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/banner_university_04e216eb72_631e0887e2.webp',
      blurhash: 'M~IOhORlozkCWA.TNIoyoeWBxvWCayWVfk',
      name: 'banner_university_04e216eb72.webp'
    },
    {
      id: 3482,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/FRI_0eb78894a5_5a202e6d72.webp',
      blurhash: 'M#E|DGs;nhkCodPEj]o0fkfPK8WVbHfkWC',
      name: 'FRI_0eb78894a5.webp'
    }
  ]
}

const RecentlyViewedUniversity = dynamic(
  () => import("../recently-viewed-university/RecentlyViewedProduct"),
  { ssr: false, loading: () => null }
);

interface BannerImage {
  data: ImageAttributes[];
}

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap" });

export default function Hero() {
  return (
    <div className="relative mt-10 text-white w-full h-[85svh] sm:h-[70svh]">
      <div className="h-11 w-full absolute bottom-0 left-0 bg-gradient-to-t from-[#fff] z-0 md:z-[1] to-transparent" />

      <div className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center h-[80vh] sm:h-[60vh] z-10">
        <div className="flex flex-col text-center w-full px-3">
          <h1
            className={`md:text-6xl sm:text-5xl text-4xl font-semibold drop-shadow uppercase rounded-md ${anton.className}`}
          >
            Choose <span className="text-blue-500"> One</span> Choose{" "}
            <span className="text-orange-500">Wisely</span>
          </h1>

          <p className="mt-3 text-sm font-bold text-white drop-shadow-md">
            Stay in the know with insights from industry experts.
          </p>

          <div
            data-search-root
            className="mt-4 z-50 mx-auto w-full max-w-2xl relative"
          >
            {/* ✅ Make SpotlightSearch controlled */}
            <SpotlightSearch />

            <div className="md:grid grid-cols-6 items-end mt-4">
              <div className="col-span-4 hidden md:block">
                <RecentlyViewedUniversity />
              </div>
            </div>
          </div>

          <Link
            href="https://wa.me/916262929248"
            className="mt-4 inline-flex justify-center"
          >
            <div className="uppercase rounded-lg px-4 py-3 border-[0.8px] backdrop-blur-lg font-semibold text-sm md:text-md">
              Ask a Query on <span className="underline">+91 6262929248</span>
            </div>
          </Link>
        </div>
      </div>

      <div className="w-full h-[80svh] sm:h-[70svh] relative">
        <FullscreenFadingSlider images={bannerImage} />
      </div>
    </div>
  );
}