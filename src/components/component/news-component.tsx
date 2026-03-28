import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import {  NewsAttributes } from "@/types/types";
import { getTimeAgo } from "@/utils/utils";
import Link from "next/link";

interface BlogPageProps {
  data: NewsAttributes[];
  href: string
}

export function NewsComponent({ data, href }: BlogPageProps) {
  const [featuredNews, ...remainingNews] = data;


  return (
    <div className="">
      <header className="mb-4 border-b pb-2">
        <h1 className="lg:text-4xl text-2xl font-bold text-orange-500 -600 uppercase">
          latest News
        </h1>
        <p className="text-sm text-dark/50 font-medium lowercase">
          Stay informed with our lates News coverage on education and
          careers
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-4 gap-0 ">
        {/* Featured News */}
        <div className="lg:col-span-2">
          <Link href={`${href}/${featuredNews.slug}`}>
            <div className="relative mb-4">
              <ImageExtended
                src={featuredNews.image.url}
                alt="Main news"
                className="w-full h-auto"
                width="600"
                height="300"
                style={{ aspectRatio: "600/300", objectFit: "cover" }}
              />
              <div className="lg:absolute mt-2 mb-6 lg:mb-0 lg:mt-0 bottom-0 left-0 right-0 lg:bg-black bg-opacity-50 lg:text-white lg:p-4 text-dark ">
                <h2 className="lg:text-2xl text-xl font-bold line-clamp-2 ">{featuredNews.title}</h2>
                <div className="line-clamp-3">
                  <p className=" mt-2 font-semibold text-xs text-dark/60 lg:hidden block">{featuredNews.description}</p>
                </div>

              </div>
            </div>
          </Link>

          {remainingNews.slice(1, 6).map((item) => (
            <ul className="space-y-2" key={item.id}>
              <li className="border-b pb-2 my-4 border-dashed">
                <Link
                  href={`${href}/${item.slug}`}
                  className=" text-dark font-semibold block"
                >
                  <div className="flex gap-4 items-center">
                    <div className="relative col-span-2  h-20 w-auto lg:h-20  aspect-square">
                      <ImageExtended
                        src={item.image.url}
                        alt={item.image.alternativeText}
                        blurDataURL={item.image.blurhash}
                        className=" mb-2  object-cover object-center"
                        fill={true}
                      />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-dark text-base font-bold line-clamp-1">
                        {" "}
                        {item.title}
                      </h3>
                      <p className="line-clamp-2 text-xs text-dark/60">{item.description}</p>
                      <div className="flex justify-between items-center ">
                        <p className="text-muted-foreground text-xs mt-2">

                          {item.publishedAt ? getTimeAgo(item.publishedAt) : "Unknown"}
                        </p>

                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            </ul>
          ))}
        </div>

        {/* Sidebar */}
        <div className="lg:space-y-4 space-y-0">
          <div className="bg-white p-4 border rounded-md lg:block hidden">
            <div className="">
              {remainingNews.slice(0, 1).map((item) => (
                <div key={item.id}>
                  <Link href={`${href}/${featuredNews.slug}`}>
                    <div className="relative">
                      <ImageExtended
                        src={item.image.url}
                        alt="Shorts"
                        className="w-full h-auto object-cover object-center aspect-video"
                        width="200"
                        height="100"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-dark mt-3">
                      {item.title}
                    </h3>
                    <p className="line-clamp-3 text-xs text-dark/60 font-medium">{item.description}</p>
                    <p className="text-muted-foreground text-sm mt-3 font-normal">

                      {item.publishedAt ? getTimeAgo(item.publishedAt) : "Unknown"}
                    </p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-0">
            <h3 className="text-orange-500 text-xl font-bold border-b mb-3 pb-2">TRENDING VIDEOS</h3>
            <div>
              <iframe
                className="w-full h-56"
                src="https://www.youtube.com/embed/w6U5-ivxT9I?si=7IUb7FJrcULJCvRP&autoplay=1&mute=1"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-3 mb-4 lg:mb-0">
              <iframe
                className="w-full h-56"
                src="https://www.youtube.com/embed/ym3TAQKAX58?si=X7V3rHkcAwIvFYu3&autoplay=1&mute=1"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>

            </div>
          </div>
        </div>
      </div>
      

    </div>
  );
}