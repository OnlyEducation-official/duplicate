// ExploreArticles.tsx (Server)
import { fetchFrequentData } from "@/utils/utils";
import { blogListQuery } from "@/app/data/quries/articles-query";
import type { ArticleAttributes } from "@/types/types";
import ExploreArticlesClient from "./ExploreArticlesClient";

export default async function ExploreArticles() {
  const articlesData = await fetchFrequentData(blogListQuery, 1);

  const articles: ArticleAttributes[] = articlesData?.data ?? [];
  const limitedArticles = articles.slice(0, 8);

  if (!limitedArticles.length) return null;

  return (
    <ExploreArticlesClient
      articles={limitedArticles}
      baseUrl="/articles/"
    />
  );
}