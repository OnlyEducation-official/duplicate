import React from "react";
import { getMetaData, getNewsData } from "@/utils/utils";
import { Metadata } from "next";
import {  latestNews } from "@/app/data/quries/news-query";
import { createMetadata } from "@/utils/seo";
import { Seo } from "@/types/types";
import NewsPage from "@/components/shared-content-page";
import { viewTrackingService } from "@/app/data/services/viewTrackingService";




export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await getMetaData("news", params.slug);
  if (!data.data[0].seo) return {
    title: data.data[0].title,
    description:
    data.data[0].description,
  };
  const seo: Seo = data.data[0].seo;
  
  const NewsUrl = `news/${params.slug}`;
  return createMetadata(seo, NewsUrl);
}

export default async function Blog({ params }: { params: { slug: string } }) {
  const newsQuery = `/api/news?populate[createdBy][populate]=true&populate[image][populate]=true&filters[slug][$eq]=${params.slug}`;
  const data = await getNewsData(newsQuery);
  const latestData = await getNewsData(latestNews);
  const path=`https://onlyeducation.in/news/${params.slug}` //to get full path url for sharing the news ,via server component NOTE: not using usePathname as it will convert the child into client

  const newsId = data.data[0].id

  await viewTrackingService.trackArticleView(`news-${newsId}`)

  const viewCount = await viewTrackingService.getArticleViews(`news-${newsId}`)

  const formattedView = await viewTrackingService.formatViews(viewCount)



  return (
   <>
    <NewsPage data={data.data[0]} latestData={latestData.data} path={path} type={"news"} views={formattedView}/>
   </>

  );
}
