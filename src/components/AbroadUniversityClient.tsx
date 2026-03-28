'use client';
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { StickyToc } from "./sticky-toc";
import { ExamsAccepted } from "./exams-accepted";
import CommonTabContent from "@/modules/universities-tabs/comman-tab-content";
import TableContent from "@/modules/universities-tabs/table-content";
import Facility from "@/modules/universities-tabs/facility";
import QuestionDropdown from "@/modules/questions-dropdown";
import UniversitiesNews from "@/modules/universities-tabs/universities-news";
import ImageTab from "@/modules/universities-tabs/imagetab";
import { ScrollToTop } from "./ui/scroll-to-top";
import { upperCase } from "lodash";
import { ResponsiveAbroadUniversityDetail } from "./responsive-abroad-university-detail";

interface type {
    data: {
        [key: number]: {
            id: number;
            header: string;
        };
    };
}

type generalTab = {
    id: number;
    title: string;
    content: string;
};

const AbroadUniversityClient = ({ university, latestNews }: { university: any, latestNews: any }) => {

    const getTOC = (
        sections: generalTab[],
        highlightId: number | undefined
    ): any => {
        const sectionIds = sections
            .filter((section) => section.id)
            .map((section) => section.id);


        const updatedSections = [
            ...sectionIds,
            highlightId,
            // ...sectionIds.slice(0), // Get the rest of the sections starting from the second section
        ];
        return updatedSections;
    };
    const {
        gallary,
        logo,
        title,
        slug,
        state,
        fees,
        accreditation,
        exams,
        highestPackage,
        avg_package,
        exams_accepted,
        tabs,
        highlights,
        faq,
        facilities,
        courses
    } = university;

    const highlight_id = 112211221122;
    const id = parseInt("491");

    return (
        <section className="bg-white text-gray-800 relative">
            <div className="border-b bg-gradient-to-r from-orange-50 via-white to-orange-50 p-6 sm:p-10 shadow-sm">
                <ResponsiveAbroadUniversityDetail
                    profileImage={logo.url}
                    title={title}
                    slug={slug}
                    id={id}
                    fees={fees}
                    accreditation={accreditation}
                    exams_accepted={exams_accepted}
                    avg_package={avg_package}
                />
            </div>

            <Tabs defaultValue={tabs?.[0]?.title} className="overview">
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
                            .filter((tab: { title: string; sections: { content?: string }[] }) =>
                                tab.sections?.some((section) => section.content)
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
                            <aside className="hidden lg:block col-span-3 lg:sticky lg:top-[200px]"
                                style={{
                                    overflow: 'auto',
                                    scrollbarWidth: 'none',
                                    msOverflowStyle: 'none',
                                    height: 'calc(100vh - 205px)',
                                }}>
                                <div className=" z-10 space-y-6">

                                    <div className="bg-white border rounded-lg shadow-sm p-5">
                                        <StickyToc
                                            items={getTOC(section.sections, tabIndex === 0 ? highlight_id : undefined)}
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
                            <main className="lg:col-span-6 space-y-8" style={{
                                overflow: 'auto', scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                            }}>
                                {section.sections.map((data: any, sectionIndex: any) => (
                                    <React.Fragment key={sectionIndex}>
                                        <CommonTabContent data={data} />

                                        {tabIndex === 0 && sectionIndex === 0 && (
                                            <TableContent highlightId={highlight_id} highlights={highlights} />
                                        )}

                                        {tabIndex === 0 && sectionIndex === section.sections.length - 1 && (
                                            <Facility facilities={facilities} />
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
                            <aside className="hidden lg:block col-span-3 lg:sticky lg:top-[200px]"
                                style={{
                                    overflow: 'auto',
                                    scrollbarWidth: 'none',
                                    msOverflowStyle: 'none',
                                    height: 'calc(100vh - 205px)',
                                }}>
                                <div className="bg-white border rounded-lg shadow-sm p-6">
                                    <UniversitiesNews data={latestNews} className="grid grid-cols-1" />
                                </div>
                            </aside>
                        </div>
                    </TabsContent>
                ))}

                {/* GALLERY TAB */}
                {gallary && Object.keys(gallary).length > 0 && (
                    <TabsContent value="Gallery" id="Gallery" className="px-4 sm:px-6 py-8">
                        <ImageTab gallery={gallary} />
                    </TabsContent>
                )}
            </Tabs>

            <ScrollToTop />
        </section>

    );

};

export default AbroadUniversityClient;
