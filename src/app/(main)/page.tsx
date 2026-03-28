import { Suspense } from "react";
import dynamic from "next/dynamic";
import Hero from "@/modules/hero/index";
import {
  fetchCachedData,
} from "@/utils/utils";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";

const UniversitiesRailSection = dynamic(
  () => import("@/modules/sliders/UniversitiesRailSection"),
  {
    loading: () => <div className="min-h-[500px]" />,
  }
);

const YouTubeCarousel = dynamic(() => import("@/components/YouTubeCarousel"), { ssr: false, loading: () => null });
const ShortsCorosal = dynamic(() => import("@/components/ShortsCorosal"), { ssr: false, loading: () => null });
const CitySlider = dynamic(() => import("@/modules/sliders/city-slider"), { ssr: false, loading: () => null });
const Testimonials = dynamic(() => import("@/components/responsive-testimonials").then(m => m.Testimonials), { ssr: false, loading: () => null });
const FloatingActions = dynamic(() => import("@/components/FloatingActions"), { ssr: false, loading: () => null });

import AbroadCountriesComponent from "@/components/study-abroad/abroadcountries";
import NewsSection from "@/components/news-section";
import { StreamExplorer } from "@/components/streamnew";
import ExploreArticles from "@/modules/explore-articles";
import LeadingEducationPortal from "@/modules/leading-education-portal";
import ComparisonBanner from "@/components/ui/collegecomparebanner";
import SocialLinks from "@/components/social-media";
import NewsLetter from "@/modules/newsletter";
import AllTopColleges from "@/modules/top-colleges/AllTopColleges";

function SectionSkeleton({ height = "400px" }: { height?: string }) {
  return <div style={{ minHeight: height }} className="w-full" />;
}

const LANDING_PAGE_QUERY =
  "/api/landing-page" +
  "?populate[video][populate][sideBarVideo]=true" +
  "&populate[video][populate][shortsVideo]=true";

export async function generateMetadata(): Promise<Metadata> {

  const SEO_QUERY =
  "/api/landing-page" +
  "?populate[seo][populate]=true"

  const landing = await fetchCachedData(SEO_QUERY, { tags: ["landing-page"] });

  const seo = landing?.seo;
  if (!seo) return {};
  return createMetadata(seo);

}

export default async function Home() {

  const landing = await fetchCachedData(LANDING_PAGE_QUERY, {
    tags: ["landing-page"],
  });

  return (
    <div className="w-full">

      <Hero />

      <Suspense fallback={<SectionSkeleton height="500px" />}>
        <UniversitiesRailSection />
      </Suspense>

      <YouTubeCarousel data={landing.video} />
      <AllTopColleges />
      <ShortsCorosal data={landing.video?.shortsVideo} />

      <Suspense fallback={<SectionSkeleton height="420px" />}>
        <AbroadCountriesComponent /> 
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="420px" />}>
        <NewsSection /> 
      </Suspense>

      <StreamExplorer />

      <Suspense fallback={<SectionSkeleton height="420px" />}>
        <ExploreArticles />
      </Suspense>

      <LeadingEducationPortal />
      <CitySlider />
      <Testimonials />
      <ComparisonBanner />
      <SocialLinks />
      <NewsLetter />
      <FloatingActions />

    </div>
  );
}


