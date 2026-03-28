import { SearchParamsProps } from "@/types/types";
import { fetchCachedData, getLandingMetaData, getListingMetaData, getMetaData } from "@/utils/utils";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";
import { Seo } from "@/types/types";
import CollegeFilter from "@/modules/all-universities-list/college-filter";
import MobileFilter from "@/modules/all-universities-list/responsive-filter";
import Navbar from "../../universities/[slug]/navbar";
import CourseList from "@/modules/all-universities-list/course-list";
import FooterVariation_2 from "@/components/footer-variation-2";
import ExpandableArticle from "@/modules/blogs/component/listingDetail";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export async function generateMetadata({
  params,
}: {
  params: { stream: string };
}

): Promise<Metadata> {
  const data = await getListingMetaData("course-listing-latest-updates", params.stream);
  if (!data.data?.[0]?.seo) return {
    title: `Best ${params.stream} Courses in India 2025 | Admission, Fees & Colleges  `,
    description: `Discover the best ${params.stream} courses in India for 2025. Get details on admission, fees, eligibility, top colleges, and career prospects. Apply now for the best ${params.stream} programs!`,
  };
  const CourseUrl = `course-list/${params.stream}`;
  return createMetadata(data.data[0].seo, CourseUrl);
}

const durationData = {
  data: [
    {
      id: 1,
      title: "3 Years",
      slug: "3-years",
    },
    {
      id: 2,
      title: "2 Years",
      slug: "2 years",
    },
    {
      id: 3,
      title: "5 Years",
      slug: "5-years",
    },
    {
      id: 4,
      title: "6 Years",
      slug: "6-years",
    },
    {
      id: 5,
      title: "1 Years",
      slug: "1-years",
    },
  ],
};


export default async function UniversitiesList({
  params,
}: {
  searchParams: Readonly<SearchParamsProps>;
  params: { stream: string };
}) {
  //get the stream from parameters
  const stream = params.stream;

  //queries
  const navstreamQuery = `/api/streams?fields[0]=slug&fields[1]=title`;
  let listingDetailQuery = `/api/course-listing-latest-updates?filters[stream][slug][$eq]=${stream}`;

  //data fetching
  const navStreamData = await fetchCachedData(navstreamQuery);
  //data transformation

  const listingDetailData = await fetchCachedData(listingDetailQuery)


  return (
    <>
      <div className=" overflow-hidden bg-white">
        <Navbar data={navStreamData.data} link="course-list" />
        <ExpandableArticle listingDetailData={listingDetailData} filter="courses" />
        <div className="bg-white h-full max-w-7xl mx-auto">
          {" "}


          <div className="bg-gray-50 h-auto rounded-2xl col-span-9 overflow-hidden flex flex-col justify-between">
            <CourseList stream={stream} />
          </div>
        </div>
        <ScrollToTop />
      </div>
      <FooterVariation_2 />

    </>
  );
}
