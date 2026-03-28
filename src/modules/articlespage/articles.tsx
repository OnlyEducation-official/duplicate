import { ArticleAttributes } from "@/types/types";
import React from "react";
import { ImageExtended } from "../common/extended-image/extended-image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface BlogPageProps {
  data: {
    data: ArticleAttributes[];
  };
  href: string;
}

const Articles = ({ data }: BlogPageProps) => {
  const baseUrl = "https://onlyeducation.in/articles/";
  // Limit to 10 articles
  const limitedArticles = data.data.slice(0, 10);

  return (
    <div className="py-9 border-b">
      <div className="container">
        <div className="flex justify-center  mb-6">
          <h2 className="text-dark  md:text-3xl text-xl sm:text-2xl pl-2 lg:pl-0 font-bold inline-block">
            Explore Our Articles
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 py-4 lg:gap-8 gap-4">
          {limitedArticles.map((item) => (
            <div
              key={item.id}
              className="grid border-b border-dashed grid-rows-[1fr,auto] sm:px-3 py-2 rounded-lg"
            >
              <Link href={`${baseUrl}${item.slug}`}>
                <div className="grid grid-cols-3">
                  <div className="col-span-2 mr-3">
                    <h3 className="font-bold text-dark text-base lg:text-lg line-clamp-1 lg:line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="line-clamp-2 text-black/65 font-normal text-sm mt-2">
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <p className="mt-1 text-xs sm:text-sm text-dark/75 pt-1 inline-block">
                        {item.publishedAt
                          ? new Date(item.publishedAt)?.toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : ""}
                      </p>
                    </div>
                  </div>
                  <div className="relative aspect-video rounded-sm overflow-hidden ml-1 h-full w-full">
                    <ImageExtended
                      src={item.image.url}
                      alt={item.title}
                      className="grid-cols-1 object-cover object-top"
                      fill={true}
                    />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <Link href={"/articles"}>
            <Button className="text-sm md:text-base rounded-full hover:bg-blue-500 bg-[#0077ED] text-white transition duration-300 ease-in-out">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Articles;
