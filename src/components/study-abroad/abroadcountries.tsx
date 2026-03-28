// // // AbroadCountriesComponent.jsx
// // 'use client';
// // import { useEffect, useState } from 'react';
// // import { ScrollArea } from '@/components/ui/scroll-area';
// // import { Button } from '@/components/ui/button';
// // import { Loader2 } from 'lucide-react';
// // import { fetchCachedData } from '@/utils/utils';
// // import Image from 'next/image';
// // import Link from 'next/link';
// // import MegaMenu from '../mega-menu';
// // import dynamic from 'next/dynamic';
// // const StudyAbroadMap = dynamic(
// //   () => import("@/components/study-abroad/StudyAbroadMap"),
// //   { ssr: false }
// // );

// // interface country_flag {
// //   url: string;
// // }

// // interface Abroad {
// //   id: number;
// //   title: string,
// //   slug: string,
// //   country_flag: {
// //     url: string
// //     width: number;
// //     height: number;
// //   }
// // }[]

// // export default function AbroadCountriesComponent({ abroad }: { abroad: Abroad[] }) {
// //   const [visibleCount, setVisibleCount] = useState(20);
// //   const [loading, setLoading] = useState(false);
// //   const increment = 10;
// //   const [hoverCountry, setHoverCountry] = useState('')


// //   // Filter countries based on the visible count
// //   const visibleCountries = abroad.slice(0, visibleCount);

// //   const loadMoreCountries = () => {
// //     setLoading(true);
// //     setTimeout(() => {
// //       setVisibleCount((prev) => Math.min(prev + increment, abroad.length));
// //       setLoading(false);
// //     }, 1); // Simulate loading delay
// //   };


// //   return (
// //     <div className='border-b bg-white p-20'>
// //       <div className="relative overflow-hidden text-center ">
// //         <div className="absolute inset-0 pointer-events-none"></div>

// //         <h2 className="relative text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
// //           Explore Study Destinations
// //         </h2>

// //         <p className="relative mt-3 sm:mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
// //           Browse{" "}
// //           <span className="font-semibold text-slate-900">{abroad.length}</span>{" "}
// //           countries offering quality education for students abroad.
// //         </p>

// //         <div className="relative mt-4 h-1 w-20 mx-auto  bg-indigo-500"></div>
// //       </div>


// //       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">


// //         <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
// //           <div className="hidden md:block md:col-span-12 lg:col-span-6">
// //             <div>
// //               <StudyAbroadMap
// //                 abroad={abroad}
// //                 setHoverCountry={setHoverCountry}
// //                 hoverCountry={hoverCountry}
// //               />
// //             </div>
// //           </div>

// //           <div className="md:col-span-12 lg:col-span-6">
// //             <ScrollArea className="w-full">
// //               <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 mt-2">
// //                 {visibleCountries.map((country: any) => {
// //                   const isActive = country.title === hoverCountry;
// //                   return (
// //                     <Link
// //                       key={country.id}
// //                       href={`/study-abroad/${country.slug}`}
// //                       aria-label={`Study in ${country.title}`}
// //                       className="block group focus:outline-none"
// //                     >
// //                       <div
// //                         className={[
// //                           "flex flex-col items-center rounded-2xl border bg-white p-5 shadow-sm",
// //                           "transition-all duration-300",
// //                           "hover:-translate-y-0.5 hover:shadow-md",
// //                           "focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:ring-offset-2 focus-within:ring-offset-white",
// //                           isActive ? "border-indigo-500" : "border-slate-200",
// //                         ].join(" ")}
// //                         onMouseEnter={() => setHoverCountry(country.title)}
// //                         onMouseLeave={() => setHoverCountry("")}
// //                       >
// //                         {/* Flag */}
// //                         <div className="mb-3 grid place-items-center rounded-full ring-1 ring-slate-200 bg-slate-50 overflow-hidden size-16 sm:size-20">
// //                           <Image
// //                             src={
// //                               country.country_flag?.url ||
// //                               "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/campus_506059378c.png"
// //                             }
// //                             alt={`${country.title} flag`}
// //                             width={100}
// //                             height={100}
// //                             className="h-full w-full object-contain"
// //                           />
// //                         </div>

// //                         {/* Title */}
// //                         <div className="text-center">
// //                           <span className="text-[11px] uppercase tracking-wide text-slate-500">
// //                             Study in
// //                           </span>
// //                           <h3
// //                             className={[
// //                               "mt-1 font-semibold",
// //                               "text-sm sm:text-base",
// //                               isActive
// //                                 ? "text-indigo-700"
// //                                 : "text-slate-900 group-hover:text-indigo-700",
// //                             ].join(" ")}
// //                           >
// //                             {country.title}
// //                           </h3>
// //                         </div>

// //                         {/* Subtle hover accent */}
// //                         <div
// //                           className={[
// //                             "mt-3 h-1 w-0 rounded-full transition-all duration-300",
// //                             isActive ? "bg-indigo-600 w-10" : "bg-indigo-500 group-hover:w-10",
// //                           ].join(" ")}
// //                         />
// //                       </div>
// //                     </Link>
// //                   );
// //                 })}
// //               </div>

