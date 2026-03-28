// 'use client'
// import React from "react";
// import Link from "next/link";
// import { useQuery } from "@tanstack/react-query";
// import { fetchAll } from "@/utils/utils";

// export type Data = {
//   attributes: {
//     title: string;
//     slug: string;
//   }
// };

// type ApiResponse<T> = {
//   data: T[];
//   meta: {
//     pagination: {
//       page: number;
//       pageSize: number;
//       pageCount: number;
//       total: number;
//     };
//   };
// };


// export default function AllData() {

//   const {
//     data: response,
//     isLoading,
//     isError,
//     error,
//   } = useQuery<ApiResponse<Data>, Error>({
//     queryKey: ["universities", "articles"],
//     queryFn: () => fetchAll("articles"),
//   });

//   if (isLoading) return <div className="p-6">Loading...</div>;

//   if (isError) return <div>{(error as Error).message}</div>;

//   const items = response?.data ?? [];
//   const meta = response?.meta;
//   console.log(items)

//   return (
//     <div>
//       <p>Total: {meta?.pagination?.total}</p>

//       {items.map((item: Data) => (
//         <div key={item.attributes.slug}>{item.attributes.title}</div>
//       ))}
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchAll } from "@/utils/utils";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

export type Data = {
  attributes: {
    title: string;
    slug: string;
    description: string;
  };
};

type ApiResponse<T> = {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

export default function AllData({ route, slug }: { route: string, slug: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialPage = Number(searchParams.get("page")) || 1;

  const [page, setPage] = useState(initialPage);
  const pageSize = 25;

  // Sync page state when URL changes
  useEffect(() => {
    const urlPage = Number(searchParams.get("page")) || 1;
    setPage(urlPage);
  }, [searchParams]);

  const {
    data: response,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery<ApiResponse<Data>, Error>({
    queryKey: [route, page, pageSize],
    queryFn: () => fetchAll(route, page, pageSize),
    placeholderData: keepPreviousData,
  });

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (isError) return <div>{error.message}</div>;

  const items = response?.data ?? [];
  const pagination = response?.meta?.pagination;

  const changePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          All {slug}
        </h2>

        <p className="text-sm text-gray-500 mt-2 sm:mt-0">
          {pagination?.total ?? 0} results found
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Link
            key={item.attributes.slug}
            href={`/${slug}/${item.attributes.slug}`}
            className="group block"
          >
            <div className="h-full p-5 bg-white border border-gray-200 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">

              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                {item.attributes.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-4">

        <button
          disabled={page === 1}
          onClick={() => changePage(page - 1)}
          className="w-full sm:w-auto px-6 py-2 rounded-lg border border-gray-300 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        <div className="text-sm text-gray-600">
          Page <span className="font-semibold">{pagination?.page}</span> of{" "}
          <span className="font-semibold">{pagination?.pageCount}</span>
        </div>

        <button
          disabled={page === pagination?.pageCount}
          onClick={() => changePage(page + 1)}
          className="w-full sm:w-auto px-6 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium transition hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>

      {/* Subtle Loading Indicator */}
      {isFetching && (
        <div className="text-center mt-4 text-sm text-gray-500 animate-pulse">
          Loading new results...
        </div>
      )}

    </div>
  );
}