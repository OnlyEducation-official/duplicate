"use client";

import React, { ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { baseUrlMapping, Hit } from "@/utils/meiliType";

interface SearchBoxProps {
  query: string;
  setQuery: (query: string) => void;
  results?: Hit[];
  selectedIndex?: number;
  placeholder?: string;
  className?: string;
}

const SearchBox = React.memo(
  React.forwardRef<HTMLInputElement, SearchBoxProps>(
    (
      {
        query,
        setQuery,
        results,
        selectedIndex,
        placeholder,
        className,
        ...props
      },
      ref
    ) => {
      const router = useRouter();

      const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
      };

      const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && results?.length) {
          const selectedResult = results[selectedIndex ?? 0];

          if (selectedResult) {
            const baseUrl =
              baseUrlMapping[selectedResult.source] || "/";

            router.push(`${baseUrl}${selectedResult.slug}`);
          }
        }
      };

      return (
        <div className="relative z-10 w-full flex space-x-3 border bg-background rounded-lg text-dark">
          <div className="flex-[1_0_0%]">
            <Label htmlFor="university" className="sr-only">
              Search...
            </Label>

            <Input
              ref={ref}
              id="university"
              value={query}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className={`h-full bg-white py-2 text-lg ${className ?? ""}`}
              {...props}
            />
          </div>
        </div>
      );
    }
  )
);

SearchBox.displayName = "SearchBox";

export default SearchBox;