// components/FeaturedNewsSection.tsx
import Link from "next/link";
import { getTimeAgo } from "@/utils/utils";
import { NewsAttributes } from "@/types/types";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";

interface FeaturedNewsSectionProps {
  featuredNews: NewsAttributes;
  sidebarNews: NewsAttributes[];
}

export default function FeaturedNewsSection({
  featuredNews,
  sidebarNews,
}: FeaturedNewsSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-16 mt-3">
      {/* Main Article */}
      <article className="lg:col-span-8 group">
        <Link href={`/news/${featuredNews.slug}`} className="block group">
          <div className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] mb-4 sm:mb-6 overflow-hidden">
            <ImageExtended
              blurDataURL={featuredNews.image.blurhash}
              placeholder={"blur"}
              src={featuredNews.image.formats.small?.url || featuredNews.image.url}
              alt={featuredNews.image.alternativeText || featuredNews.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </div>
          <div className="text-[10px] text-neutral-500 mb-3 sm:mb-4 font-serif">
            {featuredNews.image.alternativeText}
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight mb-3 sm:mb-4 tracking-tight transition-colors duration-300 group-hover:text-neutral-600">
            {featuredNews.title}
          </h2>
          <p className="font-serif text-neutral-700 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
            {featuredNews.description}
          </p>
          <div className="text-xs text-neutral-500 font-sans border-l-2 border-neutral-200 pl-3 sm:pl-4">
            <time>{getTimeAgo(featuredNews.publishedAt)}</time>
            <span className="mx-2">·</span>
            <span>By</span>
            <span className=" ml-1 font-medium">
              {/* {featuredNews.createdBy.firstname}{" "}
              {featuredNews.createdBy.lastname} */}
              {"Only Education"}
            </span>
          </div>
        </Link>
      </article>

      {/* Sidebar Articles */}
      <aside className="lg:col-span-4 mt-8 lg:mt-0 space-y-3 md:border-l md:pl-5">
        {/* Sidebar Article 1 */}
        {sidebarNews.slice(1, 4).map((item) => (
          <article key={item.id} className="flex gap-2">
            <div className="flex-1 border-b pb-4">
              <Link className="cursor-pointer" href={`/news/${item.slug}`}>
                <h3 className="font-serif font-semibold text-md sm:text-xl  mb-2">
                  {item.title}
                </h3>
              </Link>
              <p className="font-serif line-clamp-4 text-xs sm:text-sm text-neutral-700 mb-2 sm:leading-relaxed">
                {item.description}
              </p>
              <div className="text-xs text-neutral-500 font-sans">
                <span>
                  {" "}
                  <time>
                    {item.publishedAt
                      ? getTimeAgo(item.publishedAt)
                      : "Unknown"}
                  </time>
                </span>
                <span className="mx-2">·</span>
                <span>By</span>
                <span className=" ml-1">
                  {/* {item.createdBy.firstname} {item.createdBy.lastname} */}
                  {"Only Education"}
                </span>
              </div>
            </div>
            <Link className="cursor-pointer" href={`/news/${item.slug}`}>
              <img
                src={item.image.formats.thumbnail.url}
                alt={item.image.alternativeText}
                className="w-24 h-24 object-cover"
              />
            </Link>
          </article>
        ))}
      </aside>
    </div>
  );
}
