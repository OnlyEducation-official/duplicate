"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
// import SearchComponent from "./search-all";
import navigationData from "@/app/data/navigation.json";
import { SearchComponent } from "./search-all";
import { SpotlightSearch } from "./spotlight-search";

interface Stream {
  name: string;
  icon: string;
  link: string;
  colleges: {
    categories: Array<{ name: string; link: string }>;
    courses: Array<{ name: string; link: string }>;
    exams: Array<{ name: string; link: string }>;
  };
}

export default function Navigation() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedStream, setSelectedStream] = useState<Stream | null>(null);

  const handleStreamSelect = (stream: Stream) => {
    setSelectedStream(stream);
  };

  const handleDropdownOpen = () => {
    setIsDropdownOpen(true);
    if (navigationData.streams.length > 0) {
      setSelectedStream(navigationData.streams[0]);
    }
  };

  return (
    <div className="bg-white flex md:gap-4 items-center h-full mx-4">
      {isDropdownOpen && (
        // <div className="bg-[#00000066] absolute max-h-screen w-screen -left-6 top-16 z-40"></div>
        <div className="hidden lg:fixed  inset-0 h-[100dvh] backdrop-blur-sm top-16 bg-black/40"></div>
      )}
      <header className="text-dark lg:block hidden">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div
            className="relative"
            onMouseLeave={() => {
              setIsDropdownOpen(false);
              setSelectedStream(null);
            }}
          >
            <div className="lg:block hidden">
              <Button
                variant="outline"
                className="gap-2 hover:bg-white items-end flex px-3"
                onMouseEnter={handleDropdownOpen}
              >
                <span className="">Browse by Stream</span>
                <ChevronDown className="h-7 w-7 transition-transform duration-200 " />
              </Button>
            </div>
            {isDropdownOpen && (
              <div className="w-[51rem] absolute top-10 left-0 h-auto bg-[#F1F4F6] text-gray-800 shadow-lg rounded-md overflow-hidden z-50 flex">
                <div className="w-[16rem] bg-white overflow-y-auto">
                  {navigationData.streams.map((stream, index) => (
                    <div
                      key={index}
                      className={`px-4 py-2 cursor-pointer flex items-center justify-between ${
                        selectedStream?.name === stream.name
                          ? "bg-[#F1F4F6] text-dark"
                          : "hover:bg-[#F1F4F6]"
                      }`}
                      onMouseEnter={() => handleStreamSelect(stream)}
                    >
                      <div className="">
                        <span className="mr-2">{stream.icon}</span>
                        {stream.name}
                      </div>
                      <ChevronRight className="h-7 w-7 transition-transform duration-200 " />
                    </div>
                  ))}
                </div>

                <div className="w-[35rem] grid grid-cols-12 h-full">
                  {selectedStream && (
                    <div className="p-4 col-span-6 h-fit">
                      <h3 className="font-semibold text-dark mb-3 text-sm">
                        Ranked {selectedStream.name} Colleges
                      </h3>
                      <>
                        <ul className="space-y-1">
                          {selectedStream.colleges.categories.map(
                            (category, index) => (
                              <li
                                key={index}
                                className="text-gray-900 text-sm cursor-pointer hover:underline"
                              >
                                <Link
                                  href={category.link}
                                  onClick={() => setIsDropdownOpen(false)}
                                >
                                  {category.name}
                                </Link>
                              </li>
                            ),
                          )}
                          {/* View More Link */}
                          <li className="mt-2">
                            <Link
                              href={`/university-list${selectedStream.link}`}
                              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              View More →
                            </Link>
                          </li>
                        </ul>
                      </>
                    </div>
                  )}

                  {selectedStream && (
                    <div className="p-4 col-span-6 h-fit">
                      <h3 className="font-semibold text-dark mb-3 text-sm">
                        Courses for {selectedStream.name}
                      </h3>
                      <>
                        <ul className="space-y-1">
                          {selectedStream.colleges.courses.map(
                            (course, index) => (
                              <li
                                key={index}
                                className="text-gray-900 cursor-pointer text-sm hover:underline"
                              >
                                <Link
                                  href={course.link}
                                  onClick={() => setIsDropdownOpen(false)}
                                >
                                  {course.name}
                                </Link>
                              </li>
                            ),
                          )}
                          {/* View More Link */}
                          <li className="mt-2">
                            <Link
                              href={`/course-list${selectedStream.link}`}
                              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              View More →
                            </Link>
                          </li>
                        </ul>
                      </>
                    </div>
                  )}

                  {selectedStream &&
                    selectedStream.colleges.exams?.length > 0 && (
                      <div className="p-4 col-span-6 h-fit">
                        <h3 className="font-semibold text-black mb-3 text-sm">
                          Exams for {selectedStream.name}
                        </h3>
                        <ul className="space-y-1">
                          {selectedStream.colleges.exams.map((exam, index) => (
                            <li
                              key={index}
                              className="text-sm cursor-pointer font-normal text-gray-900 hover:underline"
                            >
                              <Link
                                href={exam.link}
                                onClick={() => setIsDropdownOpen(false)}
                              >
                                {exam.name}
                              </Link>
                            </li>
                          ))}
                          {/* View More Link */}
                          <li className="mt-2">
                            <Link
                              href={`/exams-list${selectedStream.link}`}
                              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                            >
                              View More →
                            </Link>
                          </li>
                        </ul>
                      </div>
                    )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
      <SearchComponent />
    </div>
  );
}
