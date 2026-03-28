'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { College, SearchSlotProps } from "@/types/types";
import { baseUrlMapping } from "@/utils/meiliType";
import { School, Search, X } from "lucide-react";
// import MeiliSearch from "meilisearch";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

// Update SearchSlotProps to include allSelectedColleges
interface ExtendedSearchSlotProps extends SearchSlotProps {
  allSelectedColleges: (College | null)[];
}

export const SearchSlot: React.FC<ExtendedSearchSlotProps> = ({
  index,
  selectedCollege,
  onSelect,
  onRemove,
  allSelectedColleges,
}) => {

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<College[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [open, setOpen] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
  
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    
    const abortRef = useRef<AbortController | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);


  // const searchClient = new MeiliSearch({
  //   host: process.env.MEILISEARCH_URL || "https://search.onlyeducation.co.in",
  //   apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY,
  // });

  // const collegesIndex = searchClient.index("universityyy");

  // Function to filter out already selected colleges
  const filterSelectedColleges = (colleges: College[]) => {
    return colleges.filter((college) => {
      // Check if this college is already selected in any slot
      const isAlreadySelected = allSelectedColleges.some(
        (selectedCollege) =>
          selectedCollege?._meilisearch_id === college._meilisearch_id
      );
      return !isAlreadySelected;
    });
  };

  // useEffect(() => {
  //   const searchColleges = async () => {
  //     if (query.length < 2) {
  //       setResults([]);
  //       return;
  //     }

  //     setIsSearching(true);
  //     try {
  //       const [universitiesResults] = await Promise.all([
  //         collegesIndex.search<College>(query, {
  //           limit: 100,
  //         }),
  //       ]);


  //       // Filter out already selected colleges from results
  //       const filteredResults = filterSelectedColleges(
  //         universitiesResults.hits as College[]
  //       );
  //       setResults(filteredResults);
  //     } catch (error) {
  //       console.error("Search error:", error);
  //       setResults([]);
  //     }
  //     setIsSearching(false);
  //   };

  //   const debounceSearch = setTimeout(searchColleges, 300);
  //   return () => clearTimeout(debounceSearch);
  // }, [query, allSelectedColleges]); // Added allSelectedColleges as dependency


  const runSearch = useCallback(
        async (qRaw: string) => {
          const q = qRaw.trim();
    
          // close when empty
          if (q.length < 2) {
            abortRef.current?.abort();
            setResults([]);
            setSelectedIndex(-1);
            setIsSearching(false);
            return;
          }
    
          abortRef.current?.abort();
          const controller = new AbortController();
          abortRef.current = controller;
    
          try {
            setIsSearching(true);
    
            const res = await fetch("/api/slot", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ query: q }),
              signal: controller.signal,
            });
    
            if (!res.ok) throw new Error("Search failed");
    
            const data = (await res.json()) as College[];
            setResults(data);
            setSelectedIndex(data.length ? 0 : -1);
            setIsSearchOpen(true);
          } catch (err) {
            // ignore abort errors
            if ((err as any)?.name === "AbortError") return;
    
            setResults([]);
            setSelectedIndex(-1);
            setIsSearchOpen(true);
          } finally {
            setIsSearching(false);
          }
        },
        []
      );
    
      // ✅ debounce typing
      useEffect(() => {
        const t = window.setTimeout(() => {
          void runSearch(query);
        }, 250);
    
        return () => {
          window.clearTimeout(t);
          // do NOT abort here; abort happens when new search starts
        };
      }, [query, runSearch]);
    
      // ✅ keyboard navigation
      useEffect(() => {
        if (!isSearchOpen) return;
    
        const onKeyDown = (e: KeyboardEvent) => {
          if (!results.length) return;
    
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((p) => (p + 1) % results.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((p) => (p === 0 ? results.length - 1 : p - 1));
          } else if (e.key === "Escape") {
            e.preventDefault();
            setIsSearchOpen(false);
          } else if (e.key === "Enter" && selectedIndex >= 0) {
            e.preventDefault();
            const hit = results[selectedIndex];
            const base = baseUrlMapping[hit.id];
            const slug = (hit.slug as string) || "";
            if (slug) window.location.href = `${base}${slug}`;
          }
        };
    
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
      }, [isSearchOpen, results, selectedIndex]);
    
      // ✅ scroll selected into view
      useEffect(() => {
        if (!containerRef.current) return;
        if (selectedIndex < 0) return;
    
        const container = containerRef.current;
        const el = container.children[selectedIndex] as HTMLElement | undefined;
        if (!el) return;
    
        container.scrollTop =
          el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2;
      }, [selectedIndex]);
    
      // ✅ close on outside click
      useEffect(() => {
        if (!isSearchOpen) return;
        const onClick = (e: MouseEvent) => {
          const target = e.target as HTMLElement;
          if (!target.closest("[data-search-root]")) setIsSearchOpen(false);
        };
        window.addEventListener("mousedown", onClick);
        return () => window.removeEventListener("mousedown", onClick);
      }, [isSearchOpen]);

  if (selectedCollege) {
    return (
      <>
        <div className="flex items-center gap-2">
          <Link
            href={`/university/${selectedCollege.slug}`}
            className="flex items-center gap-4 flex-1"
          >
            <div className="w-4 h-4 rounded-lg flex items-center justify-center">
              {selectedCollege.logo?.formats?.thumbnail?.url ? (
                <img
                  src={selectedCollege.logo.formats.thumbnail.url}
                  alt={`${selectedCollege.title} logo`}
                  className="w-12 h-12 object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/api/placeholder/48/48";
                    target.onerror = null;
                  }}
                />
              ) : (
                <School className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 line-clamp-2 mt-3 mb-1">
                {selectedCollege.title}
              </h3>
              {(selectedCollege.indian_city?.title ||
                selectedCollege.state?.title) && (
                <p className="text-sm text-gray-500">
                  {selectedCollege.indian_city?.title}
                  {selectedCollege.indian_city?.title &&
                    selectedCollege.state?.title &&
                    ", "}
                  {selectedCollege.state?.title}
                </p>
              )}
            </div>
          </Link>

          <Button
            variant="ghost"
            // size="icon"
            className="text-gray-400 hover:text-red-500 hover:bg-red-50 h-7 w-5"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            <X className="h-2 w-2"   />
          </Button>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search college for slot ${index + 1}...`}
          className="pl-10 bg-white text-black border-gray-400 focus:border-blue-300 focus:ring-blue-100"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />

        {results.length > 0 && query.length >= 3 && (
          <div className="absolute z-10 w-full mt-1 bg-white rounded-md shadow-lg border border-gray-200">
            <div
              className="max-h-[280px] overflow-y-auto"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#CBD5E0 #EDF2F7",
              }}
            >
              <ul className="py-1">
                {results.map((college) => (
                  <li
                    key={college._meilisearch_id}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer"
                    onClick={() => {
                      onSelect(college);
                      setQuery("");
                      setResults([]);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-50">
                        {college.logo?.formats?.thumbnail?.url ? (
                          <img
                            src={college.logo.formats.thumbnail.url}
                            alt={`${college.title} logo`}
                            className="w-6 h-6 object-contain"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = "/api/placeholder/24/24";
                              target.onerror = null;
                            }}
                          />
                        ) : (
                          <School className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{college.title}</div>
                        <div className="text-sm text-gray-500">
                          {college.indian_city?.title}, {college.state?.title}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {results.length > 0 && (
              <div className="px-4 py-2 border-t text-xs text-gray-500">
                Showing {results.length} results
              </div>
            )}
          </div>
        )}
      </div>
      <p className="text-sm text-gray-500 text-center px-4">
        {isSearching
          ? "Searching..."
          : "Type college name, city or any keywords"}
      </p>
    </div>
  );
};
