"use client";

import { recentlyViewed } from "@/types/types";
import { useEffect, useState } from "react";
import Link from "next/link";

const RecentlyViewedUniversity = () => {
  const [item, setItem] = useState<recentlyViewed[] | null>(null);

  useEffect(() => {
    const ISSERVER = typeof window === "undefined";
    if (ISSERVER) return;

    const storedItem = localStorage.getItem("recentlyViewed");

    if (storedItem) {
      try {
        const parsedItem: recentlyViewed[] = JSON.parse(storedItem);
        setItem(parsedItem);
      } catch (error) {
        console.error(
          "Failed to parse recentlyViewed from localStorage",
          error
        );
        setItem(null);
      }
    }
  }, []);

  return (
    <>
      {item ? (
        <div className=" mt-2">
          <p className=" text-light text-lg text-center justify-between items-center flex sm:flex-row">
            Recently viewed colleges
          </p>
          <div className="gap-x-3  overflow-x-auto mt-1.5 grid grid-cols-3 gap-2 ">
            {item.map((viewedItem) => (
              <div
                className=" flex items-start text-clip  gap-2 border rounded-sm py-1 hover:"
                key={viewedItem.slug}
              >
                <div className="flex flex-col  items-center w-full h-full">
                  <Link href={"/university/" + viewedItem.slug}>
                   
                    <p className="text-sm text-center line-clamp-1 overflow-hidden">
                    {viewedItem.slug}
                  </p>
                  </Link>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default RecentlyViewedUniversity;
