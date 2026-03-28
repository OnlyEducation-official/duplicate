"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const socialPlatforms = [
  {
    id: 1,
    name: "YouTube",
    href: "https://www.youtube.com/@onlyeducationofficial",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/youtube_1ad2ae09e3.png",
    buttonText: "Watch on YouTube",
    description: "Video sessions, student stories & entrance prep.",
  },
  {
    id: 2,
    name: "Facebook",
    href: "https://www.facebook.com/onlyedu.co.in/",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/5_d209d90b11.png",
    buttonText: "Follow on Facebook",
    description: "Latest admission updates, events & webinars.",
  },
  {
    id: 3,
    name: "Instagram",
    href: "https://www.instagram.com/onlyeducationofficial/",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/9_9dc425c7ee.png",
    buttonText: "Connect on Instagram",
    description: "Campus life, reels, and student experiences.",
  },
  {
    id: 4,
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/onlyeducation/",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/8_e4a37c5c04.png",
    buttonText: "Network on LinkedIn",
    description: "Industry insights & professional career guidance.",
  },
  {
    id: 5,
    name: "X (Twitter)",
    href: "https://x.com/onlyeducation17",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/7_020d5eb2da.png",
    buttonText: "Follow on X",
    description: "Quick updates, trends & educational threads.",
  },
  {
    id: 6,
    name: "Telegram",
    href: "https://t.me/onlyeducationofficial",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/6_8d63bdeffd.png",
    buttonText: "Join Telegram",
    description: "Get instant alerts, notes, and doubt sessions.",
  },
  {
    id: 7,
    name: "Quora",
    href: "https://www.quora.com/profile/Only-Education-22",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/2_4541eff021.png",
    buttonText: "Read on Quora",
    description: "Answers to student queries and study tips.",
  },
  {
    id: 8,
    name: "Threads",
    href: "https://www.threads.com/@onlyeducationofficial",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/3_020e1cacd5.png",
    buttonText: "Follow on Threads",
    description: "Bite-sized insights and student engagement.",
  },
  {
    id: 9,
    name: "Medium",
    href: "https://medium.com/@onlyeducationofficial",
    icon: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/1_44b33dac2c.png",
    buttonText: "Read on Medium",
    description: "In-depth articles, career guidance & blogs.",
  },
];

export default function SocialMediaCardGroup() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white border-b md:px-8 lg:px-12">
      <div className="py-5 sm:py-9 md:py-9 container max-w-[1300px]">
        <h2 className="capitalize mb-8 text-dark md:text-3xl text-xl sm:text-2xl pl-2 lg:pl-0 font-bold">
          Connect With Us
        </h2>

        <div className="relative">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-md border border-gray-200 transition hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-md border border-gray-200 transition hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6 text-gray-700" />
          </button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {socialPlatforms.map((item) => (
                <div
                  key={item.id}
                  className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%] xl:flex-[0_0_20%] px-2"
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="mb-8 bg-white border border-gray-200 rounded-3xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-gray-300 flex flex-col items-center justify-between p-6 min-h-[215px]">
                      <div className="flex items-center justify-center w-32 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-500 shadow-lg">
                        <Image
                          src={item.icon}
                          alt={item.name}
                          width={140}
                          height={140}
                          className="transition-all duration-300 group-hover:scale-110"
                        />
                      </div>

                      <div className="text-center flex-grow flex flex-col justify-center">
                        <h3 className="text-2xl font-bold text-gray-800 group-hover:text-purple-800 transition-all duration-300 mt-4">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 leading-snug mt-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
