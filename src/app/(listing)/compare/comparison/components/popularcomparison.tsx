import React, { useState } from "react";
import { School, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import MeiliSearch from "meilisearch";
import { College } from "@/types/types";
import {
  suggestions,
  categories,
  type Category,
  type CollegePair,
  type Suggestion,
  type SuggestionsByCategory,
} from "../data/suggestions";
import { addNewCoursesAndFees } from "@/utils/utils";

interface PopularComparisonsProps {
  onCompare: (colleges: College[]) => void;
}

const PopularComparisons: React.FC<PopularComparisonsProps> = ({
  onCompare,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("Engineering");

  // const searchClient = new MeiliSearch({
  //   host: process.env.MEILISEARCH_URL || "https://search.onlyeducation.co.in",
  //   apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY,
  // });

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value as Category);
    setCurrentSlide(0); // Reset slide position when category changes
  };

  // const collegesIndex = searchClient.index("universityyy");

  // Dynamic cards per view based on screen size
  const getCardsPerView = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return 1; // mobile
      if (window.innerWidth < 1024) return 2; // tablet
      return 4; // desktop
    }
    return 4; // default to desktop on server
  };

  const getMaxSlides = (suggestions: Suggestion[]) => {
    const cardsPerView = getCardsPerView();
    return Math.max(0, Math.ceil(suggestions.length - cardsPerView));
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) =>
      Math.min(getMaxSlides(suggestions[selectedCategory]), prev + 1),
    );
  };

  const handleCompareClick = async (pair: any, index: number) => {
    setIsLoading(index);
    try {
      const collegePromises = pair.map(async (college: any) => {
        const collegeSlug = college.slug;

        const res = await fetch("/api/comparison", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ collegeSlug }),
        });

        const exactMatch = await res.json();

        // const searchResult = await collegesIndex.search(college.title, {
        //   limit: 5,
        // });

        // const exactMatch = searchResult.hits.find(
        //   (hit: any) => hit.title.toLowerCase() === college.title.toLowerCase()
        // );

        if (!exactMatch) {
          throw new Error(`College not found: ${college.title}`);
        }

        // ✅ Enrich the exact match with full course data
        const enrichedCollege = await addNewCoursesAndFees(
          exactMatch as College,
        );

        return enrichedCollege;
      });

      const completeCollegeData = await Promise.all(collegePromises);

      if (completeCollegeData.every((college) => college)) {
        onCompare(completeCollegeData);
      }
    } catch (error) {
      console.error("Error fetching college data:", error);
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 mb-5">
      <h1 className="mt-2 text-center text-xl sm:text-2xl font-semibold text-gray-800 tracking-tight">
        Popular College Comparisons
      </h1>
      <p className="text-center text-sm text-gray-500 mt-1">
        Compare top colleges across streams instantly
      </p>

      {/* Responsive Category Selection */}
      <div className="mt-2 flex justify-center">
        <Tabs
          value={selectedCategory}
          onValueChange={handleCategoryChange}
          className="w-full"
        >
          <TabsList
            className="
        relative flex items-center gap-1

        bg-gray-100/80 backdrop-blur-md
        py-7 rounded-2xl

        border border-gray-200
        shadow-sm
    mx-auto
        w-fit
      "
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <TabsTrigger
                  key={category}
                  value={category}
                  className={`
              relative px-5 py-2.5 text-sm font-medium rounded-xl

              transition-all duration-300 ease-in-out

              ${
                isActive
                  ? `
                    bg-white text-gray-900
                    shadow-md
                    
                  `
                  : `
                    text-gray-500
                    hover:text-gray-800
                    hover:bg-white/60
                  `
              }
            `}
                >
                  {/* Active Glow Effect */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 opacity-60 blur-[6px] -z-10" />
                  )}

                  {category}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
      </div>

      {/* Responsive Comparison Cards Grid */}
      <div className="relative mt-6">
        {currentSlide > 0 && (
          <button
            onClick={handlePrevSlide}
            className="
    absolute -left-3 top-1/2 -translate-y-1/2 z-10

    w-9 h-9 flex items-center justify-center
    rounded-full bg-white border border-gray-200

    shadow-md hover:shadow-lg hover:bg-gray-50
    transition
  "
          >
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        )}

        {currentSlide < getMaxSlides(suggestions[selectedCategory]) && (
          <button
            onClick={handleNextSlide}
            className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center
    rounded-full bg-white border border-gray-200

    shadow-md hover:shadow-lg hover:bg-gray-50
    transition"
          >
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Responsive Cards Container */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${
                currentSlide * (100 / getCardsPerView())
              }%)`,
            }}
          >
            {suggestions[selectedCategory].map((suggestion, index) => (
              <div
                key={index}
                className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 px-2 py-2"
              >
                <Card
                  className="
    group relative overflow-hidden
    border border-gray-200
    bg-white
    rounded-2xl

    transition-all duration-300
    hover:-translate-y-1 hover:shadow-xl hover:border-blue-200
  "
                >
                  <div className="p-4 sm:p-5">
                    {/* Top Gradient Glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-blue-50 via-transparent to-purple-50" />

                    <div className="relative">
                      {/* College Pair */}
                      <div className="flex items-center justify-between gap-3">
                        {suggestion.pair.map((college, idx) => (
                          <React.Fragment key={idx}>
                            <div className="flex flex-col items-center flex-1 text-center">
                              {/* Logo */}
                              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-xl bg-gray-50 border mb-2">
                                {college.logo ? (
                                  <img
                                    src={college.logo}
                                    alt={college.title}
                                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                                  />
                                ) : (
                                  <School className="w-5 h-5 text-gray-400" />
                                )}
                              </div>

                              {/* Title */}
                              <div className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2">
                                {college.title}
                              </div>

                              {/* Rating */}
                              {college.rating && (
                                <div className="flex items-center mt-1 gap-1">
                                  <span className="text-xs font-semibold text-gray-700">
                                    {college.rating}
                                  </span>
                                  <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        className={`w-3 h-3 ${
                                          star <= college.rating
                                            ? "text-yellow-400 fill-yellow-400"
                                            : "text-gray-300"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* VS Badge */}
                            {idx === 0 && (
                              <div className="flex flex-col items-center justify-center">
                                <div className="px-2 py-1 text-[10px] font-semibold rounded-full bg-[#fb923c] text-white shadow-sm">
                                  VS
                                </div>
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Divider */}
                      <div className="my-4 h-px bg-gray-100" />

                      {/* Button */}
                      <Button
                        onClick={() =>
                          handleCompareClick(suggestion.pair, index)
                        }
                        className="
          w-full h-9 text-sm font-medium

          bg-[#fb923c] text-white
          hover:bg-[#fb923c]

          transition-all duration-200
          rounded-lg
        "
                        disabled={isLoading === index}
                      >
                        {isLoading === index ? (
                          <span className="flex items-center justify-center gap-2">
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Loading
                          </span>
                        ) : (
                          "Compare Now"
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularComparisons;
