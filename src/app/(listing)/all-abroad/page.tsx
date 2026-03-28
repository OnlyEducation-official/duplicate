import MegaMenu from "@/components/mega-menu";
import AbroadCountriesComponent from "@/components/study-abroad/abroadcountries"
// import MapChart from "@/components/study-abroad/StudyAbroadMap";
import Navbar from "@/modules/navbar"
import { fetchCachedData } from "@/utils/utils";
import { Metadata } from "next";
import dynamic from "next/dynamic";

// Avoid SSR hiccups with d3 by loading on client
// const StudyAbroadMap = dynamic(
//   () => import("@/components/study-abroad/StudyAbroadMap"),
//   { ssr: false }
// );

export const metadata: Metadata = {
  
  title: "Best Study Abroad Consultancy | Top Study Abroad Consultants",
  description: "Top-rated consultants specializing in overseas education and study abroad services | Sign Up Today",
};

export default async function AllAbroad() {
  const abroadQuery = `/api/abroad-countries?fields[0]=title&fields[1]=slug&populate[country_flag][populate]=*&populate[abroad_universities][count]=true&pagination[page]=1&pagination[pageSize]=100`
  const data = await fetchCachedData(abroadQuery);
  return (
    <>
      <Navbar />

      <header className="mb-2 mt-28">
        <div className="max-w-3xl mx-auto text-center px-4">

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Top Abroad Countries to Study 🌍
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Explore the most popular countries where Indian students pursue higher education.
            Click on any country below to view detailed information about universities, courses,
            and admission opportunities.
          </p>

        </div>
      </header>

      <AbroadCountriesComponent />

    </>
  )
}