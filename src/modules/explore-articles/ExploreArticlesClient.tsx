// ExploreArticlesClient.tsx
"use client";

import Link from "next/link";
import { ImageExtended } from "../common/extended-image/extended-image";
import { Button } from "@/components/ui/button";
import type { ArticleAttributes } from "@/types/types";

interface ExploreArticlesClientProps {
  articles: ArticleAttributes[];
  baseUrl: string;
}

export default function ExploreArticlesClient({
  articles,
  baseUrl,
}: ExploreArticlesClientProps) {
  return (
    <section className="border-b bg-gray-50 md:px-8 lg:px-12">
      <div className="px-4 py-10 container max-w-[1300px]">
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-10">
          <h2 className="text-dark md:text-3xl text-xl sm:text-2xl font-bold">
            Explore Our Articles
          </h2>

          <p className="text-sm text-neutral-500 mt-2 max-w-xl">
            Discover career guides, college insights and future skills that help
            students make smarter decisions.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {articles.map((item) => (
            <Link key={item.id} href={`${baseUrl}${item.slug}`} className="group">
              <div className="grid grid-cols-3 bg-white h-full rounded-xl p-4 shadow-sm border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-blue-50/40">
                
                {/* TEXT */}
                <div className="col-span-2 pr-3 flex flex-col justify-center">
                  <div>
                    <h3 className="font-semibold text-dark line-clamp-2 lg:text-md group-hover:text-bluelink transition-colors">
                      {item.title}
                    </h3>

                    <p className="line-clamp-2 text-black/60 text-sm mt-2">
                      {item.description}
                    </p>
                  </div>

                  {/* META */}
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-xs text-neutral-500">
                      {item.publishedAt
                        ? new Date(item.publishedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : ""}
                    </p>

                    <span className="text-xs font-medium text-bluelink opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                      Read →
                    </span>
                  </div>
                </div>

                {/* IMAGE */}
                <div className="relative aspect-[2/1] rounded-md overflow-hidden">
                  <ImageExtended
                    src={item.image.formats.thumbnail?.url}
                    placeholder="blur"
                    blurDataURL={item.image.blurhash}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* BUTTON */}
        <div className="flex justify-center mt-10">
          <Link href="/articles">
            <Button className="text-sm md:text-base rounded-full bg-[#0077ED] text-white px-6 py-5 hover:bg-blue-600 transition">
              View All Articles →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}