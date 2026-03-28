"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageAttributes } from "@/types/types";
import { ImageExtended } from "../common/extended-image/extended-image";
import { Button } from "@/components/ui/button";

const city = [
  {
    id: 10,
    title: 'Lucknow',
    slug: 'lucknow',
    cityIcon: {
      id: 264,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37LAKHNAU_ICON_SVG_eaed3e55c6.svg',
      blurhash: 'L1EKAi}t04OW00$%030}Q*EfGIs;',
      alternativeText: null
    }
  },
  {
    id: 2,
    title: 'Mumbai',
    slug: 'mumbai',
    cityIcon: {
      id: 260,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37mumbai_2_4145093ad1.svg',
      blurhash: 'K3CO%m-V0Q0LWX9Y0iWq|W',
      alternativeText: null
    }
  },
  {
    id: 4,
    title: 'Kolkata',
    slug: 'kolkata',
    cityIcon: {
      id: 261,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37kolkata_e1a4b7f2da.svg',
      blurhash: 'K3CO:+-V0X01S4@;0MWV[l',
      alternativeText: null
    }
  },
  {
    id: 8,
    title: 'Chennai',
    slug: 'chennai',
    cityIcon: {
      id: 262,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37chenai_svg_5a12dd49de.svg',
      blurhash: 'K4Dk7C=d0I00R*MvxuoL=Z',
      alternativeText: null
    }
  },
  {
    id: 5,
    title: 'Ahmedabad',
    slug: 'ahmedabad',
    cityIcon: {
      id: 259,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37ahemdabad_svg_7c61ca3a58.svg',
      blurhash: 'L08|I=-T00,+00t900NK0HNa*0AI',
      alternativeText: null
    }
  },
  {
    id: 7,
    title: 'Nagpur',
    slug: 'nagpur',
    cityIcon: {
      id: 257,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37nagpur_icon_svg_569d713b5b.svg',
      blurhash: 'L9DthgxF0hSN0OS3|qjYKQWV=FoJ',
      alternativeText: null
    }
  },
  {
    id: 9,
    title: 'Bhopal',
    slug: 'bhopal',
    cityIcon: {
      id: 263,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37bhopal_icon_svg_48acac1ef1.svg',
      blurhash: 'NDASc7oM1ObH|=j[9Yayadazogn%E*bH$fjZJUa}',
      alternativeText: null
    }
  },
  {
    id: 3,
    title: 'Pune',
    slug: 'pune',
    cityIcon: {
      id: 258,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37pune_svg_89e3f05425.svg',
      blurhash: 'MHFWLRoe|qxENe1OazNGazNxwbjZAEWVSi',
      alternativeText: null
    }
  },
  {
    id: 11,
    title: 'Hyderabad',
    slug: 'hyderabad',
    cityIcon: {
      id: 277,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37hyderabad_city_icon_ce83116d86.svg',
      blurhash: 'KDHeUq%L0000R*~B00WB_4',
      alternativeText: null
    }
  },
  {
    id: 12,
    title: 'Indore',
    slug: 'indore',
    cityIcon: {
      id: 278,
      url: 'https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//37indore_svg_2_236b715fd5.svg',
      blurhash: 'K4EBBd%21902Nw{b00WUiu',
      alternativeText: null
    }
  }
]

const CitySlider = () => {

  const emblaOptions = {
    loop: true,
    align: "start" as const,
    slidesToScroll: 1,
  };

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);

  const [canScrollPrev, setCanScrollPrev] = useState(true);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateButtons = useCallback(() => {
    if (!emblaApi) return;

    if (emblaOptions.loop) {
      setCanScrollPrev(true);
      setCanScrollNext(true);
      return;
    }

    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);

    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
    };
  }, [emblaApi, updateButtons]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="border-b bg-gray-50 md:px-8 lg:px-12">
      <div className=" px-4 container max-w-[1300px] py-6 md:py-9">
        <h2 className="mb-8 pl-2 text-xl font-bold capitalize text-dark sm:text-2xl md:text-3xl lg:pl-0">
          Top Study Destination
        </h2>

        <div className="relative">
          <Button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 shadow-sm transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous city"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </Button>

          <Button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 shadow-sm transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next city"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </Button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {city.map((item:any) => (
                <div
                  key={item.id}
                  className="min-w-0 shrink-0 sm:basis[10%] md:basis-[20%] xl:basis-[12.5%] pl-3"
                >
                  <Link
                    href={`/universities/engineering?city=${item.slug}`}
                    className="block"
                  >
                    <div className="mb-4 h-[130px] rounded-sm border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md">
                      <div className="grid h-full grid-rows-[1fr_auto]">
                        <div className="flex items-end justify-center overflow-hidden">
                          <ImageExtended
                            src={item.cityIcon.url}
                            alt={item.cityIcon.alternativeText || item.title}
                            blurDataURL={item.cityIcon.blurhash}
                            width={90}
                            height={90}
                          />
                        </div>

                        <div className="pt-2">
                          <p className="text-center text-sm font-medium text-gray-900">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CitySlider;