// //               {/* Load more */}
// //               {visibleCount < abroad.length && (
// //                 <div className="flex justify-center mt-10">
// //                   <Button
// //                     onClick={loadMoreCountries}
// //                     variant="default"
// //                     size="lg"
// //                     className="px-6 py-3 rounded-full shadow-sm hover:shadow-md transition duration-300 focus-visible:ring-2 focus-visible:ring-indigo-500/30"
// //                     disabled={loading}
// //                     aria-label="See more countries"
// //                   >
// //                     {loading ? <Loader2 className="size-5 animate-spin" /> : "See More Countries"}
// //                   </Button>
// //                 </div>
// //               )}
// //             </ScrollArea>
// //           </div>
// //         </div>
// //       </div>
// //     </div>



// //   );
// // }

// "use client";
// import { useState } from "react";
// import WorldMap from "./WorldMap";

// interface Abroad {
//   id: number;
//   title: string,
//   slug: string,
//   country_flag: {
//     url: string
//     width: number;
//     height: number;
//   }
//   abroad_universities: {
//     count: number;
//   }
// }[]

// type Accumulator = {
//   counts: Record<string, number>;
//   flags: Record<string, string>;
//   countryNames: string[]; // Array to hold the titles
// };

// const COUNTRIES = ["India", "USA", "United Kingdom", "Australia", "Germany"];


// export default function AbroadCountriesComponent({ abroad }: { abroad: Abroad[] }) {
//   const [hovered, setHovered] = useState<string | null>(null);

//   // const countryName = abroad.reduce((accumulator, b) => {
//   //   if (b.abroad_universities?.count > 0) {
//   //     accumulator.push(b.title);
//   //   }
//   //   return accumulator;
//   // }, [] as string[]);

//   // let ok = abroad.filter((a) => a.abroad_universities.count !== 0)


//   const { counts, countryNames, flags } = abroad.reduce<Accumulator>((acc, item) => {
//     const currentCount = item.abroad_universities?.count || 0;


//     const key = item.title || item.slug;

//     acc.counts[key] = (acc.counts[key] || 0) + currentCount;

//     acc.flags[key] = item.country_flag.url

//     if (currentCount > 0) {
//       acc.countryNames.push(item.title);
//     }

//     return acc;

//   }, { counts: {}, countryNames: [], flags: {} });


//   {/* <div className="w-1/2 grid grid-cols-2 gap-4">
//         {abroad.map((c) => (
//           <div
//             key={c.id}
//             onMouseEnter={() => setHovered(c.title)}
//             onMouseLeave={() => setHovered(null)}
//             className={`p-3 rounded-md border cursor-pointer transition
//                         ${hovered === c.title ? "bg-blue-50 border-blue-300" : "hover:bg-gray-50"}`}
//             title={c.title}
//           >
//             {c.title}
//           </div>
//         ))}
//       </div> */}

//   return (


//     <div className="flex flex-col items-center justify-center w-full mt-28 h-full bg-white md:px-8 lg:px-12">
//       {/* Section Header */}
//       {/* <div className="w-full max-w-[1400px]  text-center">
//         <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
//           Top Abroad Countries to Study 🌍
//         </h2>
//         <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
//           Explore the most popular countries where Indian students pursue higher education.
//           Click on any country below to view detailed information about universities, courses,
//           and admission opportunities.
//         </p>
//       </div> */}

//       {/* World Map Section */}
//       <section className="w-full flex items-center justify-center py-8 h-full">
//         <div className="w-full max-w-[1400px]">
//           <div className="w-full h-[420px] md:h-[520px] lg:h-[640px] xl:h-[720px] mx-auto">
//             <WorldMap
//               countries={countryNames}
//               counts={counts}
//               flags={flags}
//             />
//           </div>
//         </div>
//       </section>
//     </div>

//   );
// }


import dynamic from "next/dynamic";
import { AbroadItem } from "./world-map.types";
import { buildMapCountries } from "./world-map.utils";
import { fetchCachedData } from "@/utils/utils";

const WorldMap = dynamic(() => import("./WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] w-full animate-pulse rounded-xl bg-gray-50" />
  ),
});

const abroadQuery =
  "/api/abroad-countries" +
  "?fields[0]=title" +
  "&fields[1]=slug" +
  "&populate[country_flag][fields][0]=url" +
  "&populate[country_flag][fields][1]=name" +
  "&populate[abroad_universities][count]=true" +
  "&pagination[page]=1" +
  "&pagination[pageSize]=20";

export default async function AbroadCountriesComponent() {

  const abroadQueryData = await fetchCachedData(abroadQuery, {
    tags: ["abroad"],
  });

  const countries = buildMapCountries(abroadQueryData.data);

  return (
    <div className="flex w-full flex-col items-center justify-center bg-white md:px-8 lg:px-12">
      <section className="flex h-full w-full items-center justify-center py-8">
        <div className="w-full max-w-[1400px]">
          <div className="mx-auto h-[420px] w-full md:h-[520px] lg:h-[640px] xl:h-[720px]">
            <WorldMap countries={countries} />
          </div>
        </div>
      </section>
    </div>
  );
}