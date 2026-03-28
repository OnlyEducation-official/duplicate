import React from "react";
import { ArticleAttributes } from "@/types/types";
import Link from "next/link";
import { ImageExtended } from "../common/extended-image/extended-image";
import { CalendarDaysIcon } from "lucide-react";

interface RelatedUniversities {
  data: ArticleAttributes[];
  className?: string;
}

const UniversitiesNews = ({ data }: RelatedUniversities) => {
  const path = "news/";

  return (
    <div className="sticky top-0">
      <div className="w-full max-w-full xl:max-w-md  rounded-sm overflow-hidden">
        <div className=" text-black py-2 border-b bg-gray-300 ">
          <h2 className="text-xl font-medium text-center">
            Latest Education News
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {data.map((item) => (
            <div
              key={item.id}
              className="py-3 hover:bg-gray-50 transition duration-150 ease-in-out"
            >
              <Link href={`/${path}/${item.slug}`}>
                <div className="flex  space-x-4">
                  <div className="flex-shrink-0">
                    <ImageExtended
                      src={item.image.formats.thumbnail.url}
                      placeholder="blur"
                      blurDataURL={item.image.blurhash}
                      alt={item.title}
                      width={80}
                      height={60}
                      className="rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm   text-dark font-semibold line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center text-xs text-gray-500 mt-1 font-medium">
                      <CalendarDaysIcon className="mr-1 h-3 w-3" />
                      <span>
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : "Unknown"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-500 mt-1"></div>
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-gray-50">
          <Link href={`/news`} className="">
            <div className="flex w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#29283d] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              More News
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UniversitiesNews;
