"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRightIcon, MapPinIcon } from "lucide-react";

import { useIPLocation } from "@/hooks/ip-location";
import type { Institution, streams } from "@/types/types";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchCachedTableData } from "@/utils/utils";

const UniversitiesRailSlider = dynamic(
  () => import("./universities-rail-slider"),
  {
    ssr: false,
    loading: () => <SliderSkeleton />,
  }
);

const CITY_OPTIONS = [
  { label: "All India", value: "all-india" },
  { label: "Mumbai", value: "mumbai" },
  { label: "New Delhi", value: "new-delhi" },
  { label: "Chennai", value: "chennai" },
  { label: "Pune", value: "pune" },
  { label: "Hyderabad", value: "hyderabad" },
  { label: "Bangalore", value: "bangalore" },
] as const;

const STREAM_OPTIONS: streams[] = [
  { id: 37, slug: "architecture", title: "Architecture" },
  { id: 28, slug: "dental", title: "Dental" },
  { id: 24, slug: "arts", title: "Arts" },
  { id: 17, slug: "finanace", title: "Finanace" },
  { id: 1, slug: "engineering", title: "Engineering" },
  { id: 31, slug: "hotel-management", title: "Hotel Management" },
  { id: 3, slug: "management", title: "MBA" },
  { id: 34, slug: "mass-communications", title: "Mass Communications" },
  { id: 2, slug: "medical", title: "Medical" },
  { id: 23, slug: "science", title: "Science" },
  { id: 36, slug: "veterinary-sciences", title: "Veterinary Sciences" },
  { id: 12, slug: "pharmacy", title: "Pharmacy" },
  { id: 10, slug: "law", title: "Law" },
  { id: 35, slug: "commerce", title: "Commerce" },
  { id: 9, slug: "design", title: "Design" },
];

interface UniversitiesRailProps {
  initialData: Institution[];
}

function formatCityLabel(cityValue: string) {
  if (cityValue === "all-india") return "India";

  return cityValue
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function SliderSkeleton() {
  return (
    <div className="w-full sm:px-4 sm:pl-0">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="min-h-[220px] animate-pulse rounded-xl border bg-white"
          />
        ))}
      </div>
    </div>
  );
}

export default function UniversitiesRail({
  initialData,
}: UniversitiesRailProps) {
  const {
    city,
    loading: locationLoading,
    error: locationError,
    refreshLocation,
  } = useIPLocation();

  const [selectedCity, setSelectedCity] = useState<string>("all-india");
  const [selectedStream, setSelectedStream] = useState<string>("management");
  const [universities, setUniversities] = useState<Institution[]>(initialData);
  const [isLoading, setIsLoading] = useState(false);

  const didMountRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!city || locationLoading) return;

    const matchedCity = CITY_OPTIONS.find(
      (item) => item.label.toLowerCase() === city.toLowerCase()
    );

    if (matchedCity && matchedCity.value !== selectedCity) {
      setSelectedCity(matchedCity.value);
    }
  }, [city, locationLoading]);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const fetchUniversities = async () => {
      setIsLoading(true);

      try {
        const params = new URLSearchParams({
          "pagination[page]": "0",
          "pagination[pageSize]": "25",
          "filters[section]": "slider",
        });

        if (selectedCity !== "all-india") {
          params.append("filters[indian_city][slug][$eq]", selectedCity);
        }

        if (selectedStream) {
          params.append("filters[streams][slug][$eq]", selectedStream);
        }

        const response = await fetchCachedTableData(
          `/api/universityyys?${params.toString()}`,
        );

        if (!controller.signal.aborted) {
          setUniversities(response?.data || []);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Failed to fetch universities:", error);
          setUniversities([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchUniversities();

    return () => {
      controller.abort();
    };
  }, [selectedCity, selectedStream]);

  const streamLabel = useMemo(() => {
    return (
      STREAM_OPTIONS.find((item) => item.slug === selectedStream)?.title ||
      selectedStream
    );
  }, [selectedStream]);

  return (
    <div className="md:px-8 lg:px-12">
      <div className="container mb-6 max-w-[1300px] rounded-lg border border-blue-200 bg-blue-50/70 py-6 shadow-lg md:mt-6 md:py-9">
        <div className="container max-w-[1300px]">
          <div className="mb-4 flex flex-col items-start justify-between gap-4 px-4 md:flex-row md:items-center">
            <div className="mt-4 flex w-full items-center gap-2 md:mt-0">
              <h2 className="flex items-center gap-2 text-lg font-semibold md:text-xl">
                <MapPinIcon className="text-primary" />
                {locationLoading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 animate-spin text-primary"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Finding colleges near you...
                  </span>
                ) : (
                  `Top ${streamLabel} Colleges in ${formatCityLabel(selectedCity)}`
                )}
              </h2>
            </div>

            <div className="flex w-full flex-col items-start font-semibold sm:flex-row sm:justify-between md:justify-end md:gap-4">
              <Select value={selectedStream} onValueChange={setSelectedStream}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select stream" />
                </SelectTrigger>

                <SelectContent className="font-semibold">
                  {STREAM_OPTIONS.map((stream) => (
                    <SelectItem key={stream.id} value={stream.slug}>
                      {stream.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Link href={`/universities/${selectedStream}`}>
                <Button
                  variant="link"
                  className="text-primary p-0 font-semibold underline-offset-8 md:p-2"
                >
                  View All {streamLabel} Colleges
                  <ChevronRightIcon className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <ScrollArea className="mb-6 ml-2 flex w-full whitespace-nowrap pb-2">
            {CITY_OPTIONS.map((cityOption) => (
              <Button
                key={cityOption.value}
                variant={
                  selectedCity === cityOption.value ? "default" : "outline"
                }
                className={`mb-2 mr-2 h-7 rounded-full border px-2 py-2 text-xs ${
                  selectedCity === cityOption.value
                    ? "bg-blue-500 hover:bg-blue-400"
                    : ""
                }`}
                onClick={() => setSelectedCity(cityOption.value)}
              >
                {cityOption.label}
              </Button>
            ))}
            <ScrollBar orientation="horizontal" />
          </ScrollArea>

          {/* {locationError && (
            <div className="mb-4 flex items-center gap-2 px-4 text-sm text-red-500">
              <span>Couldn't detect your location. Showing all colleges.</span>
              <Button
                variant="outline"
                size="sm"
                onClick={refreshLocation}
                className="text-xs"
              >
                Retry
              </Button>
            </div>
          )} */}

          {isLoading ? (
            <SliderSkeleton />
          ) : (
            <div className="flex flex-col gap-y-5">
              <div className="w-full sm:px-4 sm:pl-0">
                <UniversitiesRailSlider
                  universities={universities}
                  selectedStream={selectedStream}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}