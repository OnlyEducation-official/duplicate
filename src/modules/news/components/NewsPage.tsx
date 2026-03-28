import React from "react";
import {  NewsAttributes } from "@/types/types";
import NewsListItem from "@/modules/news/NewsListItem";
import { NewsComponent } from "@/components/component/news-component";

interface BlogPageProps {
  data: NewsAttributes[];
  href: string;
  heading: string;
}

const NewsPage: React.FC<BlogPageProps> = ({
  data,
  href
}: BlogPageProps) => {


    const latestData = data.slice(0, 7);
    const remainingData = data.slice(7);

  return (
    <section className=" px-2 md:px-8 ">
    <NewsComponent  data={latestData} href="/news/"/>
    <NewsListItem  data={remainingData} href={href}/>
    </section>
  );
};

export default NewsPage;
