"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ImageAttributes } from "@/types/types";
import { fetchCachedData } from "@/utils/utils";

type TabType = "Colleges" | "Exams" | "Courses";

interface StreamItem {
  id: number;
  title: string;
  slug: string;
  streamIcon: ImageAttributes;

  universityyys?: { count: number };
  exams?: { count: number };
  coursees?: { count: number };
}

interface StrapiListResponse<T> {
  data: T[];
  meta?: any;
}

// Icon mapping object
const streamIconMap: { [key: string]: string } = {
  Agriculture: "🚜",
  Architecture: "🏛️",
  Arts: "🎨",
  Commerce: "💼",
  Computer: "💻",
  Dental: "🦷",
  Design: "✏️",
  Education: "📚",
  Engineering: "⚙️",
  School: "🏫",
  Law: "⚖️",
  Management: "📊",
  "Study Abroad": "🌐",
  Medical: "🩺",
  Paramedical: "🚑",
  Pharmacy: "💊",
  Science: "🔬",
  Veterinary: "🐾",
  University: "🏛️",
  "Information Technology": "💻",
  Competition: "⚔️",
  Media: "🎥",
  Finanace: "💵",
};

function getIcon(title: string): string {
  const lowerTitle = title.toLowerCase();
  const matchingKey = Object.keys(streamIconMap).find((key) =>
    lowerTitle.includes(key.toLowerCase()),
  );
  return matchingKey ? streamIconMap[matchingKey] : "📋";
}

function generateLink(tab: TabType, slug: string) {
  if (tab === "Colleges") return `/universities/${slug}`;
  if (tab === "Exams") return `/exams-list/${slug}`;
  return `/course-list/${slug}`;
}

async function fetchStreamsByTab(tab: TabType): Promise<StreamItem[]> {
  let query = "";

  if (tab === "Colleges") {
    query =
      "/api/streams?fields[0]=title&fields[1]=slug&populate[universityyys][count]=true&sort=id:asc&pagination[page]=1&pagination[pageSize]=50";
  } else if (tab === "Exams") {
    query =
      "/api/streams?fields[0]=title&fields[1]=slug&populate[exams][count]=true&sort=id:asc&pagination[page]=1&pagination[pageSize]=50";
  } else {
    query =
      "/api/streams?fields[0]=title&fields[1]=slug&populate[coursees][count]=true&sort=id:asc&pagination[page]=1&pagination[pageSize]=50";
  }

  const res = await fetchCachedData(query);

  return (res?.data ?? res) as StreamItem[];
}

export function StreamExplorer() {
  const [activeTab, setActiveTab] = useState<TabType>("Exams");

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["streams", activeTab],
    queryFn: () => fetchStreamsByTab(activeTab),
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    retry: 1,
    // placeholderData: keepPreviousData, // ✅ v5 replacement
  });

  const getCount = (item: StreamItem) => {
    if (activeTab === "Colleges") return item.universityyys?.count ?? 0;
    if (activeTab === "Exams") return item.exams?.count ?? 0;
    return item.coursees?.count ?? 0;
  };

  const filteredData = useMemo(() => {
    return (data ?? []).filter((stream: any) => getCount(stream) > 0);
  }, [data, activeTab]);

  return (
    <section className="border-b md:px-8 lg:px-12">
      <div className="px-4 sm:p-3 md:p-6 lg:p-8 py-5 sm:py-9 md:py-9">
        <h2 className="font-bold text-center mb-8 text-dark md:text-3xl text-xl sm:text-2xl pl-2 lg:pl-0">
          Explore College, Courses & Exams For You
        </h2>

        <div className="flex justify-center space-x-2 md:space-x-4 container">
          {(["Colleges", "Exams", "Courses"] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full border ${
                tab === activeTab
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              } transition duration-300 ease-in-out`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="py-6 md:py-9 mb-6 container max-w-[1300px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 md:gap-4">
          {isLoading ? (
            <div className="col-span-full text-center text-gray-500">
              Loading {activeTab}...
            </div>
          ) : error ? (
            <div className="col-span-full text-center text-red-500">
              Failed to load {activeTab}.
            </div>
          ) : filteredData.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              No data found for {activeTab}.
            </div>
          ) : (
            filteredData.map((stream) => (
              <Link
                key={stream.id}
                href={generateLink(activeTab, stream.slug)}
                className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition duration-300 ease-in-out transform hover:-translate-y-1 cursor-pointer"
              >
                <div>
                  <div className="text-4xl mb-4">{getIcon(stream.title)}</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {stream.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {getCount(stream)} {activeTab}
                    {isFetching ? "" : ""}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
