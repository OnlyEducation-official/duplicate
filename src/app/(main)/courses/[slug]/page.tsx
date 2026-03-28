import { getMetaData, getNewsData, fetchCachedData } from "@/utils/utils";
import { Metadata } from "next";
import DataNotFound from "@/modules/data-not-found/DataNotFound";
import { createMetadata } from "@/utils/seo";
import { latestNews } from "@/app/data/quries/news-query";
import UniversitiesNews from "@/modules/universities-tabs/universities-news";
import { StickyToc } from "@/components/sticky-toc";
import CommonTabContent from "@/modules/universities-tabs/comman-tab-content";
import { ResponsiveToc } from "@/components/responsive-toc";
import QuestionDropdown from "@/modules/questions-dropdown";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

interface type {
  data: {
    [key: number]: {
      id: number;
      header: string;
    };
  };
}

const getTOC = (data: type, highlightId?: number | undefined) => {
  // Extract sections that have an id property
  const sections = Object.values(data)
    .filter((section) => section.id)
    .map((section) => section.id); // Return only the id values

  const updatedSections = [
    ...sections.slice(0, 1),    // Get the first section
    highlightId,            // Insert the custom highlight at the second position
    ...sections.slice(1),       // Get the rest of the sections starting from the second section
  ];
  return updatedSections;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await getMetaData("coursees", params.slug);
  if (!data.data[0].seo)
    return {
      title: data.data[0].title,
      description: data.data[0].description,
    };
  const CourseUrl = `study/course/${params.slug}`;
  return createMetadata(data.data[0].seo, CourseUrl);
}

const StudyCourse = async ({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { tab?: string };
}) => {
  const getUniQuery = `/api/coursees?filters[slug][$eq]=${params.slug}&fields[0]=title&fields[1]=slug&fields[2]=average_duration&fields[3]=average_fees&fields[4]=description&populate[sections][populate]=true&populate[faq][populate]=true`;
  const data = await fetchCachedData(getUniQuery);
  const latestData = await getNewsData(latestNews);
  if (!data) {
    return <DataNotFound />;
  }

  const highlight_id = 112212

  const {
    title,
    average_duration,
    average_fees,
    sections,
    faq,
  } = data.data[0];

  function InfoTag({ label, value }: { label: string; value: string }) {
    return (
      <div className="flex items-center space-x-1  px-2 ">
        <div>
          <p className="text-[10px] text-gray-500 font-medium">{label}</p>
          <p className="text-[13px] text-gray-800 font-semibold">{value}</p>
        </div>
      </div>
    );
  }

  return (
    <section>
      <div className="flex flex-col mt-2 sm:flex-row justify-between items-start sm:items-center p-4 bg-gradient-to-br from-primary/10 to-primary/0 relative">
        <div className="w-full sm:w-auto mt-2 sm:mt-1 mb-4 sm:mb-0 sm:ml-4">
          <h1 className="text-2xl sm:text-3xl ml-2 sm:ml-0 md:text-4xl lg:text-3xl font-bold text-gray-800 mb-3 sm:mb-5">
            {title}
          </h1>
          <div className="flex flex-wrap justify-start gap-2 sm:gap-5 sm:-ml-2">
            <InfoTag label="Duration" value={average_duration} />
            <InfoTag label="Average Fees" value={average_fees} />
          </div>
        </div>
      </div>
      
      <div className="h-3 bg-white w-full overflow-x-auto overflow-y-hidden sticky top-[64px] lg:top-[112px] z-10"></div>

      <div className="col-span-12 sticky top-0 z-20 w-full h-fit lg:hidden block bg-white m-0 p-0">
        <ResponsiveToc items={getTOC(sections)} />
      </div>
      <section className="grid grid-cols-12 gap-x-2 bg-gray-50 px-3 justify-between">
        <div className="hidden lg:block col-span-2 lg:sticky lg:top-[125px]"
          style={{
            overflow: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            height: 'calc(100vh - 205px)',
          }}>
          <StickyToc items={getTOC(sections)} />
        </div>
        <section className="flex-col gap-y-5  lg:col-span-7 col-span-12">
          {sections.map((data: any, id: any) => (
            <CommonTabContent key={id} data={data} />
          ))}
          {faq && faq.length > 0 && <QuestionDropdown faq={faq} />}
        </section>

        <div className="hidden lg:block col-span-3 lg:sticky lg:top-[125px]"
          style={{
            overflow: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            height: 'calc(100vh - 205px)',
          }}>
          {/* <div className="aspect-square relative mt-3 mb-11">
            <ImageExtended
              src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/onlyeduad_5aba0db437.gif"
              width={100}
              height={100}
              alt="onlyeducation"
              className="object-cover object-center w-full"
            />
          </div> */}
          <UniversitiesNews
            data={latestData.data}
            className="grid grid-cols-1"
          />
        </div>
      </section>
      <ScrollToTop />
    </section>
  );
};

export default StudyCourse;
