'use client'

import AbroadDetailCard from "@/components/abroad-detail-card";
import Pagination from "@/components/paginationlisting";
import AbroadCountriesComponent from "@/components/study-abroad/abroadcountries";
import { fetchCachedData, fetchUniPaginationList } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  country: string;
}

const PAGE_SIZE = 25;

export const AbroadList = async ({ country }: Props) => {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState<number>(1);

  const router = useRouter()

  const listAbroad = `/api/abroad-universities?filters[abroad_country][slug][$eq]=${country}`

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [
      "abroad-universities",
      country,
      currentPage,
      searchParams?.toString() || "",
    ],
    queryFn: () => fetchUniPaginationList(listAbroad, currentPage, PAGE_SIZE),
    staleTime: 5000,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);


  const allColleges = data?.data || [];
  const paginationMeta = data?.meta?.pagination;
  const totalColleges = data?.meta?.pagination.total
  const adjustedCurrentPage = paginationMeta?.page + 1;
  const totalPages = paginationMeta?.pageCount || 1;

  if (!allColleges?.length) {
    const countryLabel = (country ?? '').toUpperCase() || 'THIS COUNTRY';

    return (
      <section
        aria-live="polite"
        className="relative mx-auto my-14 w-full max-w-xl rounded-2xl border border-slate-200 bg-white/90 p-8 text-center shadow-sm backdrop-blur"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-indigo-400/60 via-slate-200 to-emerald-400/60" />

        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 ring-1 ring-slate-200">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-slate-500" aria-hidden>
            <path
              fill="currentColor"
              d="M10 18a8 8 0 1 1 5.293-2.05l3.379 3.378a1 1 0 1 1-1.415 1.415l-3.378-3.379A7.964 7.964 0 0 1 10 18Zm0-2a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
            />
          </svg>
        </div>

        <h2 className="text-lg font-semibold text-slate-900">No colleges found</h2>

        <p className="mt-1 text-sm text-slate-600">
          We couldn’t find any colleges for{' '}
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[13px] font-medium text-slate-900">
            {countryLabel}
          </span>
          .
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => startTransition(() => router.push('/all-abroad'))}
            className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
          >
            Browse all universities
          </button>
        </div>
      </section>
    );
  }

  return (
    <>

      <div className="h-full overflow-auto  p-4 sm:p-6 rounded-2xl shadow-inner bg-white">

        <div className="mb-6 text-center sm:text-left">
          <h2 className="text-2xl font-bold text-slate-800">Top  Universities in {country.charAt(0).toUpperCase() + country.slice(1).toLowerCase()}</h2>
          <p className="text-gray-600 text-sm mt-1">
            Browse through {totalColleges} universities that match your interest.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {allColleges.map((college: any) => (
            <div
              className="bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 px-3 py-2"
              key={college.id}
            >
              <AbroadDetailCard university={college} country={country} />
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center my-0 sm:my-6">
            <Pagination
              currentPage={adjustedCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemType="abroad"
            />
          </div>
        )}

      </div>

    </>

  )

}













































