"use client";

import React, { useState, useCallback, useMemo } from "react";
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
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface FilterValue {
  id: number;
  title: string;
  slug: string;
  universityys?: {
    data: { id: number }[];
  };
}

interface FilterData {
  data: FilterValue[];
}

interface Ownership {
  id: number;
  title: string;
  slug: string;
}

interface OwnershipData {
  data: Ownership[];
}

interface Props {
  ownership?: FilterData;
  highestPackage?: FilterData;
  city?: FilterData;
  indianStates?: FilterData;
  fees?: FilterData;
  rank_publisher?: FilterData;
}

interface SelectedFilter {
  key: string;
  value: string;
  label: string;
  category: string;
}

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
    let count = item.universityys?.data.length;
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

const AccordionCustom = ({
  name,
  data,
  paramKey,
  selectedItems,
  onFilterChange,
  defaultOpen,
}: {
  name: string;
  data: FilterData;
  paramKey: string;
  selectedItems: string[];
  onFilterChange: (key: string, value: string, checked: boolean) => void;
  defaultOpen?: boolean;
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
  const maxVisibleItems = 6;

  const listHeight = Math.min(
    filteredItems.length * itemHeight,
    maxVisibleItems * itemHeight,
  );

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen ? "item1" : undefined}
      className="border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition"
    >
      <AccordionItem value="item1" className="border-none">
        <AccordionTrigger className="px-4 py-3 hover:no-underline">
          <span className="font-semibold text-sm text-[#585573]">{name}</span>
        </AccordionTrigger>

        <AccordionContent className="pb-3">
          <div className="px-4 space-y-2">
            <Input
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-9 text-sm border-gray-200 focus:border-[#f38222] focus:ring-[#f38222]"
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

const CollegeFilter = ({
  ownership,
  highestPackage,
  city,
  indianStates,
  fees,
  rank_publisher,
}: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();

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
      data: FilterData | undefined | OwnershipData,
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
              category,
            });
          }
        });
      }
    };

    addFilters("ownership", ownership, "Ownership");
    addFilters("state", indianStates, "States");
    addFilters("city", city, "City");
    addFilters("highestPackage", highestPackage, "Highest Package");
    addFilters("fees", fees, "Fees");
    addFilters("rank_publisher", rank_publisher, "Rank Publisher");

    return filters;
  }, [
    getCurrentFilters,
    ownership,
    indianStates,
    city,
    fees,
    highestPackage,
    rank_publisher,
  ]);

  const handleFilterChange = useCallback(
    (paramKey: string, value: string, checked: boolean) => {
      const params = new URLSearchParams(searchParams?.toString() || "");

      if (checked) {
        params.set(paramKey, value);
      } else {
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

  const allFilters = [
    { keys: "state", name: "States", data: indianStates },
    { keys: "city", name: "City", data: city },
    { keys: "ownership", name: "Ownership", data: ownership },
    { keys: "highestPackage", name: "Highest Package", data: highestPackage },
    { keys: "fees", name: "Fees", data: fees },
    { keys: "rank_publisher", name: "Rank Publisher", data: rank_publisher },
  ];

  return (
    <div className="space-y-4">
      <ResetButton />

      {/* Selected Filters */}
      <div className="border border-gray-200 rounded-xl bg-white p-3 shadow-sm hover:shadow-md transition">
        <span className="text-sm font-semibold text-[#585573]">
          Selected Filters
        </span>

        <Separator className="my-2" />

        <div className="flex flex-wrap gap-2">
          {selectedFilters.length === 0 ? (
            <span className="text-sm text-gray-500">No filters selected</span>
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
      </div>

      {/* Filters */}
      {allFilters.map((item, key) =>
        item.data ? (
          <AccordionCustom
            key={key}
            name={item.name}
            data={item.data}
            paramKey={item.keys}
            selectedItems={getCurrentFilters(item.keys)}
            onFilterChange={handleFilterChange}
            defaultOpen={item.name === "States"}
          />
        ) : null,
      )}
    </div>
  );
};

export default CollegeFilter;
