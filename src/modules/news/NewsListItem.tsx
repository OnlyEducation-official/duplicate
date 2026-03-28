// components/EducationCareerSection.tsx
import Link from "next/link";
import { ImageExtended } from "@/modules/common/extended-image/extended-image";
import {  NewsAttributes } from "@/types/types";
import { getTimeAgo } from "@/utils/utils";

interface EducationCareerSectionProps {
  data: NewsAttributes[];
  href: string;
}

const NewsListItem: React.FC<EducationCareerSectionProps> = ({ data, href }) => {
  return (
    <section className="mt-1 lg:mt-8">
      <h2 className="lg:text-2xl text-xl font-bold text-orange-500 mb-4 uppercase">
        EDUCATION AND CAREER NEWS
      </h2>
      <div className="border-b mb-4" />
      <div className="hidden lg:block">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.map((item) => (
            <div className="bg-white p-4 border rounded-md flex flex-col" key={item.id}>
              <Link href={`${href}/${item.slug}`}>
                <div>
                  <ImageExtended
                    src={item.image.url}
                    blurDataURL={item.image.blurhash}
                    alt={item.image.alternativeText}
                    className="w-full h-auto mb-2"
                    width="200"
                    height="150"
                    style={{ aspectRatio: "200/150", objectFit: "cover" }}
                  />
                </div>
              </Link>
              <div className="flex flex-col justify-between h-full">
                <Link href={`${href}/${item.slug}`}>
                  <h3 className="font-bold text-dark">{item.title}</h3>
                </Link>
                <p className="text-muted-foreground text-sm">
                  Published {item.publishedAt ? getTimeAgo(item.publishedAt) : "Unknown"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2 block lg:hidden">
        {data.map((item) => (
          <ul key={item.id}>
            <li className="border-b pb-2 my-4 border-dashed">
              <Link href={`${href}/${item.slug}`} className="text-dark font-semibold block">
                <div className="flex gap-4 items-center">
                  <div className="relative col-span-2 h-20 w-auto lg:h-20 sm:h-24 aspect-square">
                    <ImageExtended
                      src={item.image.url}
                      alt={item.image.alternativeText}
                      blurDataURL={item.image.blurhash}
                      className="mb-2 object-cover object-center w-20 h-20"
                      fill={true}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-dark text-base font-bold line-clamp-1">{item.title}</h3>
                    <p className="line-clamp-2 text-xs text-dark/60">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-muted-foreground text-xs mt-2">
                        {item.createdAt ? getTimeAgo(item.createdAt) : "Unknown"}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          </ul>
        ))}
      </div>
    </section>
  );
};

export default NewsListItem;
