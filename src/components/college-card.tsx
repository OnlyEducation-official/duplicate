"use client";

import { Institution } from "@/types/types";
import { BookmarkIcon, MapPinIcon } from "lucide-react";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const FALLBACK_URL =
  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/campus_506059378c.png";

function formatPackage(amount: number): string {
  if (amount >= 1e7) return `${(amount / 1e7).toFixed(1)} Cr`;
  if (amount >= 1e5) return `${(amount / 1e5).toFixed(1)} LPA`;
  if (amount >= 1e3) return `${(amount / 1e3).toFixed(1)}K`;
  return `${amount}`;
}

export const CollegeCard = React.memo(function CollegeCard({
  university,
}: {
  university: Institution;
}) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  // ✅ memoized calculations
  const { feeValue, course } = useMemo(() => {
    const firstFee = Array.isArray(university.fees)
      ? university.fees[0]
      : null;

    return {
      feeValue: firstFee?.fees || 0,
      course: firstFee?.course || "-",
    };
  }, [university.fees]);

  const logoSource =
    typeof university.logo === "string"
      ? university.logo
      : FALLBACK_URL;

  return (
    <article className="bg-white rounded-lg p-3 shadow-sm border border-blue-100 hover:shadow-lg transition-shadow duration-200">
      
      {/* Header */}
      <Link href={`/university/${university.slug}`}>
        <div className="flex items-start gap-3 mb-2 border-b pb-2">
          
          {/* ✅ Optimized image */}
          <Image
            src={logoSource}
            alt={`${university.title} logo`}
            width={48}
            height={48}
            className="object-contain border shrink-0"
          />

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm sm:text-base text-blue-800 leading-tight mb-1 line-clamp-1">
              {university.title}
            </h3>

            <div className="flex items-center gap-1 text-xs sm:text-sm">
              <MapPinIcon className="h-3 w-3 text-gray-500 shrink-0" />
              <span className="text-black truncate font-medium">
                {university.state}
              </span>
              <span className="text-gray-400">•</span>
              <span className="font-medium truncate text-black">
                {university.indian_city}
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="text-xs sm:text-sm mb-4 space-y-2">
        <p>
          <span className="font-medium text-black">
            Highest Package:
          </span>{" "}
          <span className="text-gray-600">
            ₹{" "}
            {university.highest_packagee
              ? formatPackage(Number(university.highest_packagee))
              : "N/A"}
          </span>
        </p>

        <p>
          <span className="font-medium text-black">
            Total Fees:
          </span>{" "}
          <span className="text-gray-600">
            ₹ {formatPackage(feeValue)} - {course}
          </span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        
        {/* ✅ stop propagation */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            setIsBookmarked((prev) => !prev);
          }}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          <BookmarkIcon
            className={`h-4 w-4 ${
              isBookmarked
                ? "fill-primary text-primary"
                : "text-gray-500"
            }`}
          />
        </button>

        <Link
          href={`/university/${university.slug}`}
          className="flex-1 text-center bg-blue-500 hover:bg-blue-400 text-white px-4 py-2 rounded-md text-xs sm:text-sm font-medium"
        >
          View college
        </Link>
      </div>
    </article>
  );
});