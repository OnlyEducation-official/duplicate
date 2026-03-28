import { category } from "@/app/data/quries/articles-query";
import { fetchCachedData, getLandingMetaData } from "@/utils/utils";
import BlogIndexPage, {
  Category,
} from "@/modules/blogs/component/BlogIndexPage";
import { SearchParamsProps, Seo } from "@/types/types";
import { createMetadata } from "@/utils/seo";
import { Metadata } from "next";
import Providers from "@/app/(listing)/providers/provider";
import Navbar from "@/modules/navbar";
import FooterVariation_2 from "@/components/footer-variation-2";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export async function generateMetadata(): Promise<Metadata> {
  const seoQ = "/api/blog-page?populate[seo][populate]=true";
  const data = await getLandingMetaData(seoQ);
  if (!data || !data.seo) return {};
  const seo: Seo = data.seo;
  return createMetadata(seo);
}

export default async function Page({
  searchParams,
}: {
  searchParams: Readonly<SearchParamsProps>;
}) {
  const categories = await fetchCachedData(category);
  const categoryList: Category[] = categories.data;

  return (
    <>
      <Navbar />
      <Providers>
        <BlogIndexPage catdata={categoryList} />
      </Providers>
      <ScrollToTop />
      <FooterVariation_2 />
    </>
  );
}
