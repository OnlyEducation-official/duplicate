"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import parse from "html-react-parser";
import { Button } from "@/components/ui/button";

interface ListingDetailData {
  data: {
    id: number;
    content: string;
    title: string;
  }[];
}

interface Props {
  listingDetailData: ListingDetailData;
  state?: string;
  city?: string;
  stream?: string;
  ownership?: string;
  filter?: string;
}

const ExpandableArticle = ({
  listingDetailData,
  state,
  city,
  stream,
  ownership,
  filter,
}: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const sectionRef = React.useRef<HTMLDivElement | null>(null);
  const toggleExpand = () => {
    if (isExpanded) {
      const el = sectionRef.current;

      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 200;

        window.scrollTo({
          top: Math.max(0, top),
          behavior: "smooth",
        });
      }
    }

    setIsExpanded((prev) => !prev);
  };

  if (!listingDetailData?.data || listingDetailData.data.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-3  mb-2 border-gray-200 border-1 rounded-md">
        <h1 className="text-2xl font-semibold mb-1 text-gray-700 capitalize">
          Top {ownership} {stream} {filter}{" "}
          {city || state ? ` In ${city || state}` : ""}
        </h1>
      </div>
    );
  }

  return (
    <div
      ref={sectionRef}
      className="bg-white max-w-[1440px] mx-auto pb-3 p-3 min-[1440px]:p-0"
    >
      <div className="border border-gray-200 rounded-xl shadow-sm p-6 lg:p-8">

        {/* Title */}
        <h1 className="text-2xl lg:text-[26px] font-semibold text-[#4d4b6b] mb-3">
          {listingDetailData.data[0]?.title || "Top Colleges"}
        </h1>

        {/* Article Content */}
        <div className="space-y-1">

          <div
            className={`relative overflow-hidden transition-all duration-500 ${isExpanded ? "max-h-auto" : "max-h-[80px]"
              }`}
          >
            <div
              className={`
      text-gray-600 leading-relaxed text-[15px]
      max-w-full

      prose max-w-none

      prose-headings:text-[#4d4b6b]
      prose-headings:font-semibold
      prose-h1:text-xl
      prose-h2:text-lg
      prose-h3:text-base

      prose-p:my-2
      prose-p:leading-relaxed

      prose-strong:text-[#4d4b6b]
      prose-strong:font-semibold

      prose-ul:pl-5
      prose-ol:pl-5
      prose-li:my-1

      /* Table */
      prose-table:w-full
      prose-table:border-collapse
      prose-table:border
      prose-table:border-gray-300

      prose-th:bg-slate-50
      prose-th:text-[#4d4b6b]
      prose-th:font-semibold
      prose-th:p-3
      prose-th:border
      prose-th:border-gray-300

      prose-td:p-3
      prose-td:border
      prose-td:border-gray-300
      prose-td:text-gray-600

      prose-img:rounded-md
      prose-img:shadow-sm
      prose-img:max-w-full
      prose-img:h-auto

      prose-blockquote:border-l-4
      prose-blockquote:border-[#f38222]
      prose-blockquote:pl-4
      prose-blockquote:italic

      [&_*]:break-words
      [&_table]:whitespace-normal

      ${!isExpanded && "line-clamp-6"}
    `}
            >
              {parse(listingDetailData.data[0].content)}
            </div>
            {/* Gradient Fade */}
            {!isExpanded && (
              <div className="pointer-events-none absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent" />
            )}
          </div>

          {/* Read More Button */}
          <Button
            onClick={toggleExpand}
            aria-expanded={isExpanded}
            className="
        group
        flex items-center justify-end
        w-full

        bg-white
        hover:bg-white

        text-[#4d4b6b]
        hover:text-[#f38222]

        font-medium
        transition-all duration-200
      "
          >
            {isExpanded ? (
              <>
                Read Less
                <ChevronUp className="ml-1 w-4 h-4 transition-transform group-hover:-translate-y-[1px]" />
              </>
            ) : (
              <>
                Read More
                <ChevronDown className="ml-1 w-4 h-4 transition-transform group-hover:translate-y-[1px]" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpandableArticle;
