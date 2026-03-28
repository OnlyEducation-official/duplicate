import React from "react";
import { getMetaData, fetchCachedData } from "@/utils/utils";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";
import { Seo } from "@/types/types";
import { viewTrackingService } from "@/app/data/services/viewTrackingService";
import ArticlePage from "@/components/shared-content-page";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await getMetaData("articles", params.slug);
  if (!data.data[0].seo) {
    return {
      title: data.data[0].title,
      description: data.data[0].description,
    };
  }

  const seo: Seo = data.data[0].seo;
  const articleUrl = `articles/${params.slug}`;
  // Pass slug to handle canonical fallback
  return createMetadata(seo, articleUrl);
}

export default async function Blog({ params }: { params: { slug: string } }) {
  const blogQuery = `/api/articles?populate[createdBy][populate]=true&populate[image][populate]=true&filters[slug][$eq]=${params.slug}`;
  const latestBlogQuery = `/api/articles?populate[image][populate]=true&pagination[pageSize]=8&sort[1]=publishedAt:desc`;

  const data = await fetchCachedData(blogQuery);
  const latestData = await fetchCachedData(latestBlogQuery);
  const path = `https://onlyeducation.in/articles/${params.slug}`; //to get full path url for sharing the news ,via server component NOTE: not using usePathname as it will convert the child into client

  const articleId = data.data[0].id;

  await viewTrackingService.trackArticleView(`article-${articleId}`);

  const viewCount = await viewTrackingService.getArticleViews(
    `article-${articleId}`
  );

  const formattedView = await viewTrackingService.formatViews(viewCount);

  return (
    <ArticlePage
      data={data.data[0]}
      latestData={latestData.data}
      path={path}
      type={"articles"}
      views={formattedView}
    />
  );
}
