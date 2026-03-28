// NewsSectionClient.tsx
"use client";

import Link from "next/link";
import { formatNewsDate } from "@/utils/utils";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
// import type { NewsItem } from "./NewsSection";

export interface NewsItem {
  id: number;
  title: string;
  slug: string;
  description?: string;
  publishedAt?: Date;

  createdBy?: {
    id: number;
    firstname: string;
    lastname: string;
    username: string | null;
    preferedLanguage: string | null;
    createdAt: string;
    updatedAt: string;
  };

  image: {
    id: number;
    url: string;
    alternativeText?: string;
    blurhash?: string;
    formats: {
      thumbnail?: ImageFormat;
      small?: ImageFormat;
      medium?: ImageFormat;
      large?: ImageFormat;
    };
  };

  category?: {
    data: CategoryItem[];
  };
}

export interface ImageFormat {
  url?: string;
  width?: number;
  height?: number;
  size?: number;
}

export interface CategoryItem {
  id: number;
  attributes?: {
    name?: string;
    slug?: string;
  };
}

interface NewsSectionClientProps {
  featuredNews: NewsItem;
  remainingNews: NewsItem[];
}

export default function NewsSectionClient({
  featuredNews,
  remainingNews,
}: NewsSectionClientProps) {
  return (
    <section className="bg-gray-50 border-b relative md:px-8 lg:px-12">
      <div className="px-4 py-5 sm:py-9 md:py-9 md:mt-6 mb-6 container max-w-[1500px]">
        <header className="grid items-center gap-2 md:grid-cols-[1fr,auto,1fr] pb-3">
          <span className="hidden md:block" aria-hidden="true" />
          <h2 className="text-center font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-neutral-900">
            Education News
            <span className="hidden md:inline text-xs tracking-wide text-neutral-600 ml-2">
              by OnlyEducation
            </span>
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:h-[50vh] lg:min-h-0">
          <div className="col-span-12 md:col-span-12 lg:col-span-6 h-full lg:min-h-0">
            <Link href={`/news/${featuredNews.slug}`} target="_blank">
              <article className="group relative h-full overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                <div className="relative w-full sm:h-full overflow-hidden">
                  <ImageExtended
                    src={featuredNews.image.formats.small?.url || ""}
                    blurDataURL={featuredNews.image.blurhash}
                    placeholder="blur"
                    alt={featuredNews.image.alternativeText || featuredNews.title}
                    fill
                    className="object-contain border shrink-0"
                  />

                  <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  <div className="hidden sm:block absolute bottom-0 p-5 text-white space-y-2">
                    <div className="flex gap-3 group">
                      <span className="relative w-16 h-12 flex-shrink-0 overflow-hidden rounded-md inline-flex">
                        <span className="absolute top-0 left-0">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-semibold shadow">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                            </span>
                            LIVE
                          </span>
                        </span>
                      </span>

                      <div className="min-w-0">
                        <h3 className="font-serif text-2xl font-bold leading-snug line-clamp-3">
                          {featuredNews.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm md:text-base text-neutral-200 line-clamp-2">
                      {featuredNews.description}
                    </p>

                    <div className="inline-flex flex-col sm:flex-row items-center gap-2 text-xs text-neutral-300">
                      <span>
                        {featuredNews.publishedAt
                          ? formatNewsDate(featuredNews.publishedAt)
                          : "Just now"}
                      </span>
                      <span>•</span>
                      <span className="font-semibold tracking-wide">
                        <span className="text-[#605e79]">Only</span>{" "}
                        <span className="text-[#f38222]">Education</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sm:hidden p-4 space-y-2">
                  <div className="flex gap-3 group">
                    <div className="relative w-14 h-7 flex-shrink-0 overflow-hidden rounded-md">
                      <div className="absolute top-0 left-0">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-semibold shadow">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                          </span>
                          LIVE
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 h-fit">
                      <h3 className="text-sm font-semibold leading-snug text-neutral-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
                        {featuredNews.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-700 line-clamp-2">
                    {featuredNews.description}
                  </p>

                  <div className="flex flex-col items-start gap-2 text-xs text-neutral-500 sm:flex-row sm:items-center">
                    <span>
                      {featuredNews.publishedAt
                        ? formatNewsDate(featuredNews.publishedAt)
                        : "Just now"}
                    </span>
                    <span>•</span>
                    <span className="font-semibold tracking-wide">
                      <span className="text-[#605e79]">Only</span>{" "}
                      <span className="text-[#f38222]">Education</span>
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          </div>

          <aside
            className="col-span-12 md:col-span-12 lg:col-span-6 h-full lg:min-h-0 lg:overflow-y-auto lg:overflow-x-hidden lg:overflow-visible pr-1"
            style={{ scrollbarWidth: "thin" }}
          >
            <ul className="space-y-2">
              {remainingNews.map((item) => (
                <li key={item.id}>
                  <article className="flex gap-3 py-2 hover:bg-neutral-100 rounded-lg transition">
                    <Link
                      href={`/news/${item.slug}`}
                      className="relative flex-shrink-0 w-24 aspect-auto sm:w-40 sm:aspect-video overflow-hidden rounded-xl md:rounded-lg"
                      aria-label={item.title}
                    >
                      <ImageExtended
                        src={item.image.formats.thumbnail?.url || ""}
                        blurDataURL={item.image.blurhash}
                        placeholder="blur"
                        alt={item.image.alternativeText || item.title}
                        fill
                        className="object-contain border shrink-0"
                      />
                    </Link>

                    <div className="flex flex-col min-w-0">
                      <Link
                        href={`/news/${item.slug}`}
                        target="_blank"
                        className="flex gap-3 group"
                      >
                        <div className="relative w-12 h-7 flex-shrink-0 overflow-hidden rounded-md">
                          <div className="absolute top-0 left-0">
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-semibold shadow">
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                              </span>
                              LIVE
                            </span>
                          </div>
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold leading-snug text-neutral-900 line-clamp-2 group-hover:text-orange-600 transition-colors">
                            {item.title}
                          </h3>
                        </div>
                      </Link>

                      <p className="text-sm text-neutral-500 mt-1 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="text-[11px] text-neutral-500 mt-1 flex flex-col items-start sm:flex-row sm:items-center gap-1">
                        <time>
                          {item.publishedAt
                            ? formatNewsDate(item.publishedAt)
                            : "Unknown"}
                        </time>
                        <span className="hidden sm:block">•</span>
                        <span className="font-semibold tracking-wide text-sm">
                          <span className="text-[#605e79]">Only</span>{" "}
                          <span className="text-[#f38222]">Education</span>
                        </span>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="flex relative justify-center mt-6 md:mt-10">
          <Link
            className="text-md rounded-md px-6 py-2 bg-blue-500 text-white hover:bg-blue-600 transition duration-300 ease-in-out shadow-md"
            href="/news"
          >
            View Latest Educational News
          </Link>
        </div>
      </div>
    </section>
  );
}