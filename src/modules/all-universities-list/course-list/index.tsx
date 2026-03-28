
// components/CourseList.js
"use client";

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import CourseDetailCard from "@/components/course-detail-card";
import Pagination from "@/components/paginationlisting";
import { fetchPaginationList } from "@/utils/utils";

const PAGE_SIZE = 25;

interface CourseListProps {
  stream: string;
}

const CourseList: React.FC<CourseListProps> = ({ stream }) => {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState<number>(1);

  const getFilterValues = (key: string): string[] => {
    const param = searchParams?.get(key) || "";
    return param ? param.split(",") : [];
  };

  const hasFilters = () => {
    return ["duration", "state", "city", "exams"].some(
      (key) => getFilterValues(key).length > 0
    );
  };

  useEffect(() => {
    if (hasFilters()) {
      setCurrentPage(1);
    }
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const buildQueryString = (): string => {
    let query = `/api/coursees?fields[0]=title&fields[1]=slug&fields[2]=average_fees&fields[4]=average_duration&fields[6]=description&filters[streams][slug][$eq]=${stream}`;

    const filters = [
      { key: "duration", field: "average_duration" },
      { key: "state", field: "state" },
      { key: "city", field: "city" },
      { key: "exams", field: "exams" },
    ];

    filters.forEach(({ key, field }) => {
      const values = getFilterValues(key);
      if (values.length > 0) {
        query += `&${values.map((val: string) => `filters[${field}][$contains]=${val}`).join("&")}`;
      }
    });

    return query;
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["course-data", stream, currentPage, searchParams?.toString() || ""],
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
      <div className="w-full p-4 text-center text-red-500">Error: {error.message}</div>
    );
  }

  const allCourses = data?.data || [];
  const paginationMeta = data?.meta?.pagination;

  return (
    <>


      {allCourses.length > 0 ? (
        <>


          <div className="p-4">

            <div className="pb-2 ml-3 text-base font-medium text-gray-600">
              Showing {paginationMeta?.total || 0} {stream.charAt(0).toUpperCase() + stream.slice(1)} Courses
            </div>

            {allCourses.map((course: any) => (
              <CourseDetailCard key={course.id} course={course} />
            ))}
          </div>
          {paginationMeta?.pageCount > 1 && (
            <div className="flex justify-center mt-6">
              <Pagination
                currentPage={paginationMeta?.page || 1}
                totalPages={paginationMeta?.pageCount || 1}
                onPageChange={setCurrentPage}
                itemType="Courses"
              />
            </div>
          )}
        </>
      ) : (
        <div className="w-full p-4 text-center text-gray-600 h-96">No course found for this stream.</div>
      )}
    </>
  );
};

export default CourseList;
