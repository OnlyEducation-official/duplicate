"use client";

import * as React from "react";
import { useState } from "react";
import {
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import SearchBox from "@/app/(main)/searchbox";
import { SearchResults } from "./ui/search_result";
import { baseUrlMapping, SearchResult } from "@/utils/meiliType";

interface SearchResults {
  type: "message" | "image" | "event" | "document" | "suggestion";
  title: string;
  subtitle?: string;
  date?: string;
  thumbnail?: string;
}

type TabOption = "exams" | "courses" | "colleges" | "articles";

interface KeywordItem {
  id: number;
  title: string;
  keyword: TabOption; // This ensures keyword is one of the allowed values
}


export function SpotlightSearch() {
  const [open, setOpen] = React.useState(false);
  const searchRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState<string>("");

  const [results, setResults] = useState<any[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  
  const abortRef = React.useRef<AbortController | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);


  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);


  const runSearch = React.useCallback(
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
  
          const res = await fetch("/api/search", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query: q }),
            signal: controller.signal,
          });
  
          if (!res.ok) throw new Error("Search failed");
  
          const data = (await res.json()) as SearchResult[];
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
    React.useEffect(() => {
      const t = window.setTimeout(() => {
        void runSearch(query);
      }, 250);
  
      return () => {
        window.clearTimeout(t);
        // do NOT abort here; abort happens when new search starts
      };
    }, [query, runSearch]);
  
    // ✅ keyboard navigation
    React.useEffect(() => {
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
          const base = baseUrlMapping[hit.source];
          const slug = (hit.slug as string) || "";
          if (slug) window.location.href = `${base}${slug}`;
        }
      };
  
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }, [isSearchOpen, results, selectedIndex]);
  
    // ✅ scroll selected into view
    React.useEffect(() => {
      if (!containerRef.current) return;
      if (selectedIndex < 0) return;
  
      const container = containerRef.current;
      const el = container.children[selectedIndex] as HTMLElement | undefined;
      if (!el) return;
  
      container.scrollTop =
        el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2;
    }, [selectedIndex]);
  
    // ✅ close on outside click
    React.useEffect(() => {
      if (!isSearchOpen) return;
      const onClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (!target.closest("[data-search-root]")) setIsSearchOpen(false);
      };
      window.addEventListener("mousedown", onClick);
      return () => window.removeEventListener("mousedown", onClick);
    }, [isSearchOpen]);


  return (
    <div className="relative max-w-7xl">
      <Button
        onClick={() => setOpen(!open)}
        variant="outline"
        className="text-dark/70 text-sm hover:bg-white w-full cursor-text justify-between"
      >
        <span>search for college, course, exam...</span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>{" "}
      </Button>
      {open && (
        <div className="fixed inset-0 z-50 top-16">
          <div className="min-h-full px-4 text-center">
            <div
              onClick={() => setOpen(!open)}
              className="fixed  inset-0 h-[100dvh] backdrop-blur-sm bg-black/40"
              aria-hidden="true"
            />
            <div
              ref={searchRef}
              className="inline-block w-full max-w-2xl  text-left align-middle transition-all transform"
            >
              <div className="relative m bg-white rounded-lg shadow-2xl overflow-hidden mt-[15vh]  lg:mt-[10vh] ">
                <div className="flex items-center flex-1 relative">
                  {/* Banner Search bar */}
                  <SearchBox
                    query={query}
                    setQuery={setQuery}
                    results={results}
                    selectedIndex={selectedIndex}
                  />
                  <div
                    onClick={() => setOpen(!open)}
                    className="absolute right-3 top-2 text-black z-10"
                  >
                    <X />
                  </div>
                </div>
                <div
                  ref={containerRef}
                  className=" w-full bg-white rounded-xl max-h-[70vh]  text-black top-0 overflow-y-scroll border"
                >
                  <SearchResults results={results} query={query} />
                  {query && !results.length && (
                    <div className="p-4 text-center text-gray-500">
                      No results found for "{query}"
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
