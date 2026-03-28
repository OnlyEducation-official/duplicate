"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import Link from "next/link";

export function FooterVariation_2() {
  const footerSections = [
    {
      title: "Top Colleges",
      links: [
        {
          name: "Top M.B.A Colleges in India",
          url: "/universities/management",
        },
        {
          name: " Top Engineering Colleges in India",
          url: "/universities/engineering",
        },
        {
          name: "Top Private Medical Colleges in India",
          url: "/universities/medical?ownership=Private",
        },
        // {
        //   name: "Top I.T. Colleges in Maharashtra",
        //   url: "/information-technology?state=maharashtra",
        // },
        { name: " Top Arts Colleges in India", url: "/universities/arts" },
        {
          name: "Top Design Colleges in India",
          url: "/universities/design",
        },
        { name: "Top Media Colleges in India", url: "/universities/mass-communications" },
      ],
    },
    {
      title: "Top Universities",
      links: [
        { name: "Engineering", url: "/universities/engineering" },
        { name: "Management", url: "/universities/management" },
        { name: "Medical", url: "/universities/medical" },
        { name: "Law", url: "/universities/law" },
        // { name: "Finance", url: "/finanace" },
        { name: "Science", url: "/universities/science" },
        { name: "Arts", url: "/universities/arts" },
        { name: "Dental", url: "/universities/dental" },

      ],
    },
    {
      title: "Top Exams",
      links: [
        {
          name: "CAT - Common Admission Test",
          url: "/exams/cat-common-admission-test",
        },
        {
          name: "NM-LAT - NMIMS Law Aptitude Test",
          url: "/exams/nmims-lat-nmims-law-aptitude-test",
        },
        {
          name: "Joint Entrance Examination (Main)",
          url: "/exams/jee-main-joint-entrance-examination-main",
        },
        {
          name: "National Eligibility cum Entrance Test",
          url: "/exams/neet-national-eligibility-cum-entrance-test",
        },
        {
          name: "Xavier Aptitude Test",
          url: "/exams/xat-xavier-aptitude-test",
        },
        // {
        //   name: "Common Law Admission Test",
        //   url: "/exams/clat-common-law-admission-test-1",
        // },
        // {
        //   name: "Management Aptitude Test",
        //   url: "/exams/mat-management-aptitude-test",
        // },
      ],
    },
    {
      title: "Top Courses",
      links: [
        {
          name: "Master of Computer Applications",
          url: "/courses/master-of-computer-applications",
        },
        {
          name: "Bachelor of Computer Applications",
          url: "/courses/bachelor-of-computer-applications",
        },
        {
          name: "Master of Business Administration",
          url: "/courses/bba-mba",
        },
        {
          name: "Master of Technology",
          url: "/courses/master-of-technology",
        },
        { name: "Master of Arts", url: "/courses/master-of-arts" },
        { name: "Bachelor of Arts", url: "/courses/bachelor-of-arts" },
        {
          name: "B.Tech Electronics and Communications Engineering",
          url: "/courses/b-tech-electronics-and-communications-engineering",
        },
      ],
    },
    {
      title: "Other Links",
      links: [
        { name: "Contact", url: "/contact-us" },
        { name: "Privacy Policy", url: "/privacy-policy" },
        { name: "Terms & Conditions", url: "/terms-and-condition" },
        { name: "Sitemap", url: "/sitemap.xml" },
      ],
    },
  ];

  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const toggleSection = (index: number) => {
    setExpandedSections((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <footer className="px-4 bg-gray-100 py-8 md:px-8 lg:px-12">
      <div className=" sm:mx-8 mt-3">
        {/* Logo and Description Section */}
        <div className="">
          {/* <div className="flex items-center gap-4 ">
            <img
              src="https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Only_Education_Logo_89d8f7b200.png"
              alt="Only Education"
              className="h-36 w-auto"
            />
          </div> */}
          {/* <p className="text-gray-600 max-w-2xl text-base">
            We understand that every student has different needs and
            capabilities, which is why we create such a wonderful and unique
            curriculum that is the best fit for every student.
          </p> */}
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {footerSections.slice(0, 4).map((section, index) => (
            <div key={index} className="relative">
              <button
                onClick={() => toggleSection(index)}
                className="w-full py-2 flex justify-between items-center text-left md:cursor-default"
                aria-expanded={expandedSections.includes(index)}
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {section.title}
                </h3>
                <span className="md:hidden">
                  {expandedSections.includes(index) ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </span>
              </button>

              <ul
                className={`mt-4 space-y-2 overflow-hidden transition-all duration-300
                  ${
                    expandedSections.includes(index)
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0 md:max-h-[500px] md:opacity-100"
                  }`}
              >
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.url}
                      className="group relative text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 inline-block"
                    >
                      <span className="relative">
                        {link.name}
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform scale-x-0 transition-transform duration-200 group-hover:scale-x-100" />
                      </span>
                      <ChevronRight className="w-4 h-4 ml-1.5 inline-block opacity-0 transform -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <h3 className="text-lg font-semibold mb-3  flex justify-center">
            Let's get social
          </h3>
          <div className="flex gap-4 justify-center ">
            <a
              href="https://www.facebook.com/onlyedu.co.in/"
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/onlyeducationofficial/"
              className="text-pink-600 hover:text-pink-700 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.youtube.com/@onlyeducationofficial"
              className="text-red-600 hover:text-red-700 transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/onlyeducation/"
              className="text-blue-500 hover:text-blue-600 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            {/* <a
              href="#"
              className="text-sky-500 hover:text-sky-600 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a> */}
          </div>
        </div>
        {/* Bottom Section */}
        <div className="mt-6 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center md:gap-6 gap-3 flex-wrap">
              {footerSections.slice(4)[0].links.map((link, index) => (
                <Link
                  key={index}
                  href={link.url}
                  className="group relative text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <span className="relative">
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform scale-x-0 transition-transform duration-200 group-hover:scale-x-100" />
                  </span>
                </Link>
              ))}
            </div>
            <p className="text-sm text-gray-500">
              Copyright © {new Date().getFullYear()} Only Education. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterVariation_2;
