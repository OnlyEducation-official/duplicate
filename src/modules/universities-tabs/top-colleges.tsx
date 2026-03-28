"use client";

import React, { useRef, useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import GetFees, { formatPackage } from "@/types/getFees";
import { fetchCachedTableData } from "@/utils/utils";
import { Institution } from "@/types/types";

// types assumed
type Stream = "engineering" | "medical" | "mba" | string;

type allStreams = {
  name:string;
  value:string;
}

const streamOptions = [
  {
    name:'Engineering',
    value:'engineering'
  },
  {
    name:'Management',
    value:'management'
  },
  {
    name:'Medical',
    value:'medical'
  },
  {
    name:'Law',
    value:'law'
  },
  {
    name:'Pharmacy',
    value:'pharmacy'
  }
]

const FALLBACK_URL =
  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/campus_506059378c.png";

const buildQuery = (stream: Stream) => `/api/universityyys
?fields[0]=title
&fields[1]=slug
&populate[ranking][fields][0]=stream
&populate[ranking][fields][1]=rank
&filters[ranking][stream][$eq]=${stream}
&filters[streams][slug][$eq]=${stream}
&filters[ranking][rank][$lt]=10
&filters[ranking][year][$notNull]=true
&pagination[page]=0
&pagination[pageSize]=10
&populate[logo][populate]=true
&populate[state][fields][0]=title
&populate[indian_city][fields][0]=title
&populate[fees][populate][feesSection][populate][stream]=true
&filters[section]=top-rank`;

const CollegeRow = React.memo(
  ({
    college,
    index,
    selectedStream,
  }: {
    college: Institution;
    index: number;
    selectedStream: Stream;
  }) => {
    const logoSource =
      (typeof college.logo === "string" ? college.logo : undefined) ||
      FALLBACK_URL;

    return (
      <tr className="group odd:bg-white even:bg-slate-50/50 hover:bg-slate-50/80 transition-colors">
        {/* Rank */}
        <td className="w-max text-center align-middle">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 text-sm font-semibold">
            {index + 1}
          </span>
        </td>

        {/* College */}
        <td className="w-max">
          <Link
            href={`/university/${college.slug}`}
            className="flex items-center gap-3 sm:gap-4 w-max"
          >
            <div className="relative rounded-full p-0.5 ring-1 ring-slate-200">
              <Image
                src={logoSource}
                alt={college.title || "College logo"}
                className="rounded-full object-cover"
                width={44}
                height={44}
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                {college.title}
              </h3>
              <p className="text-xs text-slate-500">
                {college.indian_city}, {college.state}
              </p>
            </div>
          </Link>
        </td>

        {/* Fees */}
        <td className="w-max text-center whitespace-nowrap align-middle">
          <GetFees fees={college.fees} stream={selectedStream} />
        </td>

        {/* Highest Package */}
        <td className="w-max text-center whitespace-nowrap align-middle">
          {college.highest_packagee ? (
            <span className="inline-flex items-baseline gap-1 px-3 py-1 text-slate-900">
              <span className="text-slate-400 text-xs">₹</span>
              <span className="text-sm sm:text-base font-semibold tracking-tight tabular-nums">
                {formatPackage(parseInt(college.highest_packagee))}
              </span>
            </span>
          ) : (
            <span className="text-slate-400">—</span>
          )}
        </td>
      </tr>
    );
  }
);

const TopColleges = ({ data }: { data: Institution[] }) => {
  const [selectedStream, setSelectedStream] =
    useState<Stream>("engineering");
  const [colleges, setColleges] = useState<Institution[]>(data);
  const [isLoading, setIsLoading] = useState(false);

  const cache = useRef<Record<string, Institution[]>>({});
  const [isPending, startTransition] = useTransition();

  const fetchCollegesData = async (stream: Stream) => {
    // cache hit
    if (cache.current[stream]) {
      setColleges(cache.current[stream]);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetchCachedTableData(buildQuery(stream));
      const collegeData = response?.data || [];

      if (Array.isArray(collegeData)) {
        cache.current[stream] = collegeData;
        setColleges(collegeData);
      } else {
        setColleges([]);
      }
    } catch (error) {
      console.error("Error fetching colleges:", error);
      setColleges([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStreamChange = (stream: allStreams) => {
    if (stream.value === selectedStream) return;

    setSelectedStream(stream.value);

    startTransition(() => {
      fetchCollegesData(stream.value);
    });
  };

  return (
    <section className="relative border-b md:px-8 lg:px-12">
      <div className="px-8 mx-auto max-w-7xl py-6 sm:py-10 space-y-6">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
          Top Rank Colleges
        </h2>

        {/* Stream Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {streamOptions.map((stream) => (
            <button
              key={stream.value}
              onClick={() => handleStreamChange(stream)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedStream === stream.value
                  ? "bg-blue-600 text-white"
                  : "bg-white border text-gray-700 hover:bg-gray-50"
              }`}
            >
              {/* {stream.charAt(0).toUpperCase() + stream.slice(1)} */}
              {stream.name}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="text-xs sm:text-sm uppercase text-slate-700">
                <th className="text-center py-3">NIRF Rank</th>
                <th className="text-left">College</th>
                <th className="text-center">Fees</th>
                <th className="text-center">Highest Package</th>
              </tr>
            </thead>

            <tbody>
              {isLoading || isPending ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : colleges.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-500">
                    No colleges found for{" "}
                    <span className="font-medium">
                      {selectedStream}
                    </span>
                  </td>
                </tr>
              ) : (
                colleges.map((college, index) => (
                  <CollegeRow
                    key={college.slug}
                    college={college}
                    index={index}
                    selectedStream={selectedStream}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default TopColleges;