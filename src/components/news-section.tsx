// NewsSection.tsx (Server Component)
import { fetchFrequentData } from "@/utils/utils";
import { newsListQuery } from "@/app/data/quries/news-query";
import NewsSectionClient from "./NewsSectionClient";
import type { NewsItem } from "./NewsSectionClient";

export default async function NewsSection() {
  const latestNewsData = await fetchFrequentData(newsListQuery, 1);
  const latestData: NewsItem[] = latestNewsData?.data?.slice(0, 10) ?? [];

  if (!latestData.length) return null;

  const [featuredNews, ...remainingNews] = latestData;

  return (
    <NewsSectionClient
      featuredNews={featuredNews}
      remainingNews={remainingNews.slice(0, 8)}
    />
  );
}