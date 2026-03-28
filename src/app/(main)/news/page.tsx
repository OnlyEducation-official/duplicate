import {
  fetchCachedData,
  getLandingMetaData,
} from "@/utils/utils";
import { SearchParamsProps, Seo } from "@/types/types";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";
import NewsSection from "@/components/component/news-section";
import { Category } from "@/modules/blogs/component/BlogIndexPage";
import Providers from "@/app/(listing)/providers/provider";

export async function generateMetadata(): Promise<Metadata> {
  const seoQ = "/api/news-page?populate[seo][populate]=true";
  const data = await getLandingMetaData(seoQ);
  if (!data || !data.seo) return {};
  const seo: Seo = data.seo;
  return createMetadata(seo);
}

const categorydata =
  "/api/categories?fields[0]=slug&fields[1]=name&populate[news][fields][0]=title&filters[news][$notNull]=true&sort=name:asc";

export default async function Page() {
  const categories = await fetchCachedData(categorydata);

  const cat: Category[] = categories.data;

  return (
    <Providers>
      <header className="mb-2">
        <div className="max-w-3xl mx-auto text-center px-4">

          <h1 className="text-2xl sm:text-3xl lg:text-7xl font-semibold tracking-tight text-slate-900">
            Education News
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Latest updates on exams, admissions, policies, and colleges.
          </p>

        </div>
      </header>

      <NewsSection cat={cat} key={0} />

    </Providers>
  );
}
