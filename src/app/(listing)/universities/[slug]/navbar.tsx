"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Home, Search } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import MegaMenu from "@/components/mega-menu";
import Navigation from "@/components/nav-bar";
import { Metadata } from "next";
import { getListingMetaData } from "@/utils/utils";
import { createMetadata } from "@/utils/seo";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";

interface StreamData {
  id: number;
  slug: string;
  title: string;
}

interface Props {
  data: StreamData[];
  link: string;
  abroad?: string;
}

export async function generateMetadata({
  params,
}: {
  params: { stream: string };
}): Promise<Metadata> {
  const data = await getListingMetaData(
    "university-listing-latest-updates",
    params.stream,
  );
  if (!data.data?.[0]?.seo)
    return {
      title: `${params.stream} Entrance Exams 2025 | Eligibility, Syllabus & Dates`,
      description: `Find the top ${params.stream} entrance exams in India for 2025. Get details on eligibility, syllabus, exam dates, registration process, and more. Stay updated with the latest  ${params.stream} exam notifications!`,
    };
  return createMetadata(data.data[0].seo, params.stream);
}

const Navbar = ({ data, link, abroad }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const pathParts = pathname?.split("/") ?? [];
  const currentSlug = pathParts[pathParts.length - 1] || "";
  const currentStream = data.find(
    (stream) => stream.slug.toLowerCase() === currentSlug.toLowerCase(),
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const NavItem = ({
    stream,
    onClick,
  }: {
    stream: StreamData;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between
        ${
          currentSlug === stream.slug
            ? "bg-blue-50 text-blue-600 font-medium"
            : "text-gray-700 hover:bg-gray-50"
        }`}
    >
      <span className="truncate">{stream.title}</span>
      {currentSlug === stream.slug && (
        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 ml-2" />
      )}
    </button>
  );

  return (
    <div className=" bg-white ">
      <nav className="w-screen h-16 fixed top-0 z-30 px-6  bg-white text-black">
        <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <Link href="/" className="flex items-center">
              <Image
                src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com//logo_0814fec6fb.gif"
                alt="logo"
                width={80}
                height={32}
                className="object-contain"
                priority
                unoptimized
              />
            </Link>

            <div className="w-full lg:ml-20 ml-0 hidden sm:block h-full">
              <Navigation />
            </div>

            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-transparent 
                  hover:border-gray-200 hover:bg-gray-50 transition-all duration-200"
              >
                <span className="text-sm font-medium">
                  {currentStream?.title || abroad}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-lg ">
                  <div className="p-2 border-b sticky top-0 bg-white">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search streams..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-4 py-2 text-sm border rounded-md 
                          focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div
                    className="max-h-64 overflow-y-auto scrollbar-hide"
                    // style={scrollbarHideStyles}
                  >
                    {data
                      .filter((stream) =>
                        stream.title
                          .toLowerCase()
                          .includes(searchQuery.toLowerCase()),
                      )
                      .map((stream) => (
                        <NavItem
                          key={stream.id}
                          stream={stream}
                          onClick={() => {
                            router.push(`/universities/${stream.slug}`);
                            setIsOpen(false);
                            setSearchQuery("");
                          }}
                        />
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      <div className=" fixed top-16 z-20 w-full lg:block hidden">
        <MegaMenu />
      </div>

      <div className="h-12 mt-14 lg:mt-[7.5rem]">
        <div className="max-w-[1440px] py-3 mb-2 mx-auto px-4 lg:px-3 h-full">
          <Breadcrumb>
            <BreadcrumbList className="flex items-center gap-2 text-sm text-gray-700">
              {/* Home */}
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href="/"
                    className="
              flex items-center
              text-gray-700
              hover:text-[#f38222]
              transition-colors
            "
                  >
                    <Home className="w-4 h-4" />
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator className="text-gray-400" />

              {/* Current Page */}
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[#585573] font-medium">
                  {currentStream?.title || abroad}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
        </div>
      </div>
    </div>
  );
};

export default Navbar;
