"use client";

import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

interface ReviewAttributes {
  id: number;
  content: string;
  author: string;
  image: {
    url: string;
  };
}

const reviewData: ReviewAttributes[] = [
  {
    id: 1,
    content:
      "I was really worried about what to take after 12th but only education help me to choose right course and colleges. Only education is best counseling firm.",
    author: "Mihir Ahire",
    image: {
      url: "https://admin.onlyeducation.co.in/uploads/mihir_208fd23d03.webp",
    },
  },
  {
    id: 2,
    content:
      "Had good experience and comfortable journey for my mbbs admission.",
    author: "Nikita More",
    image: {
      url: "https://admin.onlyeducation.co.in/uploads/nikita_8386e6b888.webp",
    },
  },
  {
    id: 3,
    content:
      "Only Education has enlightened my knowledge nd given me a wider platform for not only branches of study perhaps even a very wide choice of college.",
    author: "Babitaa Bham",
    image: {
      url: "https://admin.onlyeducation.co.in/uploads/Babitaa_bdfd76a4dc.webp",
    },
  },
  {
    id: 4,
    content:
      "They have excellent service. Trust worthy people.during my journey with only education they always help me with every solutions.",
    author: "Prerna Kour",
    image: {
      url: "https://admin.onlyeducation.co.in/uploads/kour_c2e95d31e4.png",
    },
  },
  {
    id: 5,
    content:
      "I was struggling to find the right direction for my MBA applications, but Only Education helped me discover my strengths and craft a compelling story.",
    author: "Saggam Praveena",
    image: {
      url: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Saggam_Praveena_3586369852.png",
    },
  },
  {
    id: 6,
    content:
      "Thank you so much to the Only Education team for securing my admission in Surgery at JNMC, KLE University, Belagavi. Their process was seamless, and their guidance invaluable.",
    author: "aqua Killer",
    image: {
      url: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/aqua_Killer_12e9a2ae28.png",
    },
  },
  {
    id: 7,
    content:
      "Only Education Firm is a true lifesaver! Their guidance and expertise helped me get into my dream design school. Mr. Dev and his team are top-notch professionals in the field",
    author: "Prem Bakwad",
    image: {
      url: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Prem_Bakwad_c86bead502.png",
    },
  },
  {
    id: 8,
    content:
      "Only Education International Pvt Ltd is an educational institution that plays a crucial role in education and The staff is friendly and accessible, and that the consultants helped them with their study programs",
    author: "Arsh Shaikh",
    image: {
      url: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/img_938cb8412e.png",
    },
  },
  {
    id: 9,
    content:
      "Only Education turned my aspiration of studying law abroad into a reality! Their team's extensive knowledge and personalized support navigated me through the complex application process with ease.",
    author: "Swapnil Madgude",
    image: {
      url: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Swapnil_Madgude_bc3eb21d8d.png",
    },
  },
  {
    id: 10,
    content:
      "I had an amazing experience with Only Education Firm! They were with me every step of the way, from college selection to final admission.",
    author: "Sam Khan",
    image: {
      url: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/sam_khan_855eb0492e.png",
    },
  },
];

const OUrClient = () => {
  const autoplay = Autoplay({
    delay: 3500,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [autoplay]
  );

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
    <section className="py-6 dark:text-light">
      <div className="container relative">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="pl-2 text-xl font-semibold capitalize text-dark sm:text-2xl md:text-3xl lg:pl-0">
            Success Stories
          </h3>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {reviewData.map((review) => (
              <div
                key={review.id}
                className="min-w-0 flex-[0_0_90%] px-2 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%]"
              >
                <div className="h-80 rounded-sm border bg-white px-2 py-4">
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <Image
                      src={review.image.url}
                      alt={review.author}
                      height={56}
                      width={56}
                      className="mb-4 rounded-full object-cover"
                    />

                    <p className="text-lg font-semibold text-dark">
                      {review.author}
                    </p>

                    <div className="relative mt-2 h-24 w-full text-dark/50">
                      <Quote
                        size={20}
                        className="absolute left-0 top-0 rotate-180 fill-orange-500 text-orange-500"
                      />
                      <p className="mx-8 text-sm font-semibold">
                        {review.content}
                      </p>
                      <Quote
                        size={20}
                        className="absolute -bottom-6 right-0 fill-orange-500 text-orange-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 md:hidden">
          <button
            type="button"
            onClick={scrollPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition hover:bg-gray-50"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition hover:bg-gray-50"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default OUrClient;