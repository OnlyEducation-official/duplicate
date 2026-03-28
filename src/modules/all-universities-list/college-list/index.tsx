"use client";
import React, {
  useEffect,
  useState,
  startTransition,
  useMemo,
  useRef,
} from "react";
import CollegeDetailCard from "@/components/college-detail-card";
import { fetchUniPaginationList } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Pagination from "@/components/paginationlisting";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

const PAGE_SIZE = 25;

interface Props {
  stream: string;
}

export const CollegeList = ({ stream }: Props) => {
  const searchParams = useSearchParams()!;
  const pathname = usePathname();
  const router = useRouter();

  const FILTER_KEYS = [
    "ownership",
    "state",
    "city",
    "exams",
    "fees",
    "highestPackage",
    "rank_publisher",
  ] as const;

  type FilterKey = (typeof FILTER_KEYS)[number];

  const getFilterValues = (
    sp: URLSearchParams | null,
    key: string,
  ): string[] => {
    const param = sp?.get(key);
    return param
      ? param
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
  };

  const urlPage = useMemo(() => {
    const n = Number(searchParams?.get("page") ?? "1");
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
  }, [searchParams]);

  const [currentPage, setCurrentPage] = useState<number>(urlPage);

  useEffect(() => {
    setCurrentPage(urlPage);
  }, [urlPage]);

  const ownershipFilters = getFilterValues(searchParams, "ownership");
  const stateFilters = getFilterValues(searchParams, "state");
  const cityFilters = getFilterValues(searchParams, "city");
  const examsFilters = getFilterValues(searchParams, "exams");
  const fees = getFilterValues(searchParams, "fees");
  const highestPackage = getFilterValues(searchParams, "highestPackage");
  const rank_publisher = getFilterValues(searchParams, "rank_publisher");

  const hasFilters = useMemo(
    () =>
      [
        "ownership",
        "state",
        "city",
        "exams",
        "fees",
        "highestPackage",
        "rank_publisher",
      ].some((key) => getFilterValues(searchParams, key).length > 0),
    [searchParams],
  );

  const filterSig = useMemo(
    () =>
      JSON.stringify({
        ownership: ownershipFilters,
        state: stateFilters,
        city: cityFilters,
        exams: examsFilters,
        fees,
        highestPackage,
        rank_publisher,
      }),
    [
      ownershipFilters,
      stateFilters,
      cityFilters,
      examsFilters,
      fees,
      highestPackage,
      rank_publisher,
    ],
  );

  const prevFilterSig = useRef<string | null>(null);

  const createPageURL = (pageNumber: number) => {
    const params = new URLSearchParams(searchParams?.toString());
    params.set("page", Math.max(1, Math.floor(pageNumber)).toString());
    return `${pathname}?${params.toString()}`;
  };

  useEffect(() => {
    const prev = prevFilterSig.current;
    if (prev !== null && prev !== filterSig) {
      if (hasFilters && urlPage !== 1) {
        router.replace(createPageURL(1), { scroll: false });
      }
    }
    prevFilterSig.current = filterSig;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterSig, hasFilters, urlPage]);

  const handlePageChange = (pageNumber: number) => {
    router.push(createPageURL(pageNumber), { scroll: false });
    window.requestAnimationFrame(() =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  };

  useEffect(() => {
    startTransition(() => {
      router.push(createPageURL(currentPage), { scroll: false });
    });
    window.requestAnimationFrame(() =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const buildQueryString = () => {
    const filters = [];

    const baseUrl = `/api/universityyys
?fields[0]=title
&fields[1]=slug
&fields[2]=accreditation
&fields[3]=ownership
&fields[4]=description
&populate[indian_city][fields][0]=title
&populate[state][fields][0]=title
&populate[ranking][fields][0]=rank
&populate[ranking][fields][1]=rankpublisher
&populate[facilities][populate]=true
&populate[exams][populate]=true
&populate[logo][populate]=true
&filters[streams][slug][$eq]=${stream}
&populate[fees][populate][feesSection][populate][stream]=true
&filters[section]=main-listing`;

    if (ownershipFilters.length > 0) {
      const ownershipClauses = ownershipFilters.map(
        (filter) => `filters[ownership][$eq]=${filter}`,
      );
      filters.push(ownershipClauses.join("&"));
    }

    if (rank_publisher.length > 0) {
      const rankPublisherClauses = rank_publisher.map(
        (filter) => `filters[rank_publisher][$eq]=${filter}`,
      );
      filters.push(rankPublisherClauses.join("&"));
    }

    if (stateFilters.length > 0) {
      const stateClauses = stateFilters.map(
        (filter) => `filters[state][slug][$eq]=${filter}`,
      );
      filters.push(stateClauses.join("&"));
    }

    if (cityFilters.length > 0) {
      const cityClauses = cityFilters.map(
        (filter) => `filters[indian_city][slug][$eq]=${filter}`,
      );
      filters.push(cityClauses.join("&"));
    }

    if (examsFilters.length > 0) {
      const examsClauses = examsFilters.map(
        (filter) => `filters[exams][slug][$eq]=${filter}`,
      );
      filters.push(examsClauses.join("&"));
    }

    if (fees.length > 0) {
      const feeClauses = fees.map((range) => {
        const [startFees, endFees] = range.split("-");
        return `filters[fees][feesSection][fees][$gte]=${startFees}&filters[fees][feesSection][fees][$lte]=${endFees}`;
      });
      filters.push(feeClauses.join("&"));
    }

    if (highestPackage.length > 0) {
      const highestPackageClauses = highestPackage.map((range) => {
        const [startFees, endFees] = range.split("-");
        return `filters[highestPackage][$gte]=${startFees}&filters[highestPackage][$lte]=${endFees}`;
      });
      filters.push(highestPackageClauses.join("&"));
    }

    return filters.length > 0 ? `${baseUrl}&${filters.join("&")}` : baseUrl;
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [
      "college-data",
      stream,
      currentPage,
      searchParams?.toString() || "",
    ],
    queryFn: () =>
      fetchUniPaginationList(buildQueryString(), currentPage, PAGE_SIZE),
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

  const allColleges = data?.data || [];
  const paginationMeta = data?.meta?.pagination;

  if (!allColleges.length) {
    return (
      <div className="w-full p-4 text-center text-gray-500">
        No colleges found for this stream.
      </div>
    );
  }

  const adjustedCurrentPage = paginationMeta?.page + 1;
  const totalPages = paginationMeta?.pageCount || 1;

  return (
    <>
      {/* ── Header ── */}
      <div
        data-testid="college-list-header"
        className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white rounded-t-xl"
      >
        <div className="text-sm sm:text-base font-medium text-[#4d4b6b] flex items-center gap-2">
          {typeof paginationMeta?.total === "number" ? (
            <span className="tabular-nums">
              Showing
              <span className="mx-1 font-bold text-gray-900">
                {paginationMeta.total}
              </span>
              {stream.charAt(0).toUpperCase() + stream.slice(1)} Colleges
            </span>
          ) : (
            <div className="h-4 w-52 rounded bg-gray-200 animate-pulse" />
          )}
        </div>
      </div>

      {/* ── Grid container ── */}
      <div className="bg-gray-50  flex flex-col h-full">
        {/* ════════════════════════════════════════════════
            GRID LAYOUT: 1→2→3→4 columns responsive
            ════════════════════════════════════════════════ */}
        <div className="min-h-0 overflow-auto p-3 sm:p-4 custom-scroll">
          <div data-testid="college-grid" className="grid grid-cols-1  gap-4">
            {allColleges.map((college: any, idx: number) => (
              <CollegeDetailCard
                key={college.id}
                university={college}
                stream={stream}
                idx={idx}
              />
            ))}
          </div>
        </div>

        {/* ── Pagination ── */}
        {totalPages > 1 && (
          <div className="border-t border-gray-200 py-3 bg-white">
            <Pagination
              currentPage={adjustedCurrentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              itemType="Colleges"
            />
          </div>
        )}
      </div>
    </>
  );
};

export default CollegeList;
