"use client";
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import ExamDetailCard from "@/components/ui/exam-detailcard";
import Pagination from "@/components/paginationlisting";
import { fetchPaginationList } from "@/utils/utils";

const PAGE_SIZE = 25;

interface Props {
  stream: string;
}

export const EntranceExamList = ({ stream }: Props) => {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Helper to get filter values
  const getFilterValues = (key: string): string[] => {
    const param = searchParams?.get(key);
    return param ? param.split(",") : [];
  };

  const examsFilters = getFilterValues("extype");
  const examlvl = getFilterValues("exam_level");

  // Check if any filters are applied
  const hasFilters = () => {
    return ["extype", "exam_level"].some(
      (key) => getFilterValues(key).length > 0
    );
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    if (hasFilters()) {
      setCurrentPage(1);
    }
  }, [searchParams]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Construct the filter query string
  const buildQueryString = () => {
    const baseUrl = `/api/exams?populate[stream][populate]=true&fields[0]=exam_type&fields[1]=exam_level&fields[2]=conducting_body&fields[3]=title&fields[4]=accepting_colleges&fields[5]=total_applications&fields[6]=slug&populate[sections][filters][title][$eq]=About&populate[highlights][filters][key][$contains]=Short+Exam+Name&populate[exam_logo][populate]=true&filters[stream][slug][$eq]=${stream}`;

    const filters = [];

    // Handle exam type filters
    if (examsFilters.length > 0) {
      const examsClauses = examsFilters.map(
        (filter) => `filters[exam_type][$contains]=${filter}`
      );
      filters.push(examsClauses.join("&"));
    }

    // Handle exam level filters
    if (examlvl.length > 0) {
      const examsClauses = examlvl.map(
        (filter) => `filters[exam_level][$contains]=${filter}`
      );
      filters.push(examsClauses.join("&"));
    }

    return filters.length > 0 ? `${baseUrl}&${filters.join("&")}` : baseUrl;
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["exam-data", stream, currentPage, searchParams?.toString() || ""],
    queryFn: () => fetchPaginationList(buildQueryString(), currentPage, PAGE_SIZE),
    staleTime: 5000,
  });

  if (isLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full p-4 text-center text-red-500">
        Error: {error.message}
      </div>
    );
  }

  const allExams = data?.data || [];
  const paginationMeta = data?.meta?.pagination;
  

  if (!allExams.length) {
    return (
      <div className="w-full p-4 text-center text-gray-500 h-96">
        No Exams found for this stream.
      </div>
    );
  }

  return (
    <>
      <div className="p-2 ml-3 text-base font-medium text-gray-600">
        Showing {paginationMeta?.total || 0}{" "}
        {stream.charAt(0).toUpperCase() + stream.slice(1)} Exams
      </div>
      
      <div className="lg:h-full overflow-auto py-4 shadow-inner p-2 rounded-2xl flex flex-col justify-between">
        <div className="">
          {allExams.map((exam: any) => (
            <div className="px-2 mb-4" key={exam.id}>
              <ExamDetailCard university={exam} />
            </div>
          ))}
        </div>
        
        {paginationMeta?.pageCount > 1 && (
          <div className="flex justify-center my-6">
            <Pagination
              currentPage={paginationMeta?.page || 1}
              totalPages={paginationMeta?.pageCount || 1}
              onPageChange={setCurrentPage}
              itemType="Exams"
            />
          </div>
        )}
      </div>
    </>
  );
};

export default EntranceExamList;

