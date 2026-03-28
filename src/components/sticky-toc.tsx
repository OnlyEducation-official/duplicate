"use client";

import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ScrollArea } from "./ui/scroll-area";

export interface TOCItem {
  id: string;
}

export interface StickyTOCProps {
  items: TOCItem[];
}

export function StickyToc({ items }: StickyTOCProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [tocItems, setTocItems] = useState<Array<{ id: string; text: string }>>(
    []
  );
  const observer = useRef<IntersectionObserver | null>(null);

  
  useEffect(() => {
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    observer.current = new IntersectionObserver(handleObserver, {
      rootMargin: "-20% 0% -35% 0%",
    });

    const newTocItems = items.map((item) => {
      if (item !== undefined) {
        const element = document.getElementById(item.toString());
        if (element) {
          observer.current?.observe(element);
          return {
            id: item.toString(),
            text: element.textContent || item.toString(),
          };
        }
        return {
          id: item.toString(),
          text: item.toString(),
        };
      }
    }).filter(Boolean); // <- This removes undefined

    setTocItems(newTocItems as { id: string; text: string }[]);
  }, [items]);


  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Add highlight class
      element.classList.add("highlight");

      // Remove the class after 500ms
      setTimeout(() => {
        element.classList.remove("highlight");
      }, 500);

      // Scroll into view
      element.scrollIntoView({
        behavior: "auto",
        block: "center",
        inline: "nearest",
      });
    }
  };

  return (
    <nav
      aria-label="Table of contents"
      className="  w-full text-black "
      style={{ maxHeight: "100dvh" }}
    >
      <h3 className="mb-2 pb-2 font-semibold text-left text-lg b ">Contents</h3>

      <ScrollArea className="max-h-[100dvh]">
        <div className="overflow-auto ml-3 border-l">
          <ul className="space-y-2">
            {tocItems.map((item,index) => (
              <li key={index}>
                <Link
                  href={`#${item.id}`}
                  className={cn(
                    "block py-1 px-2 text-sm font-medium  transition-colors",
                    "hover:text-black",
                    activeId == item.id
                      ? "text-black font-semibold border-l-2 py-2 rounded-r-sm border-black bg-gray-200"
                      : "text-muted-foreground"
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(item.id);
                  }}
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </ScrollArea>
    </nav>
  );
}
