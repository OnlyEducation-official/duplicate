"use client";
import React, { useEffect } from "react";
import { ResponsiveUniversityDetail } from "./responsive-university-detail";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { StickyToc } from "./sticky-toc";
import { ExamsAccepted } from "./exams-accepted";
import CommonTabContent from "@/modules/universities-tabs/comman-tab-content";
import TableContent from "@/modules/universities-tabs/table-content";
import Facility from "@/modules/universities-tabs/facility";
import ModalCourses from "./coursesAndFees";
import QuestionDropdown from "@/modules/questions-dropdown";
import UniversitiesNews from "@/modules/universities-tabs/universities-news";
import ImageTab from "@/modules/universities-tabs/imagetab";
import { ScrollToTop } from "./ui/scroll-to-top";
import { upperCase } from "lodash";

type generalTab = {
  id: number;
  title: string;
  content: string;
};

const StudyUniversityClient = ({
  university,
  latestNews,
}: {
  university: any;
  latestNews: any;
}) => {
  useEffect(() => {
    (document.activeElement as HTMLElement)?.blur();
  }, []);
  const getTOC = (
    sections: generalTab[],
    highlightId: number | undefined,
    course_id: number | undefined,
  ): any => {
    // Filter out sections that have an id property and map to their id
    const sectionIds = sections
      .filter((section) => section.id)
      .map((section) => section.id); // Return only the id values

    const updatedSections = [
      ...sectionIds.slice(0, 1), // Get the first section
      highlightId, // Insert the custom highlight at the second position
      course_id,
      ...sectionIds.slice(1), // Get the rest of the sections starting from the second section
    ];
    return updatedSections;
  };
  const {
    gallary,
    logo,
    title,
    slug,
    indian_city,
    state,
    fees1,
    accreditation,
    exams,
    highestPackage,
    averagePackage,
    exams_accepted,
    tabs,
    highlights,
    faq,
    facilities,
    NewCoursesAndFees,
  } = university;

  const highlight_id = 112211221122;
  const course_id = 11221122112223;

  const id = parseInt("491");

  return (
    <section className="bg-white text-gray-800 relative">
      {/* University Header Section */}
      <div className="border-b bg-gradient-to-r from-orange-50 via-white to-orange-50 p-6 sm:p-10 shadow-sm">
        <ResponsiveUniversityDetail
          profileImage={logo.url}
          title={title}
          slug={slug}
          id={id}
          indian_city={indian_city}
          state={state}
          fees={fees1}
          accreditation={accreditation}
          exams_accepted={exams_accepted}
          averagePackage={averagePackage}
          highestPackage={highestPackage}
        />
      </div>

      {/* Tabbed Content */}
      <Tabs defaultValue={tabs?.[0]?.title} className="overview">
        {/* Tab Navigation */}
        <TabsList
          className="w-full py-3.5 overflow-x-auto overflow-y-hidden sticky top-[64px] lg:top-[112px] z-10 bg-gray-50 shadow-lg rounded-none"
          style={{
            // top: "112px",
            backgroundColor: "white !important",
            // zIndex: 10,
          }}
        >
          <div className="flex w-fit mx-auto gap-2 px-4">
            {tabs
              .filter(
                (tab: { title: string; sections: { content?: string }[] }) =>
                  tab.sections?.some((section) => section.content),
              )
              .map((tab: any, index: any) => (
                <TabsTrigger
                  key={index}
                  value={tab.title}
                  className="text-sm px-6 py-2 font-medium whitespace-nowrap text-gray-700 transition data-[state=active]:text-[#ffb559] data-[state=active]:font-semibold"
                >
                  {upperCase(tab.title)}
                </TabsTrigger>
              ))}

            {gallary && Object.keys(gallary).length > 0 && (
              <TabsTrigger
                value="Gallery"
                className="text-sm px-6 py-2 font-medium whitespace-nowrap text-gray-700 transition data-[state=active]:text-[#ffb559] data-[state=active]:font-semibold"
              >
                GALLERY
              </TabsTrigger>
            )}
          </div>
        </TabsList>

        {/* Tab Content Area */}
        {tabs.map((section: any, tabIndex: any) => (
          <TabsContent key={tabIndex} value={section.title} id={section.title}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-4 sm:px-6 py-8">
              {/* LEFT SIDEBAR: TOC + Exams */}
              <aside
                className="hidden lg:block col-span-3 lg:sticky lg:top-[200px]"
                style={{
                  overflow: "auto",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  height: "calc(100vh - 205px)",
                }}
              >
                <div className=" z-10 space-y-6">
                  <div className="bg-white border rounded-lg shadow-sm p-5">
                    <StickyToc
                      items={getTOC(
                        section.sections,
                        tabIndex === 0 ? highlight_id : undefined,
                        Object.keys(NewCoursesAndFees).length > 0 &&
                          tabIndex === 1
                          ? course_id
                          : undefined,
                      )}
                    />
                  </div>

                  <div className="bg-white shadow-sm">
                    {exams?.data?.length > 0 && (
                      <div className="mt-6">
                        <ExamsAccepted exams={exams} />
                      </div>
                    )}
                  </div>
                </div>
              </aside>

              {/* MAIN CONTENT */}
              <main className="lg:col-span-6 space-y-8">
                {section.sections.map((data: any, sectionIndex: any) => (
                  <React.Fragment key={sectionIndex}>
                    <CommonTabContent data={data} />

                    {tabIndex === 0 && sectionIndex === 0 && (
                      <TableContent
                        highlightId={highlight_id}
                        highlights={highlights}
                      />
                    )}

                    {tabIndex === 0 &&
                      sectionIndex === section.sections.length - 1 && (
                        <Facility facilities={facilities} />
                      )}

                    {tabIndex === 1 &&
                      sectionIndex === 0 &&
                      NewCoursesAndFees &&
                      Object.keys(NewCoursesAndFees).length > 0 && (
                        <div className="mt-8">
                          <ModalCourses
                            newcourseandfees={NewCoursesAndFees}
                            courseid={course_id}
                          />
                        </div>
                      )}
                  </React.Fragment>
                ))}

                <div className="mt-6">
                  <QuestionDropdown faq={faq} />
                </div>

                {/* MOBILE/TABLET: Exams below FAQ */}
                {exams?.data?.length > 0 && (
                  <div className="block lg:hidden">
                    <ExamsAccepted exams={exams} />
                  </div>
                )}
              </main>

              {/* RIGHT SIDEBAR: News */}
              <aside
                className="hidden lg:block col-span-3 lg:sticky lg:top-[200px]"
                style={{
                  overflow: "auto",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  height: "calc(100vh - 205px)",
                }}
              >
                <div className="bg-white border rounded-lg shadow-sm p-6">
                  <UniversitiesNews
                    data={latestNews}
                    className="grid grid-cols-1"
                  />
                </div>
              </aside>
            </div>
          </TabsContent>
        ))}

        {/* GALLERY TAB */}
        {gallary && Object.keys(gallary).length > 0 && (
          <TabsContent
            value="Gallery"
            id="Gallery"
            className="px-4 sm:px-6 py-8"
          >
            <ImageTab gallery={gallary} />
          </TabsContent>
        )}
      </Tabs>

      <ScrollToTop />
    </section>
  );
};

export default StudyUniversityClient;
