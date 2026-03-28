import { SearchParamsProps } from "@/types/types";
import {
  ExamDataForFilter,
  fetchCachedData,
  getLandingMetaData,
  getListingMetaData,
  transformExamData,
} from "@/utils/utils";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";
import { Seo } from "@/types/types";
import { Colleges } from "@/types/university-types";
import { CollegeList } from "@/modules/all-universities-list/college-list";
import CollegeFilter from "@/modules/all-universities-list/college-filter";
import { filter_values } from "@/types/filter_types";
import Navbar from "./navbar";
import MobileFilter from "@/modules/all-universities-list/responsive-filter";
import ExpandableArticle from "@/modules/blogs/component/listingDetail";
import FooterVariation_2 from "@/components/footer-variation-2";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import {
  ownershipData,
  feesData,
  HighestPackage,
  rank_publisher,
} from "../../../../utils/filter";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await getListingMetaData(
    "university-listing-latest-updates",
    params.slug,
  );
  if (!data.data?.[0]?.seo)
    return {
      title: `Best ${params.slug}  Colleges in India 2025 | Ranking, Fees & Admission`,
      description: `Explore the top ${params.slug} colleges in India for 2025. Get details on rankings, fees, admission process, eligibility, and placement opportunities. Find the best ${params.slug} institutes today!`,
    };
  const UniversityUrl = `universities/${params.slug}`;
  return createMetadata(data.data[0].seo, UniversityUrl);
}

export default async function UniversitiesList1({
  searchParams,
  params,
}: {
  searchParams: Readonly<SearchParamsProps>;
  params: { slug: string };
}) {
  const stream = params.slug;

  const indianStatesQuery =
    `/api/states?` +
    `fields[0]=title&fields[1]=slug` +
    `&filters[universityyys][streams][slug][$eq]=${stream}` +
    `&populate[universityyys][fields][0]=id` +
    `&sort=slug:asc` +
    `&pagination[pageSize]=35`;

  let cityQuery =
    `/api/indian-cities?` +
    `fields[0]=title&fields[1]=slug` +
    `&filters[universityyys][streams][slug][$eq]=${stream}` +
    `&populate[universityyys][fields][0]=id` +
    `&populate[state][fields][0]=title` +
    `&populate[state][fields][1]=slug` +
    `&sort=title:asc` +
    `&pagination[pageSize]=1232`;

  if (searchParams.state) {
    cityQuery += `&filters[state][slug][$eq]=${searchParams.state}`;
  }

  const navstreamQuery = `/api/streams?fields[0]=slug&fields[1]=title`;

  let listingDetailQuery = `/api/university-listing-latest-updates?filters[stream][slug][$eq]=${stream}`;
  if (searchParams.ownership) {
    listingDetailQuery += `&filters[ownership][title][$eq]=${searchParams.ownership}`;
  }

  if (searchParams.state) {
    listingDetailQuery += `&filters[indian_state][slug][$eq]=${searchParams.state}`;
  }

  if (searchParams.city) {
    listingDetailQuery += `&filters[city][slug][$eq]=${searchParams.city}`;
  }

  if (!searchParams.ownership && !searchParams.state && !searchParams.city) {
    listingDetailQuery += `&filters[ownership][title][$eq]&filters[indian_state][slug][$eq]&filters[city][slug][$eq]`;
  }

  const indian_states: filter_values = await fetchCachedData(indianStatesQuery);
  const cities: filter_values = await fetchCachedData(cityQuery);
  const navStreamData = await fetchCachedData(navstreamQuery);
  const listingDetailData = await fetchCachedData(listingDetailQuery);

  return (
    <>
      <div className="bg-white">
        <Navbar data={navStreamData.data} link="university-list" />
        <ExpandableArticle
          listingDetailData={listingDetailData}
          state={searchParams.state}
          city={searchParams.city}
          stream={stream}
          ownership={searchParams.ownership}
          filter="Colleges"
        />

        <div className="bg-white mb-4 h-auto lg:h-auto max-w-[1440px] mx-auto">
          {" "}
          <div className="lg:hidden  bg-white px-4 pt-4">
            <MobileFilter
              indianStates={indian_states}
              ownership={ownershipData}
              fees={feesData}
              highestPackage={HighestPackage}
              city={cities}
              rank_publisher={rank_publisher}
            />
          </div>
          <div className="flex flex-col lg:flex-row h-full lg:grid gap-x-4 grid-cols-12 relative">
            <div
              className="hidden lg:block col-span-3 lg:sticky lg:top-[120px] px-2"
              style={{
                overflow: "auto",
                scrollbarWidth: "thin",
                msOverflowStyle: "scrollbar",
                height: "calc(105vh - 10px)",
              }}
            >
              <CollegeFilter
                indianStates={indian_states}
                ownership={ownershipData}
                fees={feesData}
                highestPackage={HighestPackage}
                city={cities}
                rank_publisher={rank_publisher}
              />
            </div>
            <div
              className="bg-gray-50 h-full  col-span-9 overflow-hidden"
              // style={{
              //   overflow: "auto",
              //   scrollbarWidth: "thin",
              //   msOverflowStyle: "scrollbar",
              //   height: "calc(105vh - 10px)",
              // }}
            >
              <CollegeList stream={stream} />
            </div>
          </div>
        </div>
        <div></div>
        <ScrollToTop />
      </div>
      <FooterVariation_2 />
    </>
  );
}
