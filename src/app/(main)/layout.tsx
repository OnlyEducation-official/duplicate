import "@/styles/globals.css";
// import "@/styles/normalize.css";
import { Suspense } from "react";
import Navbar from "@/modules/navbar";
import NextBreadcrumb from "@/modules/common/breadcrumbs";
import { Toaster } from "@/components/ui/sonner";
import { FooterVariation_2 } from "@/components/footer-variation-2";
// import MegaMenu from "@/components/mega-menu";
import dynamic from "next/dynamic";
const MegaMenu = dynamic(() => import("@/components/mega-menu"), {
  ssr: false,
});
import AutoAuthPopup from "@/components/popup";

export default async function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full h-full sticky-tabs-container ">
      <Navbar />
      <div className="fixed w-full top-16 z-20 lg:block hidden">
        <div className="w-full">
          <Suspense fallback={<div className="text-center">Loading...</div>}>
            <MegaMenu />
          </Suspense>
        </div>
      </div>
      <NextBreadcrumb
        homeElement={
          <div className="inline-flex items-center ">
            <div className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white">
              <svg
                className="w-3 h-3 "
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
              </svg>
            </div>
          </div>
        }
        separator={
          <svg
            className="rtl:rotate-180 w-3 h-3 text-gray-400 mx-1"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 6 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m1 9 4-4-4-4"
            />
          </svg>
        }
        activeClasses="text-dark"
        containerClasses="flex items-center py-5 gap-3 text-sm "
        listClasses="ms-1 text-sm font-medium text-gray-700 hover:text-blue-600 md:ms-2 dark:text-gray-400 dark:hover:text-white "
        capitalizeLinks
      />
      {/* <link rel="preconnect" href="https://www.youtube.com" />
      <link rel="preconnect" href="https://i.ytimg.com" />
      <link rel="preconnect" href="https://www.google.com" /> */}
      {children}

      <FooterVariation_2 />
      <AutoAuthPopup />
      <Toaster theme="light" richColors position="top-center" />
    </div>
  );
}
