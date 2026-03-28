import StudyUniversityClient from "@/components/StudyUniversityClient"; // 👈 client version
import CurrentYearDisplay, { getMetaData, fetchCachedData, getNewsData } from "@/utils/utils";
import { Metadata } from "next";
import {
  halfGetUniQuery,
} from "@/app/data/quries/uni-query";
import { latestNews } from "@/app/data/quries/news-query";
import DataNotFound from "@/modules/data-not-found/DataNotFound";
import AbroadUniversityClient from "@/components/AbroadUniversityClient";
import { createMetadata } from "@/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: { country:string, slug: string };
}
): Promise<Metadata> {
  const seo = `/api/abroad-universities?filters[slug][$eq]=${params.slug}&populate[seo][populate][metaSocial][populate]=true&populate[seo][populate][metaImage][populate]=true&fields[0]=id&fields[1]=title`
  const data = await fetchCachedData(seo)

  const currYear = CurrentYearDisplay()

  if (!data.data?.[0]?.seo) return {
    title: `Best Colleges in ${params.slug} ${currYear} | Admission, Fees, Ranking.... `,
    description: `Explore the top ${params.slug} colleges in ${currYear}. Get details on admission, fees, and placement opportunities. Find the best ${params.slug} institutes today!`,
  };
  const UniversityUrl = `university/${params.slug}`;
  return createMetadata(data.data[0]?.seo[0], UniversityUrl);
}


const AbroadUniversity1 = async ({
  params,
  searchParams,
}: {
  params: { country:string,slug: string };
  searchParams: { tab?: string };
}) => {
  const getUniQuery = `/api/abroad-universities?filters[slug][$eq]=${params.slug}&fields[0]=title&fields[1]=slug&fields[2]=accreditation&populate[exams][fields][0]=title&populate[exams][fields][1]=slug&populate[tabs][populate][sections][populate]=true&populate[highlights][populate]=true&populate[courses][populate]=true&populate[faq][populate]=true&populate[facilities][populate]=true&populate[logo][populate]=true&populate[university_image][populate]=true&populate[gallary][populate]=true&fields[3]=ownership&fields[4]=fees&fields[5]=avg_package&populate[exams_accepted][populate]=true`
  const data = await fetchCachedData(getUniQuery);
  const latestData = await getNewsData(latestNews);

  if (!data.data[0]) return <DataNotFound />;

    return (
    <AbroadUniversityClient
      university={data.data[0]}
      latestNews={latestData.data}
    />
  );
};

export default AbroadUniversity1;