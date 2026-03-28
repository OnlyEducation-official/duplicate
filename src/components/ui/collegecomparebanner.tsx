import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const ComparisonBanner = () => {
  return (
    <div className="w-full  py-12 md:px-8 lg:px-12 ">
      <div className="px-4 py-6 md:py-9 container max-w-[1300px]">
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-md border border-gray-100">
          <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 animate-gradient bg-[length:200%_200%]" />

          {/* Main Content */}
          <div className="grid md:grid-cols-2  justify-between  p-6 md:p-8">
            {/* Left Content */}
            <div className="space-y-6 sm:px-2 sm:pt-2 col-start-1 col-end-3 max-w-sm">
              <h2 className="text-xl md:text-3xl font-bold text-gray-900">
                Compare Colleges
                <span className="text-lg block text-blue-600 mt-1">
                  Make Informed Decisions
                </span>
              </h2>

              <p className="text-base text-gray-600 leading-relaxed">
                Compare rankings, fees, placements, and facilities of multiple
                colleges to find your perfect fit. Make data-driven decisions
                for your educational journey.
              </p>

              <Link
                href="/compare"
                className="text-sm inline-flex items-center gap-1 px-4 py-3 bg-gradient-to-r  bg-orange-500  text-white rounded-lg hover:bg-orange-400 transition-colors duration-200 font-medium"
              >
                Compare Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Content - Illustration */}

            <div className="relative hidden md:block w-fit col-span-2 col-end-7">
              {" "}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-orange-500/5 rounded-xl" />
              <div className="relative grid grid-cols-2 gap-3 p-4">
                {" "}
                {[
                  {
                    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/small_cropped_245_2451831_iit_madras_logo_7dacc7f10f.png",
                    title: "IIT Madras",
                  },
                  {
                    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Indian_Institute_of_Technology_Bombay_Logo_6690d9c5d6.svg",
                    title: "IIT Bombay",
                  },
                  {
                    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Indian_Institute_of_Technology_Delhi_Logo_7164024309.svg",
                    title: "IIT Delhi",
                  },
                  {
                    logo: "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/image_Photoroom_7_badcb04077.png",
                    title: "IIT Kanpur",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 w-[180px]" // Added fixed width
                  >
                    <div className="ml-2 w-10 h-10 rounded-full bg-white flex items-center justify-center mb-3 border border-gray-100">
                      <Image
                        height={40}
                        width={40}
                        src={item.logo}
                        alt={`${item.title} Logo`}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <div className="ml-2 text-base font-medium text-gray-900">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonBanner;
