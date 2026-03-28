"use client";

import React from "react";
import {
  MapPin,
  TrendingUp,
  Rocket,
  Landmark,
  IndianRupee,
  ArrowRightLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "./ui/button";
import { College } from "@/types/university-types";

const Stat = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) => (
  <div className="flex flex-col gap-1">
    <span className="text-[11px] text-gray-400 uppercase font-medium">
      {label}
    </span>

    <span className="inline-flex items-center gap-1 text-sm font-semibold text-gray-800">
      <Icon className="w-4 h-4 text-[#4d4b6b]/60" />
      {value}
    </span>
  </div>
);

const CollegeDetailCard = ({
  university,
  stream,
  idx,
}: {
  university: College;
  stream: string;
  idx: number;
}) => {
  const router = useRouter();

  const {
    logo,
    title,
    state,
    indian_city,
    accreditation,
    fees,
    slug,
    highest_packagee,
    average_packagee,
    rankings,
  } = university;

  const feeValue = fees?.[0]?.fees;

  const format = (num: number) => {
    if (!num) return "-";
    if (num >= 1e7) return `${(num / 1e7).toFixed(2)} Cr`;
    if (num >= 1e5) return `${(num / 1e5).toFixed(2)} L`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)} K`;
    return num.toLocaleString("en-IN");
  };

  return (
    <div
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => router.push(`/university/${slug}`)}
      className="
      group cursor-pointer
      bg-white border border-gray-200
      rounded-2xl
      transition-all duration-300
      hover:shadow-lg hover:border-[#4d4b6b]/20
      flex flex-col sm:flex-row lg:flex-row 
      "
    >
      {/* LEFT SIDE (Logo) */}
      <div className="flex justify-center sm:justify-center sm:w-[120px] lg:w-auto items-center p-2 lg:p-5 gap-4 relative">
        <div className="relative w-14 h-14 shrink-0">

          {/* Rank badge */}
          {rankings?.length > 0 && (
            <span
              className="
              absolute -top-2 -right-2
              text-[13px] font-bold
              px-2 py-[2px]
              rounded-full
              bg-[#f38222]
              text-white
              shadow
              "
            >
              #{rankings[0]?.rank}
            </span>
          )}

          <div className="w-14 h-14 rounded-xl border bg-white flex items-center justify-center">
            <Image
              src={logo || "/images/onlyEducation.svg"}
              alt={title}
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-px h-full bg-gray-200" />
      </div>

      {/* MIDDLE SECTION */}
      <div className="flex flex-col flex-1 py-5 px-3 gap-2">

        {/* TITLE */}
        <h2
          className="
          text-lg lg:text-xl
          font-semibold
          text-[#4d4b6b]
          group-hover:text-[#f38222]
          transition-colors
          line-clamp-2
          "
        >
          {title}
        </h2>

        {/* LOCATION */}
        <p className="flex items-center gap-1 text-sm text-gray-500">
          <MapPin className="w-4 h-4 text-[#f38222]" />
          {indian_city}, {state}
        </p>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-2 lg:gap-6 mt-3">

          <Stat
            icon={IndianRupee}
            label="Total Fees"
            value={feeValue ? `${format(Number(feeValue))}` : "-"}
          />

          <Stat
            icon={TrendingUp}
            label="Avg Package"
            value={
              average_packagee
                ? `${format(Number(average_packagee))}`
                : "-"
            }
          />

          <Stat
            icon={Rocket}
            label="Highest Package"
            value={
              highest_packagee
                ? `${format(Number(highest_packagee))}`
                : "-"
            }
          />

          <Stat
            icon={Landmark}
            label="Accreditation"
            value={accreditation || "-"}
          />
        </div>
      </div>

      {/* Divider before actions */}
      <div className="hidden lg:block w-px bg-gray-200 my-6" />

      {/* RIGHT ACTION SECTION */}
      <div className="flex max-[320px]:flex-col max-[320px]:items-center  sm:flex-col lg:flex-col sm:justify-center items-start sm:items-center gap-3 p-3 lg:p-5">

        <Button
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/university/${slug}`);
          }}
          className="
          bg-[#f38222]
          hover:bg-[#e3711f]
          text-white
          rounded-lg px-6
          "
        >
          View Details
        </Button>

        <Button
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/compare?college=${slug}&stream=${stream}`);
          }}
          className="
          flex items-center gap-2
          border-[#4d4b6b]/30
          text-[#4d4b6b]
          hover:bg-[#4d4b6b]
          hover:text-white
          "
        >
          <ArrowRightLeft className="w-4 h-4" />
          Compare
        </Button>
      </div>
    </div>
  );
};

export default CollegeDetailCard;