"use client";

import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTrigger,
  DrawerClose,
} from "@/components/ui/drawer";
import { IndentIncrease } from "lucide-react";

interface TOCItem {
  id: string;
}

interface StickyTOCProps {
  items: TOCItem[];
}

export function ResponsiveToc({ items }: StickyTOCProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [activeHeadingText, setActiveHeadingText] = useState<string>("");
  const [tocItems, setTocItems] = useState<Array<{ id: string; text: string }>>(
    []
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const drawerContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
          setActiveHeadingText(entry.target.textContent || "Table of Contents");
        }
      });
    };
  
    observer.current = new IntersectionObserver(handleObserver, {
      rootMargin: "-20% 0% -35% 0%",
    });
  
    const newTocItems = items.map((item) => {
      const element = document.getElementById(item.toString()); // Convert numeric item to string
      if (element) {
        observer.current?.observe(element);
        return { id: item.toString(), text: element.textContent || item.toString() }; // Ensure id is a string
      }
      return { id: item.toString(), text: item.toString() }; // Handle the fallback case with the correct types
    });
  
    setTocItems(newTocItems);
  
    return () => observer.current?.disconnect();
  }, [items]);
  


  const scrollToActiveItem = () => {
    if (drawerContentRef.current && activeId) {
      const activeElement = drawerContentRef.current.querySelector(
        `[href="#${activeId}"]`
      );
      if (activeElement) {
        const drawerContent = drawerContentRef.current;
        const itemHeight = activeElement.clientHeight;
        const scrollPosition =
          (activeElement as HTMLElement).offsetTop - itemHeight * 2;
        drawerContent.scrollTop = scrollPosition;
      }
    }
  };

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

      setIsDrawerOpen(false);

    }
  };  

  useEffect(() => {
    if (isDrawerOpen) {
      scrollToActiveItem();
    }
  }, [isDrawerOpen, activeId]);

  return (
    <>
      <Drawer onOpenChange={(open) => setIsDrawerOpen(open)}>
        <DrawerTrigger className="flex items-center w-screen py-3 bg-gray-200 hover:bg-gray-300 border-y border-gray-400 hover:shadow-lg m-0 transition-all duration-200 ease-in-out">
          <IndentIncrease
            className="h-4 w-5 ml-3 flex-shrink-0 text-gray-600 hover:bg-gray-700 hover:text-white transition-all duration-200 ease-in-out"
            style={{ borderRadius: "0" }}
          />
          <span
            className={cn(
              "font-normal text-lg text-black pl-3 line-clamp-1",
              activeHeadingText.length > 20 ? "text-sm" : "text-lg"
            )}
            title={activeHeadingText}
          >
            {activeHeadingText}
          </span>
        </DrawerTrigger>

        <DrawerContent className="bg-white shadow-lg rounded-lg z-50">
          <DrawerHeader className="border-b p-4">
            <h2 className="text-xl font-bold">Table of Contents</h2>
          </DrawerHeader>
          <DrawerDescription className="h-96 overflow-y-auto p-4">
            <ul className="space-y-2 list-outside">
              {tocItems.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    "rounded-md transition-all duration-300 ease-in-out",
                    activeId === item.id
                      ? "bg-gray-300  text-black font-medium border-l-2 border-l-black"
                      : "hover:bg-slate-100"
                  )}
                >
                  <Link
                    href={`#${item.id}`}
                    className={cn(
                      "block py-2 text-sm transition-colors px-2 ",
                      "hover:text-black",
                      activeId == item.id
                        ? " text-black bg-gray-300 py-3 font-medium"
                        : "text-muted-foreground"
                    )}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(item.id);
                    }}
                  >
                    <DrawerClose className="text-start w-full block">
                      {item.text}
                    </DrawerClose>
                  </Link>
                </li>
              ))}
            </ul>
          </DrawerDescription>
        </DrawerContent>
      </Drawer>
    </>
  );
}
