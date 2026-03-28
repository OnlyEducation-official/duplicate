"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Drawer } from "vaul";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { FixedSizeList as List } from "react-window";
import ResetButton from "../resetButton";
import { ArrowDownWideNarrow, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface FilterValue {
  id: number;
  title: string;
  slug: string;
  universityys?: {
    data: {
      id: number;
    }[];
  };
}

interface FilterData {
  data: FilterValue[];
}

interface Fees {
  id: number;
  title: string;
  slug: string;
}

interface FeesData {
  data: Fees[];
}

interface HighestPackage {
  id: number;
  title: string;
  slug: string;
}

interface HighestPackageData {
  data: HighestPackage[];
}

interface Props {
  ownership?: FilterData;
  indianStates?: FilterData;
  exam_level?: FilterData;
  extype?: FilterData;
  exams?: FilterData;
  city?: FilterData;
  modes?: FilterData;
  duration?: FilterData;
  course?: FilterData;
  streams?: FilterData;
  rank_publisher?: FilterData;
  fees?: FeesData;
  highestPackage?: HighestPackageData;
  filterParams?: FilterParams;
}

interface FilterParams {
  [key: string]: string | undefined;
}

interface SelectedFilter {
  key: string;
  value: string;
  label: string;
  category: string;
}

// Checkbox Row Component for virtualized list
const CheckboxRow = React.memo(
  ({
    data,
    index,
    style,
  }: {
    data: {
      items: FilterValue[];
      currentValues: string[];
      onFilterChange: (value: string, checked: boolean) => void;
    };
    index: number;
    style: React.CSSProperties;
  }) => {
    const item = data.items[index];
    const count = item.universityys?.data.length;

    const checked = data.currentValues.includes(item.slug);

    return (
      <div
        style={style}
        className={`
    group
    flex items-center justify-between
    px-3 py-2.5
    rounded-lg
    cursor-pointer
    transition-all duration-200
    hover:bg-[#f6f5fb]
    ${checked ? "bg-[#f38222]/10" : ""}
  `}
        onClick={() => data.onFilterChange(item.slug, !checked)}
      >
        {/* Left section */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Checkbox */}
          <Checkbox
            variant={"modern"}
            id={`checkbox-${item.id}-mobile`}
            checked={checked}
            onCheckedChange={(checked) =>
              data.onFilterChange(item.slug, checked as boolean)
            }
          />

          {/* Label */}
          <label
            htmlFor={`checkbox-${item.id}-mobile`}
            className="
        text-sm font-medium
        text-[#585573]
        truncate
        cursor-pointer
        transition-colors duration-200
        group-hover:text-[#f38222]
      "
          >
            {item.title}
          </label>
        </div>

        {/* Count badge */}
        {count !== undefined && (
          <span
            className="
        ml-3
        text-xs font-semibold
        text-gray-500
        bg-gray-100
        px-2 py-[2px]
        rounded-full
        transition-colors duration-200
        group-hover:bg-[#f38222]/10
        group-hover:text-[#f38222]
      "
          >
            {count}
          </span>
        )}
      </div>
    );
  },
);

CheckboxRow.displayName = "CheckboxRow";

// Custom Accordion Component
const AccordionCustom = ({
  name,
  data,
  paramKey,
  selectedItems,
  onFilterChange,
}: {
  name: string;
  data: FilterData;
  paramKey: string;
  selectedItems: string[];
  onFilterChange: (key: string, value: string, checked: boolean) => void;
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = data.data.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const listData = {
    items: filteredItems,
    currentValues: selectedItems,
    onFilterChange: (value: string, checked: boolean) =>
      onFilterChange(paramKey, value, checked),
  };

  const itemHeight = 36;
  const maxVisibleItems = 5;
  const listHeight = Math.min(
    filteredItems.length * itemHeight,
    maxVisibleItems * itemHeight,
  );

  return (
    <Accordion
      type="single"
      defaultValue="item1"
      collapsible
      className="w-full border rounded-lg my-2 hover:shadow-lg bg-slate-50/80"
    >
      <AccordionItem value="item1" className="border-none">
        <AccordionTrigger className="px-4 hover:no-underline">
          <span className="font-semibold text-md">{name}</span>
        </AccordionTrigger>
        <AccordionContent className="pb-0">
          <div className="px-4 pb-2 space-y-2">
            <Input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-8 text-sm"
            />
            <div style={{ height: listHeight }}>
              <List
                height={listHeight}
                itemCount={filteredItems.length}
                itemSize={itemHeight}
                width="100%"
                itemData={listData}
                className="custom-scrollbar"
              >
                {CheckboxRow}
              </List>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

const MobileFilter = ({
  ownership,
  indianStates,
  exams,
  city,
  modes,
  extype,
  exam_level,
  duration,
  course,
  streams,
  fees,
  highestPackage,
  filterParams,
  rank_publisher,
}: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const getCurrentFilters = useCallback(
    (paramKey: string): string[] => {
      const params = searchParams?.get(paramKey);
      return params ? params.split(",") : [];
    },
    [searchParams],
  );

  const selectedFilters = useMemo(() => {
    const filters: SelectedFilter[] = [];

    const addFilters = (
      paramKey: string,
      data: FilterData | undefined,
      category: string,
    ) => {
      const selectedValues = getCurrentFilters(paramKey);
      if (data && selectedValues.length > 0) {
        selectedValues.forEach((value) => {
          const item = data.data.find((i) => i.slug === value);
          if (item) {
            filters.push({
              key: paramKey,
              value: item.slug,
              label: item.title,
              category: category,
            });
          }
        });
      }
    };

    // Add filters for each category
    addFilters("ownership", ownership, "Ownership");
    addFilters("state", indianStates, "States");
    addFilters("city", city, "City");
    addFilters("exams", exams, "Exams");
    addFilters("modes", modes, "Modes");
    addFilters("duration", duration, "Duration");
    addFilters("course", course, "Course");
    addFilters("fees", fees, "Fees");
    addFilters("highestPackage", highestPackage, "Highest Package");
    addFilters("rank_publisher", rank_publisher, "Rank Publisher");
    addFilters("streams", streams, "Streams");
    addFilters("extype", extype, "Exams Mode");
    addFilters("exam_level", exam_level, "Exams Level");

    return filters;
  }, [
    getCurrentFilters,
    ownership,
    indianStates,
    exams,
    city,
    modes,
    duration,
    course,
    streams,
    extype,
    exam_level,
    fees,
    highestPackage,
    rank_publisher,
  ]);

  const handleFilterChange = useCallback(
    (paramKey: string, value: string, checked: boolean) => {
      const params = new URLSearchParams(searchParams?.toString() || "");

      if (checked) {
        // Set only the currently selected value, replacing any existing one
        params.set(paramKey, value);
      } else {
        // If unchecked, remove the parameter entirely
        params.delete(paramKey);
      }

      const hash = window.location.hash;
      router.push(`?${params.toString()}${hash}`);
    },
    [router, searchParams],
  );

  const handleRemoveFilter = (filter: SelectedFilter) => {
    handleFilterChange(filter.key, filter.value, false);
  };

  return (
    <div className="block lg:hidden">
      <Drawer.Root
        direction="right"
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      >
        <Drawer.Trigger asChild>
          {/* <div
            className="
bg-white
z-40
rounded-l-3xl
flex flex-col
h-full
shadow-xl
"
            onClick={() => setIsDrawerOpen(true)}
          >
            <ArrowDownWideNarrow className=" h-4" />
            <p className="text-dark text-sm">Apply Filters</p>
          </div> */}
          <Button
            onClick={() => setIsDrawerOpen(true)}
            type="button"
            className="
  group
  inline-flex items-center gap-2

  px-4 py-2.5
  rounded-xl

  bg-[#f38222]
  text-white

  shadow-sm
  border border-[#f38222]/80

  transition-all duration-200 ease-out

  hover:bg-[#e5721f]
  hover:shadow-md
  hover:-translate-y-[1px]

  active:scale-[0.97]
  active:shadow-sm

  focus-visible:ring-2
  focus-visible:ring-[#f38222]/30
  focus-visible:ring-offset-1
"
          >
            <ArrowDownWideNarrow
              className="
    h-4 w-4
    transition-transform duration-300 ease-out
    group-hover:rotate-[-12deg]
    group-active:rotate-[-20deg]
  "
            />

            <span className="text-sm font-medium tracking-[0.2px]">
              Apply Filters
            </span>
          </Button>
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-30 bg-black/40" />
          <Drawer.Content className="bg-light z-40 rounded-l-3xl flex flex-col h-full w-[320px] fixed bottom-0 right-0">
            <span className="absolute w-1 h-28 bg-gray-500/30 rounded-2xl left-1 top-1/2 -translate-y-1/2"></span>
            <div className="text-gradient w-full mt-5 px-3 flex justify-center items-center border-b pb-3">
              <span>Slide to close</span>
            </div>
            <div className="flex-1 h-full overflow-y-auto px-4 py-6">
              <div className="mb-3">
                <ResetButton />
              </div>

              <div className="min-h-20 border-gray-200 mt-8 border-2 rounded-lg bg-slate-50/80 p-2 mb-3 hover:shadow-lg">
                <span className="block mt-1 text-sm ml-2 font-medium p-1">
                  Selected filters
                </span>
                <Separator className="mt-2" />
                <div
                  className={`flex flex-wrap gap-2 p-2 ${
                    selectedFilters.length > 3
                      ? "max-h-[100px] overflow-y-auto custom-scrollbar"
                      : ""
                  }`}
                >
                  {selectedFilters.length === 0 ? (
                    <span className="text-sm text-gray-500">
                      No filters selected
                    </span>
                  ) : (
                    selectedFilters.map((filter, index) => (
                      <Badge
                        key={`${filter.key}-${index}`}
                        variant={"filter"}
                        className="flex items-center gap-1 px-3 py-1  rounded-full border border-[#f38222]/40 bg-[#f38222]/10 text-[#f38222]"
                      >
                        <span className="text-xs">{filter.label}</span>

                        <button
                          onClick={() => handleRemoveFilter(filter)}
                          className="hover:bg-white/50 hover:text-red-500 rounded-full p-[2px]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </Badge>
                    ))
                  )}
                </div>
                {selectedFilters.length > 3 && (
                  <div className="flex justify-between items-center px-2 mt-1">
                    <span className="text-xs text-gray-500">
                      {selectedFilters.length} filters selected
                    </span>
                    <button
                      onClick={() => {
                        const params = new URLSearchParams();
                        router.push(`?${params.toString()}`);
                      }}
                      className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              {indianStates && (
                <AccordionCustom
                  name="States"
                  data={indianStates}
                  paramKey="state"
                  selectedItems={getCurrentFilters("state")}
                  onFilterChange={handleFilterChange}
                />
              )}

              {city && (
                <AccordionCustom
                  name="City"
                  data={city}
                  paramKey="city"
                  selectedItems={getCurrentFilters("city")}
                  onFilterChange={handleFilterChange}
                />
              )}

              {ownership && (
                <AccordionCustom
                  name="Ownership"
                  data={ownership}
                  paramKey="ownership"
                  selectedItems={getCurrentFilters("ownership")}
                  onFilterChange={handleFilterChange}
                />
              )}

              {fees && (
                <AccordionCustom
                  name="Fees"
                  data={fees}
                  paramKey="fees"
                  selectedItems={getCurrentFilters("fees")}
                  onFilterChange={handleFilterChange}
                />
              )}

              {highestPackage && (
                <AccordionCustom
                  name="Highest Package"
                  data={highestPackage}
                  paramKey="highestPackage"
                  selectedItems={getCurrentFilters("highestPackage")}
                  onFilterChange={handleFilterChange}
                />
              )}

              {rank_publisher && (
                <AccordionCustom
                  name="Rank Publisher"
                  data={rank_publisher}
                  paramKey="rank_publisher"
                  selectedItems={getCurrentFilters("rank_publisher")}
                  onFilterChange={handleFilterChange}
                />
              )}
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
};

export default MobileFilter;
