import QuestionDropdown from "@/modules/questions-dropdown";
import { getNewsData, fetchCachedData, getMetaData } from "@/utils/utils";
import DataNotFound from "@/modules/data-not-found/DataNotFound";
import { latestNews } from "@/app/data/quries/news-query";
import UniversitiesNews from "@/modules/universities-tabs/universities-news";
import { StickyToc } from "@/components/sticky-toc";
import CommonTabContent from "@/modules/universities-tabs/comman-tab-content";
import { ResponsiveToc } from "@/components/responsive-toc";
import TableContent from "@/modules/universities-tabs/table-content";
import SyllabusContent from "@/modules/universities-tabs/syllabuscontent";
import DocReq from "@/modules/universities-tabs/docreq";
import React from "react";
import { createMetadata } from "@/utils/seo";
import { Metadata } from "next";
import { ScrollToTop } from "@/components/ui/scroll-to-top";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data = await getMetaData("exams", params.slug);
  if (!data.data[0].seo) return {
    title: data.data[0].title,
    description:
      data.data[0].description,
  };
  const ExamUrl = `study/exam/${params.slug}`;
  return createMetadata(data.data[0].seo, ExamUrl);
}

interface type {
  data: {
    [key: number]: {
      id: number;
      header: string;
    };
  };
}

const getTOC = (data: type, highlightId: number | undefined) => {
  // Extract sections1 that have an id property
  const sections1 = Object.values(data)
    .filter((section) => section.id)
    .map((section) => section.id); // Return only the id values

    const updatedSections = [
      ...sections1.slice(0, 1), // Get the first section
      highlightId, // Insert the custom highlight at the second position
      ...sections1.slice(1), // Get the rest of the sections1 starting from the second section
    ];
    
  return updatedSections;
};

const StudyUniversity = async ({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { tab?: string };
}) => {
  const getUniQuery = `/api/exams?populate[sections1][populate]=true&populate[faq1][populate]=true&populate[highlights1][populate]=true&populate[syllabus][populate]=true&populate[title][populate]=true&populate[conducting_body][populate]=true&populate[doc_req][populate]=true&populate[exam_type][populate]=true&populate[exam_level][populate]=true&filters[slug][$eq]=jee-advanced-joint-entrance-exam-advanced`;
  const data = await fetchCachedData(getUniQuery);
  const latestData = await getNewsData(latestNews);
  if (!data) {
    return <DataNotFound />;
  }

  const {
    conducting_body,
    exam_level,
    exam_type,
    doc_req,
    syllabus,
    highlights1,
    sections1,
    faq1,
  } = data.data[0];

  let onlyOg = Math.round(sections1.length / 2)

  const filteredSections = sections1.slice(0, onlyOg).filter(
    (section: any) => section.content !== "N/A"
  );

  const highlight_id = 112211221122;

  return (
    <section>
      <div className="flex flex-col mt-2 sm:flex-row justify-between items-start sm:items-center p-4 bg-gradient-to-br from-primary/10 to-primary/0 relative">
        <div className="w-full sm:w-auto mt-2 sm:mt-1 mb-4 sm:mb-0 sm:ml-4">
          <h1 className="text-2xl sm:text-3xl ml-2 sm:ml-0 md:text-4xl lg:text-3xl font-bold text-gray-800 mb-3 sm:mb-5">
            {highlights1[0].value}
          </h1>
          <div className="flex flex-wrap justify-start gap-2 sm:gap-5 sm:-ml-2">
            <InfoTag label="Conducting Body" value={conducting_body} />
            <InfoTag label="Level" value={exam_level} />
            <InfoTag label="Type" value={exam_type} />
          </div>
        </div>
      </div>

      <div className="h-3 bg-white w-full overflow-x-auto overflow-y-hidden sticky top-[64px] lg:top-[112px] z-10"></div>

      <div className="col-span-12 sticky top-0 z-20 w-full h-fit lg:hidden block   m-0 p-0">
        <ResponsiveToc items={getTOC(filteredSections, highlight_id)} />
      </div>
      <section className="grid grid-cols-12 gap-x-2 bg-gray-50 px-3 justify-between">
        <div className="hidden lg:block col-span-2 lg:sticky lg:top-[125px]"
          style={{
            overflow: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            height: 'calc(100vh - 205px)',
          }}>
          <StickyToc items={getTOC(filteredSections, highlight_id)} />
        </div>
        <section className="flex-col gap-y-5 lg:col-span-7  col-span-12">
          <div className="mt-0">
            {sections1.map((data: any, id: any) => (
              <React.Fragment key={id}>
                {/* Render the first section */}
                <CommonTabContent data={data} />
                {/* Insert TableContent after the first section */}
                {id === 0 && (
                  <TableContent
                    highlightId={highlight_id}
                    highlights={highlights1}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
          <SyllabusContent syllabus={syllabus} />
          <DocReq doc_req={doc_req} />
          <QuestionDropdown faq={faq1} />
        </section>

        <div className="hidden lg:block col-span-3 lg:sticky lg:top-[125px]"
          style={{
            overflow: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            height: 'calc(100vh - 205px)',
          }}>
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

export default StudyUniversity;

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
