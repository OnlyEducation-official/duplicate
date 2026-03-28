"use client";

import { fetchPaginatedList, getTimeAgo } from "@/utils/utils";
import Link from "next/link";
import { Tinos } from "next/font/google";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import FeaturedNewsSection from "./featurednewssection";
import Pagination from "@/components/paginationlisting";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CategoryType {
  id: number;
  slug: string;
  name: string;
  news?: any;
}

interface NewsItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  publishedAt: string;
  live: boolean;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  recommendedArticle: boolean;
  createdAt: string;
  updatedAt: string;
  image: {
    url: string;
    alternativeText?: string;
    blurhash?: string;
    formats?: {
      thumbnail?: {
        url: string;
      }
    }
  }
}

interface PaginationMeta {
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  }
}

interface Props {
  categories: string[];
  activeCategory: string;
  handleCategoryClick: (name: string) => void;
  placeholder?: string;
  className?: string;
}

function CategoryDropdown({
  categories,
  activeCategory,
  handleCategoryClick,
  placeholder = "Select category",
  className,
}: Props) {
  return (
    <div className="block lg:hidden">
      <Select
        value={activeCategory || undefined}
        onValueChange={(val) => handleCategoryClick(val)}
      >
        <SelectTrigger className="h-9 w-full text-sm">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            {categories.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default function NewsSection({ cat }: { cat: CategoryType[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [topNewsItems, setTopNewsItems] = useState<NewsItem[]>([]);

  const categories = ["All", "Medical", "Engineering", "Management", "Law", "Design", "Others"];

  const getQueryString = (slug: string) => {
    const baseQuery =
      "/api/news?populate[createdBy][populate]=true&fields[0]=title&fields[1]=slug&fields[2]=live&fields[3]=description&populate[image][fields][0]=url&populate[image][fields][1]=alternativeText&populate[image][fields][2]=formats&populate[image][fields][3]=blurhash&populate[category][populate]=true&fields[4]=publishedAt&sort[6]=publishedAt:desc";
    return slug
      ? `${baseQuery}&filters[category][slug][$eq]=${slug}`
      : baseQuery;
  };

  const handleCategoryClick = (categoryName: string) => {
    setActiveCategory(categoryName);
    setCurrentPage(1);
    if (categoryName === "All") {
      setSelectedSlug("");
    } else {
      const categorySlug = cat.find(
        (category) => category.name === categoryName
      )?.slug;
      setSelectedSlug(categorySlug || "");
    }
  };

  // Fetch top 3 news items (will remain constant regardless of pagination)
  const {
    data: topNewsData,
    isLoading: topNewsLoading,
    isError: topNewsError,
    error: topNewsErrorData
  } = useQuery({
    queryKey: ["top-news", selectedSlug],
    queryFn: () => fetchPaginatedList(getQueryString(selectedSlug), 1),
    staleTime: 5000,
  });

  // Fetch paginated news excluding top 3
  const {
    data: newsData,
    isLoading: articleLoading,
    isError: articleError,
    error: articleErrorData,
  } = useQuery({
    queryKey: ["news-data", selectedSlug, currentPage],
    queryFn: () => fetchPaginatedList(getQueryString(selectedSlug), currentPage),
    staleTime: 5000,
  });

  // Store top 3 news when first page is loaded
  useEffect(() => {
    if (topNewsData?.data && topNewsData.data.length > 0) {
      setTopNewsItems(topNewsData.data.slice(0, 4));
    }
  }, [topNewsData]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);




  if (articleLoading || topNewsLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (articleError || topNewsError) {
    return (
      <div className="text-center py-4 text-red-600">
        Error loading news: {(articleErrorData || topNewsErrorData)?.message}
      </div>
    );
  }

  const allNews = newsData?.data || [];
  const paginationMeta = newsData?.meta?.pagination as PaginationMeta["pagination"];

  // Featured news is the first item from top news
  const featuredNews = topNewsItems[0] as any;
  // Sidebar news are the top 3 from first page
  const sidebarNews = topNewsItems.slice(0, 4) as any;



  // For pagination display, skip any news that are in the top 3
  const paginatedNews = currentPage === 1
    ? allNews.slice(4)
    : allNews;

  return (
    <div className="px-3 sm:px-4 py-4 sm:py-8 bg-white text-black flex flex-col lg:flex-row">
      <div className="hidden lg:block lg:w-1/12">
        <div className="sticky top-24">
          <div className="w-full h-[700px] bg-neutral-50 border border-neutral-200 relative overflow-hidden mt-52">
            <Image
              src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/MBBS_2_8c3e735ba0.jpg"
              alt="Advertisement"
              fill
              className="object-contain"
              sizes="(max-width: 1280px) 100px, 150px"
            />
          </div>
        </div>
      </div>

      <div className="lg:w-10/12 lg:px-4 relative">
        <div className="sticky top-[64px] lg:top-[112px] z-10 bg-white border-b border-slate-200 border">
          <div className="mx-auto max-w-7xl px-3 sm:px-6">

            <nav className="pb-3 sm:pb-4">
              <div className="overflow-x-auto sm:overflow-x-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                <ul className="lg:flex gap-2 sm:gap-3 whitespace-nowrap sm:flex-wrap py-2 hidden">
                  {categories.map((categoryName) => (
                    <li key={categoryName} className="flex-shrink-0">
                      <button
                        onClick={() => handleCategoryClick(categoryName)}
                        aria-pressed={categoryName === activeCategory}
                        className={[
                          "px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium",
                          "border transition-colors focus:outline-none",
                          "focus-visible:ring-2 focus-visible:ring-indigo-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                          categoryName === activeCategory
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                        ].join(" ")}
                      >
                        {categoryName}
                      </button>
                    </li>
                  ))}
                </ul>

                <CategoryDropdown
                  categories={categories}
                  activeCategory={activeCategory}
                  handleCategoryClick={handleCategoryClick}
                />

              </div>
            </nav>
          </div>
        </div>

        {featuredNews && (
          <FeaturedNewsSection
            featuredNews={featuredNews}
            sidebarNews={sidebarNews}
          />
        )}

        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-4 before:content-[''] before:flex-grow before:h-[1px] before:bg-black">
            More News
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
            {paginatedNews.length === 0 ? (
              <div className="col-span-full text-center py-8 text-neutral-500">
                No more news articles available
              </div>
            ) : (
              paginatedNews.map((newsItem: NewsItem) => (
                <div
                  key={newsItem.id}
                  className="flex flex-col h-full rounded-lg overflow-hidden shadow-md border border-neutral-200 hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <Link href={`/news/${newsItem.slug}`} className="block group h-full">
                    {newsItem.image && (
                      <div className="relative w-full h-48 overflow-hidden">
                        <ImageExtended
                          blurDataURL={newsItem.image.blurhash}
                          src={newsItem.image.formats?.thumbnail?.url || newsItem.image.url}
                          alt={newsItem.image.alternativeText || newsItem.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <div className="text-xs text-neutral-500 font-sans border-l-2 border-neutral-200 pl-3 mb-2">
                        <time>{getTimeAgo(newsItem.publishedAt)}</time>
                        <span className="mx-2">·</span>
                        <span>By</span>
                        <span className="ml-1 font-medium">Only Education</span>
                      </div>

                      <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 line-clamp-2 group-hover:text-neutral-600">
                        {newsItem.title}
                      </h2>
                      <p className="text-neutral-700 text-sm line-clamp-3 mb-3 leading-relaxed flex-grow">
                        {newsItem.description}
                      </p>
                      <Button className="bg-blue-700 hover:bg-blue-600">Read Now</Button>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>

          {paginationMeta && paginationMeta.pageCount > 1 && (
            <div className="flex justify-center my-6">
              <Pagination
                currentPage={paginationMeta.page}
                totalPages={paginationMeta.pageCount}
                onPageChange={setCurrentPage}
                itemType="News"
              />
            </div>
          )}
        </div>
      </div>

      <div className="hidden lg:block lg:w-1/12">
        <div className="sticky top-24">
          <div className="w-full h-[700px] bg-neutral-50 border border-neutral-200 relative overflow-hidden mt-52">
            <Image
              src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/MBBS_2_8c3e735ba0.jpg"
              alt="Advertisement"
              fill
              className="object-fill"
              sizes="(max-width: 1280px) 100px, 150px"
            />
          </div>
        </div>
      </div>
    </div>
  );
}