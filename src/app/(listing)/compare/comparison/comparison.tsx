"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ComparisonTabs } from "./components/comparisontabs";
import { ComparisonTable } from "./components/coparisontable";
import { SearchSlot } from "./components/SearchSlot";
import { College } from "@/types/types";
import PopularComparisons from "./components/popularcomparison";
// import MeiliSearch from "meilisearch";
import { Button } from "@/components/ui/button";
import { ChevronUp } from "lucide-react";
import { fetchCachedData } from "@/utils/utils";
import { checkAuth } from "@/lib/auth";
import { addNewCoursesAndFees } from "@/utils/utils";

interface ComparisonTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
interface SearchSlotProps {
  index: number;
  selectedCollege: College | null;
  onSelect: (college: College) => void;
  onRemove: () => void;
}
interface StreamData {
  id: number;
  slug: string;
  title: string;
}

export default function Comparison({ maxColleges = 4 }) {
  const [selectedColleges, setSelectedColleges] = useState<(College | null)[]>(
    Array(maxColleges).fill(null),
  );
  const [activeTab, setActiveTab] = useState("Rankings");
  const [showJumpButton, setShowJumpButton] = useState(false);
  const [currentStream, setCurrentStream] = useState("");
  const [streamsData, setStreamsData] = useState<StreamData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [authentic, setAuthentic] = useState(false);
  const desktopSearchSlotsRef = useRef<HTMLDivElement>(null);
  const mobileSearchSlotsRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      const navstreamQuery = `/api/streams?fields[0]=slug&fields[1]=title`;
      const navStreamData = await fetchCachedData(navstreamQuery);
      setStreamsData(navStreamData?.data || []);
    };

    fetchData();

    const initializeFromURL = async () => {
      if (typeof window !== "undefined") {
        const searchParams = new URLSearchParams(window.location.search);

        const collegeSlug = searchParams.get("college");
        const currentStream = searchParams.get("stream");

        if (collegeSlug || currentStream) {
          setCurrentStream(currentStream || "");

          const res = await fetch("/api/comparison", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ collegeSlug }),
          });

          const college = await res.json();

          // const searchClient = new MeiliSearch({
          //   host: process.env.MEILISEARCH_URL || "https://search.onlyeducation.co.in",
          //   apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY,
          // });

          // const collegesIndex = searchClient.index("universityyy");

          try {
            // const result = await collegesIndex.search<College>(collegeSlug, {
            //   limit: 1,
            // });

            if (college) {
              // let college = result.hits[0];

              // ✅ Place in the first empty slot
              const emptySlotIndex = selectedColleges.findIndex(
                (slot) => slot === null,
              );
              if (emptySlotIndex !== -1) {
                handleSelectCollege(college, emptySlotIndex);
              }
            }

            // Remove query params from URL
            window.history.replaceState({}, "", window.location.pathname);
          } catch (error) {
            console.error("Error fetching college:", error);
          }
        }
      }
    };

    initializeFromURL();
  }, []);

  useEffect(() => {
    const f = async () => {
      const { authenticated, user } = await checkAuth();
      setAuthentic(authenticated);
    };

    f();
  }, []);

  const handleSelectCollege = async (college: College, index: number) => {
    const newCollege = await addNewCoursesAndFees(college);
    const newSelectedColleges = [...selectedColleges];
    newSelectedColleges[index] = newCollege;
    setSelectedColleges(newSelectedColleges);
  };

  const handleRemoveCollege = (index: number) => {
    const newSelectedColleges = [...selectedColleges];
    newSelectedColleges[index] = null;
    setSelectedColleges(newSelectedColleges);
  };

  const handleSuggestedCompare = (collegePair: College[]) => {
    // Reset the selection first
    const newSelectedColleges = Array(maxColleges).fill(null);

    // Add the fetched colleges to the first slots
    collegePair.forEach((college, index) => {
      if (college) {
        newSelectedColleges[index] = college;
      }
    });

    setSelectedColleges(newSelectedColleges);

    // If on mobile, show the jump button
    if (window.innerWidth < 768) {
      setShowJumpButton(true);
    } else {
      // On desktop, use the regular scroll
      desktopSearchSlotsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Function to handle jump button click
  const handleJumpToSearch = () => {
    if (mobileSearchSlotsRef.current) {
      mobileSearchSlotsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Hide the button after scrolling
      setShowJumpButton(false);
    }
  };

  const ok = (slug: string) => {
    if (typeof window !== "undefined") {
      const query = `college=${encodeURIComponent("")}&stream=${encodeURIComponent(slug)}`;
      window.location.href = `/compare?${query}`;
    }
  };

  return (
    <div className="mt-10">
      <div className="relative isolate overflow-hidden">
        {/* Background Design - Adjusted for mobile */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-100 to-white opacity-80" />
        <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-blue-600/10 ring-1 ring-blue-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 sm:pt-16">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            {/* Left Content - Mobile optimized */}

            <div className="relative z-10 py-2 text-center lg:text-left">
              <div className="flex items-center gap-2 mb-4 sm:mb-6 justify-center lg:justify-start">
                <div className="mt-5 sm:mt-0 flex h-6 items-center space-x-1.5 rounded-full bg-white px-3 border border-orange-400 text-sm font-medium text-orange-500 animate-in slide-in-from-left duration-1000">
                  <span>✨ Smart Compare</span>
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight">
                Compare Colleges
                <span className="block text-orange-500 mt-1">
                  Make Better Decisions
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-9 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Compare up to {maxColleges} colleges side by side and analyze
                everything from rankings and placements to fees and facilities.
                Make an informed choice for your future.
              </p>

              {/* Statistics - Mobile grid */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-md mx-auto lg:mx-0">
                <div className="bg-white/50 p-3 rounded-lg">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">
                    100%
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Verified Data
                  </div>
                </div>
                <div className="bg-white/50 p-3 rounded-lg">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">
                    600+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Exams & Courses
                  </div>
                </div>
                <div className="bg-white/50 p-3 rounded-lg">
                  <div className="text-lg sm:text-xl font-bold text-gray-900">
                    25k+
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Colleges
                  </div>
                </div>
                <div></div>
              </div>
            </div>

            {/* Right Content - Features Grid - Mobile optimized */}
            <div className="relative mt-8 lg:-mt-14 hidden sm:block">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:justify-between gap-3 sm:gap-4">
                {[
                  { icon: "🎯", title: "Rankings" },
                  { icon: "💰", title: "Fees" },
                  { icon: "🎓", title: "Placements" },
                  { icon: "🏢", title: "Facilities" },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl sm:rounded-3xl shadow-md border border-orange-100 hover:shadow-lg hover:border-blue-100 transition-all duration-200 flex flex-col items-center justify-center text-center p-4 sm:h-28 sm:w-28"
                  >
                    <div className="text-xl sm:text-2xl mb-2">
                      {feature.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 text-xs sm:text-sm">
                      {feature.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="w-full max-w-md mx-auto px-4 mb-10">
        <label
          htmlFor="streamSelect"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Choose a Stream
        </label>
        <select
          id="streamSelect"
          value={currentStream}
          onChange={(e) => ok(e.target.value)}
          className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-500 bg-white text-gray-800"
        >
          <option value="">-- Select Stream --</option>
          {streamsData
            .filter((stream) =>
              stream.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((stream) => (
              <option key={stream.id} value={stream.slug}>
                {stream.title}
              </option>
            ))}
        </select>
      </div> */}

      {showJumpButton && (
        <div className="md:hidden fixed bottom-4 right-4 z-50 animate-bounce">
          <Button
            onClick={handleJumpToSearch}
            className="rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg flex items-center gap-2 px-4 py-2"
          >
            <ChevronUp className="w-4 h-4" />
            Jump to Search
          </Button>
        </div>
      )}

      {/* Search Slots - Mobile responsive grid */}
      <div
        ref={mobileSearchSlotsRef}
        className="grid p-5 max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 md:hidden gap-6 mb-7 -mt-4"
      >
        {Array(2)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className={cn(
                "bg-white rounded-xl transition-all duration-300",
                !selectedColleges[index]
                  ? "border-2 bg-gray-50 border-dashed shadow-lg border-gray-400 hover:border-blue-300 hover:bg-blue-50/50"
                  : "border-2 border-dashed shadow-lg border-gray-400 hover:shadow-md",
              )}
            >
              <div className="p-6">
                <SearchSlot
                  index={index}
                  selectedCollege={selectedColleges[index]}
                  onSelect={(college) => handleSelectCollege(college, index)}
                  onRemove={() => handleRemoveCollege(index)}
                  allSelectedColleges={selectedColleges}
                />
              </div>
            </div>
          ))}
      </div>

      {/* Desktop view (4 colleges) */}
      <div
        ref={desktopSearchSlotsRef}
        className="hidden md:grid p-5 max-w-7xl mx-auto grid-cols-2 lg:grid-cols-4 gap-6 mb-7 -mt-4"
      >
        {Array(maxColleges)
          .fill(null)
          .map((_, index) => (
            <div
              key={index}
              className={cn(
                "bg-white rounded-xl transition-all duration-300 h-fit md:w-full md:h-full lg:w-fit lg:h-fit",
                !selectedColleges[index]
                  ? "border-2 bg-gray-50 border-dashed shadow-lg border-gray-400 hover:border-blue-300 hover:bg-blue-50/50"
                  : "border-2 border-dashed shadow-lg border-gray-400 hover:shadow-md",
              )}
            >
              <div className="p-5 w-auto h-auto ">
                <SearchSlot
                  index={index}
                  selectedCollege={selectedColleges[index]}
                  onSelect={(college) => handleSelectCollege(college, index)}
                  onRemove={() => handleRemoveCollege(index)}
                  allSelectedColleges={selectedColleges}
                />
              </div>
            </div>
          ))}
      </div>

      {/* Comparison Section - Mobile optimized */}
      <div className="max-w-7xl mx-auto px-4 mb-5 pb-6">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <ComparisonTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="overflow-x-auto">
            <ComparisonTable
              type={activeTab}
              colleges={selectedColleges.filter(
                (college): college is College => college !== null,
              )}
              stream={currentStream}
              authenticated={authentic}
            />
          </div>
        </div>
      </div>

      <PopularComparisons onCompare={handleSuggestedCompare} />
    </div>
  );
}
