"use client"
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPaginatedList } from "@/utils/utils";
import PostList from "../BlogListItem";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import ImageSlider from "@/app/(listing)/articles/components/imageslider";
import MegaMenu from "@/components/mega-menu";
import Pagination from "@/components/paginationlisting";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface Category {
  id: number;
  slug: string;
  name: string;
  news: {};
}
[];

interface catdatatypes {
  catdata: Category[];
}

type Category1 = { id: string | number; name: string };

interface CategorySelectMobileProps {
  catdata: Category1[];
  activeCategory: string; // e.g. "All" or category.name
  onCategorySelect: (value: string) => void; // pass back "All" or category.name
  label?: string; // optional top label
}

function CategorySelectMobile({
  catdata,
  activeCategory,
  onCategorySelect,
  label = "Categories",
}: CategorySelectMobileProps) {
  return (
    <div className="block lg:hidden px-2 pt-2 mb-2">
      <Select
        value={activeCategory || "All"}
        onValueChange={(val) => onCategorySelect(val)}
      >
        <SelectTrigger className="w-full h-9 text-xs">
          <SelectValue placeholder="Select category" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel className="text-xs">{label}</SelectLabel>

            <SelectItem value="All" className="text-xs">
              All
            </SelectItem>

            {catdata.map((category) => (
              <SelectItem
                key={category.id}
                value={category.name}
                className="text-xs"
              >
                {category.name}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

const PAGE_SIZE = 10; // Define how many articles to show per page

const BlogIndexPage = ({ catdata }: catdatatypes) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  useEffect(() => {
    // Reset to page 1 when category changes
    setCurrentPage(1);
  }, [selectedSlug]);

  const getQueryString = (slug: string) => {
    const baseQuery =
      `/api/articles?fields[0]=title&fields[1]=slug&fields[3]=description&populate[image][fields][0]=url` +
      `&populate[image][fields][1]=alternativeText&populate[image][fields][2]=formats&populate[image][fields][3]=blurhash` +
      `&fields[4]=publishedAt&populate[categories]=true&sort[6]=publishedAt:desc`

    return slug
      ? `${baseQuery}&filters[categories][slug][$eq]=${slug}`
      : baseQuery;
  };

  const {
    data,
    isLoading: articleLoading,
    isError: articleError,
    error: articleErrorData,
  } = useQuery({
    queryKey: ["article-data", selectedSlug, currentPage],
    queryFn: () => fetchPaginatedList(getQueryString(selectedSlug), currentPage),
    staleTime: 5000,
  });

  const allArticles = data?.data || [];
  const paginationMeta = data?.meta?.pagination;

  const handleCategorySelect = (category: Category | "All") => {
    if (category === "All") {
      setActiveCategory("All");
      setSelectedSlug("");
    } else {
      setActiveCategory(category.name);
      setSelectedSlug(category.slug);
    }
    setCurrentPage(1);
  };

  return (
    <>
      <div className="mt-16 w-full lg:block hidden fixed top-0 z-20 ">
        <MegaMenu />
      </div>
      <div className="mx-auto sm:mt-28 mt-16 px-2 sm:px-4">
        <div className="sticky top-[64px] lg:top-[112px] z-10 bg-white border-b border-slate-200 border">

          <div className="pt-2 px-2 sm:px-2 text-2xl font-medium">
            <h1>{selectedSlug ? activeCategory : "All"} Articles</h1>
          </div>

          {/* Large screen */}
          <div className="lg:flex flex-wrap justify-start gap-1.5 pt-2 px-2 sm:px-2 overflow-y-auto hidden">
            <button
              key="all"
              onClick={() => handleCategorySelect("All")}
              className={`px-3 py-1 rounded-md border border-gray-300 text-xs font-semibold transition-colors mt-1
            ${activeCategory === "All"
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white hover:bg-gray-50"
                }`}
            >
              All
            </button>

            {catdata.map((category: Category) => (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category)}
                className={`px-3 py-1 rounded-md border border-gray-300 text-xs font-semibold transition-colors whitespace-nowrap  mb-1
              ${activeCategory === category.name
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white hover:bg-gray-50"
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Small screen */}
          <CategorySelectMobile
            catdata={catdata}
            activeCategory={activeCategory}
            onCategorySelect={(val) => {
              if (val === "All") {
                handleCategorySelect("All");
              } else {
                const found = catdata.find((c) => c.name === val);
                handleCategorySelect(found ?? "All");
              }
            }}
          />

        </div>


        <div className="flex gap-4 lg:gap-8">
          <div className="flex-1 mt-2 w-full">
            {articleLoading ? (
              <div className="w-full h-96 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : articleError ? (
              <div className="text-center py-8">
                <p className="text-red-500">Error loading articles</p>
                <p className="text-sm text-gray-500">
                  {articleErrorData instanceof Error ? articleErrorData.message : "Unknown error"}
                </p>
              </div>
            ) : !allArticles.length ? (
              <div className="text-center py-8">
                <p className="text-gray-500">No articles found</p>
              </div>
            ) : (
              <div className="border rounded-lg shadow-inner p-4 mb-4">


                <div className="space-y-4">
                  {allArticles.map((article: any) => (
                    <PostList key={article.id} post={article} href="/articles" />
                  ))}
                </div>

                {paginationMeta?.pageCount > 1 && (
                  <div className="flex justify-center mt-6">
                    <Pagination
                      currentPage={paginationMeta?.page || 1}
                      totalPages={paginationMeta?.pageCount || 1}
                      onPageChange={setCurrentPage}
                      itemType="Articles"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hidden lg:block mr-2 w-72 space-y-6">
            <Card className="p-0 mt-2 overflow-hidden">
              <ImageSlider />
            </Card>

            <Card className="p-6 bg-slate-50 mt-2 border border-green-100">
              <h3 className="text-lg font-semibold mb-2">
                Finding for Colleges, Exams and Courses?
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Find insights & recommendations on colleges, exams and courses!
              </p>
              <button className="w-full bg-blue-500 text-white rounded-md py-2 text-sm font-medium">
                Get Started
              </button>
              <div className="mt-4 text-center text-sm text-gray-600">
                <p>On OnlyEdu, get access to</p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="text-center">
                    <div className="font-bold">25k+</div>
                    <div className="text-xs">Colleges</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">480+</div>
                    <div className="text-xs">Exams</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">690+</div>
                    <div className="text-xs">Courses</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogIndexPage;