import FooterVariation_2 from "@/components/footer-variation-2";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { AbroadList } from "@/modules/all-abroad-list/abroad-list";
import CurrentYearDisplay, { fetchCachedData, getAbroadMetaData } from "@/utils/utils";
import React from "react";
import Navbar from "../../universities/[slug]/navbar";
import { createMetadata } from "@/utils/seo";
import { Metadata } from "next";
import ExpandableArticle from "@/modules/blogs/component/listingDetail";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}
): Promise<Metadata> {
  const seo = `/api/abroad-listing-latest-updates?filters[abroad_country][slug][$eq]=${params.slug}&populate[seo][populate][metaSocial][populate]=true&populate[seo][populate][metaImage][populate]=true&fields[0]=id&fields[1]=title`
  const data = await fetchCachedData(seo)
  const currYear = CurrentYearDisplay()

  if (!data.data?.[0]?.seo) return {
    title: `Best Colleges in ${params.slug} ${currYear} | Admission, Fees, Ranking.... `,
    description: `Explore the top ${params.slug} colleges in ${currYear}. Get details on admission, fees, and placement opportunities. Find the best ${params.slug} institutes today!`,
  };
  const UniversityUrl = `university-list/${params.slug}`;
  return createMetadata(data.data[0].seo, UniversityUrl);
}

const Studyabroad = async ({
  params }: {
    params: { slug: string };
  }) => {

  const navstreamQuery = `/api/streams?fields[0]=slug&fields[1]=title`;
  const listingDetailQuery = `/api/abroad-listing-latest-updates?populate[abroad_country]=true&filters[abroad_country][slug][$eq]=${params.slug}`

  const navStreamData = await fetchCachedData(navstreamQuery);
  const listingDetailData = await fetchCachedData(listingDetailQuery);


  return (
    <>
      <div className=" overflow-y-auto bg-white">
        <Navbar data={navStreamData.data} link="university-list" abroad={params.slug} />
        <div className="bg-white mb-4 h-full overflow-y-hidden lg:h-auto max-w-7xl mx-auto">
          {" "}

          <ExpandableArticle
            listingDetailData={listingDetailData}
            state=""
            city=""
            stream=""
            ownership=""
            filter="Colleges"
          />

          <div className="flex flex-col lg:flex-row h-full lg:grid gap-x-2 grid-cols-12 relative ">

            <div className="bg-gray-50 h-full rounded-2xl col-span-full overflow-hidden ">
              <AbroadList country={params.slug} />
            </div>
          </div>
        </div>
        <div></div>
        <ScrollToTop />
      </div>
      <FooterVariation_2 />
    </>
  );
};

export default Studyabroad;
