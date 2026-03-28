"use client";

import React, { useEffect, useState } from "react";
import {
  Pagination as UIPagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { Input } from "./ui/input";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemType?: string; // e.g., "Courses", "Colleges", "Exams", "News"
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  itemType = "Items",
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 640);
      const handleResize = () => setIsMobile(window.innerWidth < 640);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const getPageNumbers = (): number[] => {
    const maxVisible = isMobile ? 3 : 5;
    if (totalPages <= maxVisible)
      return Array.from({ length: totalPages }, (_, i) => i + 1);

    let start = Math.max(currentPage - Math.floor(maxVisible / 2), 1);
    let end = start + maxVisible - 1;
    if (end > totalPages) {
      end = totalPages;
      start = Math.max(end - maxVisible + 1, 1);
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex flex-col items-center space-y-2 my-4 ">
      <p className="text-sm text-[#403f5a]">
        Page <span className="font-bold text-[#f38222]">{currentPage}</span> of <span className="font-bold">{totalPages}</span> • <span className="font-bold">{itemType}</span>
      </p>
      <div className="flex justify-center gap-3 w-full">
        <Input
          type="number"
          min={1}
          max={totalPages}
          defaultValue={1}
          onChange={(e) => {
            const page = Math.max(
              1,
              Math.min(totalPages, Number(e.target.value)),
            );

            if (!Number.isNaN(page)) {
              onPageChange(page);
            }
          }}
          className="w-20 ml-2"
        />
        <UIPagination>
          <PaginationContent style={{ cursor: "pointer" }}>
            <PaginationItem>
              <button
                onClick={() => onPageChange(currentPage - 1)}
                className={`${currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}`}
                disabled={currentPage === 1}
              >
                <PaginationPrevious />
              </button>
            </PaginationItem>

            {pageNumbers[0] > 1 && (
              <>
                <PaginationItem className="hidden sm:inline-block">
                  <PaginationLink onClick={() => onPageChange(1)}>
                    1
                  </PaginationLink>
                </PaginationItem>
                {pageNumbers[0] > 2 && (
                  <PaginationItem className="hidden sm:inline-block">
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
              </>
            )}

            {pageNumbers.map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  isActive={page === currentPage}
                  onClick={() => onPageChange(page)}
                  className=""
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}

            {pageNumbers[pageNumbers.length - 1] < totalPages && (
              <>
                {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                  <PaginationItem className="hidden sm:inline-block ">
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
                <PaginationItem className="hidden sm:inline-block ">
                  <PaginationLink onClick={() => onPageChange(totalPages)}>
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}

            <PaginationItem>
              <button
                onClick={() => onPageChange(currentPage + 1)}
                className={`${currentPage === totalPages ? "pointer-events-none opacity-50 " : "cursor-pointer "}`}
                disabled={currentPage === totalPages}
              >
                <PaginationNext />
              </button>
            </PaginationItem>
          </PaginationContent>
        </UIPagination>
      </div>
    </div>
  );
};

export default Pagination;
