import Link from "next/link";
import { Clock } from "lucide-react";
import { ArticleAttributes } from "@/types/types";
import parse from "html-react-parser";

import { ShareComponent } from "@/modules/share-component";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import { ScrollToTop } from "./ui/scroll-to-top";
interface Props {
  data: ArticleAttributes;
  latestData: ArticleAttributes[];
  path: string;
  views: string;
  type: string;
}

export default function SharedContentPage({
  data,
  latestData,
  path,
  views,
  type,
}: Props) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 mt-36">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <article>
            <h1 className="text-2xl font-bold mb-4">{data.title}</h1>

            <div className=" text-sm text-gray-600 mb-6 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {data.readingTime}
                </span>

                <span className="flex items-center hover:text-blue-600">
                  <ShareComponent url={path} />
                </span>
                <span className="flex items-center hover:text-blue-600">
                  <svg
                    className="w-5 h-5 mr-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {views} Views
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3 mb-6">
              <ImageExtended
                src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/logo_svg_3_1_c94aac3790.svg"
                alt="Author"
                width={48}
                height={48}
                className="rounded-full object-cover"
              />
              <div>
                <div className="flex items-center">
                  {/* <h3 className="font-medium text-blue-600 capitalize">{data.createdBy?.firstname}{" "}{data.createdBy?.lastname}</h3> */}
                  {/* <svg
                    className="w-4 h-4 text-blue-500 ml-1"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg> */}
                </div>

                <div className="flex">
                  <span className="text-sm text-gray-700 ">
                    {/* {data.createdBy?.username == "garima"
                      ? "Assistant Manager - Content"
                      : "Content writer - Only education"} */}
                    {"Only Education"}
                  </span>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground ">
                    <span className="px-1">·</span>
                    <time>
                      <span>
                        {" "}
                        {data.publishedAt
                          ? new Date(data.publishedAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )
                          : "Unknown"}
                      </span>
                    </time>
                  </div>
                </div>
              </div>

              <div className=" mt-0.5"></div>
            </div>

            <div className="prose max-w-none break-words">
              <p className="text-gray-600 italic">{data.description}</p>

              <ImageExtended
                src={data.image.url}
                alt="NLP Concept Illustration"
                width={800}
                height={400}
                className="my-6 rounded-lg"
                blurDataURL={data.image.blurhash}
                placeholder="blur"
              />
              {parse(data.ckeditor_content)}
            </div>
          </article>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 md:border-l md:pl-6  ">
          <div className="sticky top-6 ">
            <div className="flex items-center w-full justify-between">
              <h2 className="text-xl font-bold mb-4 ">Latest {type}</h2>
              <Link
                className="mb-4 text-blue-500 underline hover:text-blue-400 transition-colors"
                href={`/${type}`}
              >
                view all
              </Link>
            </div>
            <div className="space-y-6 md:max-h-[90dvh]  md:overflow-y-scroll md:no-scrollbar">
              {latestData.map((item, i) => {
                return (
                  <div
                    key={i}
                    className="grid grid-cols-10 gap-x-2 border-b pb-3 border-dashed "
                  >
                    <Link
                      className="col-span-2"
                      href={`/${type}/${item.slug}`}
                    >
                      <ImageExtended
                        src={item.image.url}
                        alt="Blog thumbnail"
                        width={80}
                        height={80}
                        className="rounded-md "
                      />
                    </Link>
                    <div className="col-span-8">
                      <Link href={`/${type}/${item.slug}`}>
                        <h3 className="font-medium text-sm mb-1 hover:text-blue-600 cursor-pointer">
                          {item.title}
                        </h3>
                      </Link>
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          <time>
                            <span>{item.readingTime}</span>
                          </time>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
      <ScrollToTop />

    </div>
  );
}
