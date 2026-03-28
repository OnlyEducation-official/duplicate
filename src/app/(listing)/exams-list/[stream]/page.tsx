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
import CollegeFilter from "@/modules/all-universities-list/college-filter";
import { filter_values } from "@/types/filter_types";
import Navbar from "../../universities/[slug]/navbar"
import MobileFilter from "@/modules/all-universities-list/responsive-filter";
import EntranceExamList from "@/modules/all-universities-list/exam-list";
import FooterVariation_2 from "@/components/footer-variation-2";
import ExpandableArticle from "@/modules/blogs/component/listingDetail";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export async function generateMetadata({
  params,
}: {
  params: { stream: string };
}
): Promise<Metadata> {
  const data = await getListingMetaData("exam-listing-latest-updates", params.stream);
  if (!data.data?.[0]?.seo) return {
    title: `${params.stream} Entrance Exams 2025 | Eligibility, Syllabus & Dates`,
    description: `Find the top ${params.stream} entrance exams in India for 2025. Get details on eligibility, syllabus, exam dates, registration process, and more. Stay updated with the latest  ${params.stream} exam notifications!`,
  };

  const UniversityUrl = `exams-list/${params.stream}`;
  return createMetadata(data.data[0].seo, UniversityUrl);
}

const extype = {
  data: [
    {
      id: 1,
      title: "Online",
      slug: "online",
    },
    {
      id: 2,
      title: "Offline",
      slug: "offline",
    },
    {
      id: 3,
      title: "Hybrid",
      slug: "online/offline",
    },
  ],
};

const exam_level = {
  data: [
    {
      id: 1,
      title: "Matriculate",
      slug: "Matriculate",
    },
    {
      id: 2,
      title: "State Level Exam",
      slug: "State Level Exam",
    },
    {
      id: 3,
      title: "National Level Exam",
      slug: "National Level Exam",
    },
    {
      id: 4,
      title: "University Level Exam",
      slug: "University Level Exam",
    },
    {
      id: 5,
      title: "Intermediate",
      slug: "Intermediate",
    },
    {
      id: 6,
      title: "International Level Exam",
      slug: "International Level Exam",
    },
  ],
};

export default async function UniversitiesList({
  searchParams,
  params,
}: {
  searchParams: Readonly<SearchParamsProps>;
  params: { stream: string };
}) {
  //get the stream from parameters
  const stream = params.stream;

  //queries
  const baseQuery = `/api/exams?populate[stream][populate]=true&fields[0]=exam_type&fields[1]=exam_level&fields[2]=conducting_body&fields[3]=title&fields[4]=accepting_colleges&fields[5]=total_applications&fields[6]=slug&populate[highlights][filters][key][$eq]=Full+Exam+Name&populate[highlights][filters][key][$eq]=Short+Exam+Name&populate[sections][filters][title][$eq]=About&filters[stream][slug][$eq]=${stream}`;
  const examsQuery = `/api/exams?fields[0]=slug&populate[highlights][filters][key][$contains]=Short+Exam+Name&filters[stream][slug][$eq]=${stream}`;

  const navstreamQuery = `/api/streams?fields[0]=slug&fields[1]=title`;
  let listingDetailQuery = `/api/exam-listing-latest-updates?filters[stream][slug][$eq]=${stream}`;

  //data fetching
  const data: Colleges = await fetchCachedData(baseQuery); //For college listing
  const exams_raw: ExamDataForFilter = await fetchCachedData(examsQuery); //For filtering with exams

  const navStreamData = await fetchCachedData(navstreamQuery);

  //data transformation
  const exams: filter_values = transformExamData(exams_raw);
  const listingDetailData = await fetchCachedData(listingDetailQuery)
  return (
    <>
      <div className="overflow-hidden bg-white">
        <Navbar data={navStreamData.data} link="exams-list" />
        <ExpandableArticle listingDetailData={listingDetailData} filter="Entrance Exams" />

        <div className="bg-white  h-full max-w-7xl mx-auto">


            <div className="bg-gray-50 mb-6 rounded-2xl col-span-9 overflow-hidden w-100 ">
              {data.data.length > 0 ? (
                <EntranceExamList stream={stream} />
              ) : (
                <div className="flex justify-center">
                  <span className="text-dark bg-accent/10 rounded-xl mb-6 mx-10 w-full h-[200px] justify-center flex items-center">
                    Uh oh... no result found
                  </span>
                </div>
              )}
            </div>
        </div>
        <ScrollToTop />
      </div>
      <FooterVariation_2 />
    </>
  );
}
