import StudyUniversityClient from "@/components/StudyUniversityClient"; // 👈 client version
import CurrentYearDisplay, { getMetaData, fetchCachedData, getNewsData } from "@/utils/utils";
import { Metadata } from "next";
import {
  halfGetUniQuery,
} from "@/app/data/quries/uni-query";
import { latestNews } from "@/app/data/quries/news-query";
import DataNotFound from "@/modules/data-not-found/DataNotFound";
import { createMetadata } from "@/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}
): Promise<Metadata> {
  const seo = `/api/universityyys?filters[slug][$eq]=${params.slug}&populate[seo][populate][metaSocial][populate]=true&populate[seo][populate][metaImage][populate]=true&fields[0]=id&fields[1]=title`
  const data = await fetchCachedData(seo)
  const currYear = CurrentYearDisplay()

  if (!data.data?.[0]?.seo) return {
    title: `Best Colleges in ${params.slug} ${currYear} | Admission, Fees, Ranking.... `,
    description: `Explore the top ${params.slug} colleges in ${currYear}. Get details on admission, fees, and placement opportunities. Find the best ${params.slug} institutes today!`,
  };
  const UniversityUrl = `university-list/${params.slug}`;
  return createMetadata(data.data[0].seo, UniversityUrl);
}


const StudyUniversity1 = async ({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { tab?: string };
}) => {
  const getUniQuery = `/api/universityyys?filters[slug][$eq]=${params.slug}${halfGetUniQuery}`;
  const data = await fetchCachedData(getUniQuery);
  const latestData = await getNewsData(latestNews);

  if (!data.data[0]) return <DataNotFound />;

  return (
    <StudyUniversityClient
      university={data.data[0]}
      latestNews={latestData.data}
    />
  );
};

export default StudyUniversity1;

