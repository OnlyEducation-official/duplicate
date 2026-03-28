"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { X } from "lucide-react";
import { toEmbedUrl, toThumbUrl } from "@/modules/shorts/shortscarosuel";

type Item = {
  id: string;
  shortsTitle: string;
  iFrameShorts: string;
};

type PreparedItem = Item & {
  thumbs: { main: string; fallback: string } | null;
  embedHref: string | null;
};

function ShortsModal({
  open,
  onClose,
  title,
  embedUrl,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  embedUrl: string | null;
}) {
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !embedUrl) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative w-full max-w-[380px] overflow-hidden rounded-2xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black shadow"
          aria-label="Close video"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[9/16] w-full">
          <iframe
            src={embedUrl}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}

export default function ShortsCarousel({
  data,
  title = "Quick Shorts",
  description = "Swipe to explore — tap to play.",
}: {
  data: Item[];
  title?: string;
  description?: string;
}) {
  const autoplayPlugin = React.useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [activeItem, setActiveItem] = React.useState<PreparedItem | null>(null);

  const items = React.useMemo<PreparedItem[]>(() => {
    return data.slice(0, 15).map((d) => ({
      ...d,
      thumbs: toThumbUrl(d.iFrameShorts),
      embedHref: toEmbedUrl(d.iFrameShorts),
    }));
  }, [data]);

  return (
    <>
      <section className="border-b bg-gray-50 md:px-8 lg:px-12">
        <div className="container mx-auto max-w-[1300px] py-5 sm:py-9 md:py-9">
          <div className="mb-4 flex items-end justify-between sm:mb-6">
            <div>
              <h2 className="inline-block pl-2 text-xl font-bold text-dark sm:text-2xl md:text-3xl lg:pl-0">
                {title}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-gray-600">
                {description}
              </p>
            </div>

            <Button asChild size="sm" className="hidden rounded-full sm:inline-flex">
              <a
                href="https://www.youtube.com/@onlyeducationofficial/shorts"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Only Education Shorts on YouTube"
              >
                More Shorts →
              </a>
            </Button>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r to-transparent dark:from-black" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l to-transparent dark:from-black" />

            <Carousel
              className="relative"
              opts={{ align: "start", loop: true }}
              plugins={[autoplayPlugin.current]}
            >
              <CarouselContent className="-ml-2 sm:-ml-3">
                {items.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="basis-[56vw] pl-2 sm:basis-[38vw] sm:pl-3 md:basis-[28vw] lg:basis-[22vw] xl:basis-1/5"
                  >
                    <Card className="overflow-hidden rounded-2xl border shadow-sm transition-all hover:shadow-md">
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="block w-full text-left"
                        aria-label={`Play: ${item.shortsTitle}`}
                      >
                        <div className="relative aspect-[9/16] w-full bg-black">
                          {item.thumbs ? (
                            <div className="relative h-full w-full">
                              <Image
                                src={item.thumbs.main}
                                alt={item.shortsTitle}
                                fill
                                unoptimized
                                className="object-cover"
                                sizes="(max-width: 640px) 56vw, (max-width: 768px) 38vw, (max-width: 1024px) 28vw, (max-width: 1280px) 22vw, 20vw"
                              />
                            </div>
                          ) : (
                            <div className="grid h-full w-full place-items-center text-sm text-slate-300">
                              Thumbnail unavailable
                            </div>
                          )}

                          <span className="absolute inset-0 grid place-items-center">
                            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/90 shadow-lg sm:h-14 sm:w-14">
                              <svg
                                viewBox="0 0 24 24"
                                width="22"
                                height="22"
                                aria-hidden="true"
                                className="translate-x-[1px]"
                              >
                                <path d="M8 5v14l11-7z" fill="currentColor" />
                              </svg>
                            </span>
                          </span>
                        </div>

                        <CardContent className="p-3">
                          <div className="space-y-1">
                            <h3 className="line-clamp-2 text-sm font-medium leading-snug text-slate-900 sm:text-base">
                              {item.shortsTitle}
                            </h3>
                            <p className="text-xs text-slate-500">Short • under 1 min</p>
                          </div>
                        </CardContent>
                      </button>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious
                className="left-2 z-20 h-9 w-9 rounded-full border border-slate-200 bg-white/80 shadow-md backdrop-blur hover:bg-white sm:left-3"
                aria-label="Scroll left"
              />
              <CarouselNext
                className="right-2 z-20 h-9 w-9 rounded-full border border-slate-200 bg-white/80 shadow-md backdrop-blur hover:bg-white sm:right-3"
                aria-label="Scroll right"
              />
            </Carousel>
          </div>

          <div className="mt-4 flex justify-center sm:hidden">
            <Button asChild size="sm" className="w-full max-w-xs rounded-full">
              <a
                href="https://www.youtube.com/@onlyeducationofficial/shorts"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Only Education Shorts on YouTube"
              >
                More Shorts →
              </a>
            </Button>
          </div>
        </div>
      </section>

      <ShortsModal
        open={!!activeItem}
        onClose={() => setActiveItem(null)}
        title={activeItem?.shortsTitle || "Short"}
        embedUrl={activeItem?.embedHref || null}
      />
    </>
  );
}
