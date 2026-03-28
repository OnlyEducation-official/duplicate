"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "./ui/button";
import { SearchResults } from "./ui/search_result";
import SearchBox from "@/app/(main)/searchbox";
import { SearchItem } from "@/types/search_types";

export const baseUrlMapping: Record<string, string> = {
  Exam: "/exams/",
  Course: "/courses/",
  University: "/university/",
  Article: "/articles/",
};

function getResultHref(item: SearchItem) {
  const base = baseUrlMapping[item.source];
  const slug = (item.slug as string) || "";
  return base && slug ? `${base}${slug}` : "";
}

export function SearchComponent() {
  const router = useRouter();

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = React.useState(-1);
  const [loading, setLoading] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const trimmedQuery = query.trim();
  const showResults = open && trimmedQuery.length >= 2;

  const handleClose = React.useCallback(() => {
    abortRef.current?.abort();
    setOpen(false);
    setQuery("");
    setResults([]);
    setSelectedIndex(-1);
    setLoading(false);
  }, []);

  const handleOpen = React.useCallback(() => {
    setOpen(true);
  }, []);

  const focusSearchInput = React.useCallback(() => {
    requestAnimationFrame(() => {
      input?.current?.focus()
    });
  }, []);

  const openMobile = React.useCallback(() => {
    setOpen(true);
    focusSearchInput();
  }, [focusSearchInput]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "e" || e.key === "k")) {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  React.useEffect(() => {
    if (!open) return;
    focusSearchInput();
  }, [open, focusSearchInput]);

  const runSearch = React.useCallback(async (qRaw: string) => {
    const q = qRaw.trim();

    if (q.length < 2) {
      abortRef.current?.abort();
      setResults([]);
      setSelectedIndex(-1);
      setLoading(false);
      return;
    }

    abortRef.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
        signal: controller.signal,
      });

      if (!res.ok) {
        throw new Error("Search failed");
      }

      const data = (await res.json()) as SearchItem[];

      if (controller.signal.aborted) return;

      setResults(data);
      setSelectedIndex(data.length ? 0 : -1);
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;

      setResults([]);
      setSelectedIndex(-1);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      void runSearch(query);
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, [open, query, runSearch]);

  React.useEffect(() => {
    if (!showResults) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (!results.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev <= 0 ? results.length - 1 : prev - 1
        );
        return;
      }

      if (e.key === "Enter" && selectedIndex >= 0) {
        e.preventDefault();
        const href = getResultHref(results[selectedIndex]);
        if (href) {
          handleClose();
          router.push(href);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showResults, results, selectedIndex, router, handleClose]);

  React.useEffect(() => {
    if (selectedIndex < 0) return;

    const activeContainer =
      window.innerWidth < 640 ? mobileResultsRef.current : desktopResultsRef.current;

    if (!activeContainer) return;

    const el = activeContainer.children[selectedIndex] as HTMLElement | undefined;
    if (!el) return;

    el.scrollIntoView({
      block: "nearest",
    });
  }, [selectedIndex]);

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (target && !rootRef.current?.contains(target)) {
        handleClose();
      }
    };

    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open, handleClose]);

  React.useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

const desktopResultsRef = React.useRef<HTMLDivElement>(null);
const mobileResultsRef = React.useRef<HTMLDivElement>(null);

const ResultsPanel = ({
  containerRef,
  className,
}: {
  containerRef: React.RefObject<HTMLDivElement>;
  className: string;
}) => (
  <div ref={containerRef} className={className}>
    <SearchResults results={results} query={query} onSelect={handleClose} />
    {loading && (
      <div className="p-4 text-center text-sm text-gray-500">Searching...</div>
    )}
    {!loading && trimmedQuery.length >= 2 && !results.length && (
      <div className="p-4 text-center text-gray-500">
        No results found for "{query}"
      </div>
    )}
  </div>
);

  return (
    <div
      ref={rootRef}
      data-search-root
      className="relative flex w-full justify-end sm:justify-start"
    >
      <Button
        onClick={handleOpen}
        variant="outline"
        className="hidden w-full max-w-[40rem] cursor-text justify-between text-sm text-dark/70 hover:bg-white sm:block"
      >
        <span>Search for college, course, exam...</span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
          <span className="text-xs">⌘</span>e
        </kbd>
      </Button>

      <Button
        onClick={openMobile}
        variant="outline"
        className="border-none p-0 text-sm text-dark/70 sm:hidden"
      >
        <Search className="text-black" size={25} />
      </Button>

      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />

          <div className="fixed inset-x-0 top-16 z-50 hidden px-4 sm:block">
            <div className="mx-auto w-full max-w-2xl">
              <div className="relative mt-[10vh] overflow-hidden rounded-lg bg-white shadow-2xl">
                <div className="relative flex items-center">
                  <SearchBox
                    query={query}
                    setQuery={setQuery}
                    results={results}
                    selectedIndex={selectedIndex}
                    placeholder="Search for college, course, exam..."
                  />
                  <button
                    onClick={handleClose}
                    className="absolute right-3 top-2 z-10 cursor-pointer text-black"
                    aria-label="Close search"
                  >
                    <X />
                  </button>
                </div>

                <ResultsPanel
                  containerRef={desktopResultsRef}
                  className="max-h-[70vh] overflow-y-auto border bg-white text-black"
                />
              </div>
            </div>
          </div>
        </>
      )}

      <div
        id="mobile-search-wrap"
        className="absolute right-[-25px] top-0 z-50 flex bg-white sm:hidden"
        style={{
          left: -25,
          height: 64,
          transform: open ? "translateY(0)" : "translateY(-65px)",
          transition: "transform 220ms ease",
        }}
      >
        <div className="flex w-full items-center justify-center gap-x-3 px-[25px]">
          <div className="relative w-full">
            <div className="relative flex items-center">
              <SearchBox
                query={query}
                setQuery={setQuery}
                results={results}
                selectedIndex={selectedIndex}
                placeholder="Search for college, course, exam..."
                className="truncate pr-10"
              />
              <button
                onClick={handleClose}
                className="absolute right-3 top-2 z-10 cursor-pointer text-black"
                aria-label="Close search"
              >
                <X />
              </button>
            </div>

            {showResults && (
              <ResultsPanel
                containerRef={mobileResultsRef}
                className="absolute w-full max-h-[70vh] overflow-y-auto rounded-xl border bg-white text-black"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}