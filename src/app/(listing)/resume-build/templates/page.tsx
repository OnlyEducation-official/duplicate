import { Clock, Lock } from "lucide-react";
import Link from "next/link";
import React from "react";

const ResumePage = () => {
  // Template data array for easier management
  const templates = [
    {
      id: 1,
      name: "Modern Professional",
      available: true,
      borderColor: "border-purple-200",
      image:
        "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/Templates_f7e3bc0dca.png",
      imageAlt: "Modern Professional Resume Template",
    },
    {
      id: 2,
      name: "Executive Side Panel",
      available: false,
      borderColor: "border-pink-200",
      type: "sidebar",
    },
    {
      id: 3,
      name: "Minimal Corporate",
      available: false,
      borderColor: "border-blue-200",
      type: "minimal",
    },
    {
      id: 4,
      name: "Creative Portfolio",
      available: false,
      borderColor: "border-green-200",
      type: "creative",
    },
    {
      id: 5,
      name: "Technical Specialist",
      available: false,
      borderColor: "border-amber-200",
      type: "technical",
    },
    {
      id: 6,
      name: "Academic CV",
      available: false,
      borderColor: "border-indigo-200",
      type: "academic",
    },
  ];

  // Function to render template preview based on template type
  const renderTemplatePreview = (template: any) => {
    if (template.image) {
      return (
        <img
          src={template.image}
          alt={template.imageAlt}
          className="w-full h-full object-cover rounded-lg"
        />
      );
    }

    switch (template.type) {
      case "sidebar":
        return (
          <div className="w-full h-full bg-gradient-to-br from-pink-50 to-indigo-50 rounded-md flex">
            <div className="w-1/3 bg-gradient-to-b from-pink-500 to-purple-600 p-4">
              <div className="w-16 h-16 bg-white/80 rounded-full mb-6 mx-auto"></div>
              <div className="w-full h-3 bg-white/80 rounded-full mb-2"></div>
              <div className="w-5/6 h-3 bg-white/60 rounded-full mb-8"></div>
              <div className="w-full h-3 bg-white/60 rounded-full mb-2"></div>
              <div className="w-4/5 h-3 bg-white/60 rounded-full mb-2"></div>
            </div>
            <div className="w-2/3 p-4">
              <div className="w-2/3 h-4 bg-gray-500 rounded-full mb-2"></div>
              <div className="w-1/2 h-3 bg-gray-400 rounded-full mb-6"></div>

              <div className="w-1/4 h-4 bg-pink-500 rounded-full mb-3"></div>
              <div className="w-full h-2 bg-gray-300 rounded-full mb-2"></div>
              <div className="w-full h-2 bg-gray-300 rounded-full mb-2"></div>
              <div className="w-full h-2 bg-gray-300 rounded-full mb-6"></div>

              <div className="w-1/4 h-4 bg-pink-500 rounded-full mb-3"></div>
              <div className="w-full h-2 bg-gray-300 rounded-full mb-2"></div>
              <div className="w-full h-2 bg-gray-300 rounded-full mb-2"></div>
            </div>
          </div>
        );
      case "minimal":
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 rounded-md flex flex-col">
            <div className="h-1/6 border-b-4 border-blue-500 flex items-center justify-between px-4">
              <div className="w-1/3 h-4 bg-gray-800 rounded-full"></div>
              <div className="flex space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-12 gap-4 p-4">
              <div className="col-span-8 space-y-4">
                <div className="w-2/3 h-4 bg-gray-700 rounded-full"></div>
                <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                <div className="w-4/5 h-2 bg-gray-300 rounded-full mb-4"></div>

                <div className="w-1/4 h-3 bg-blue-500 rounded-full"></div>
                <div className="space-y-2">
                  <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                </div>
              </div>
              <div className="col-span-4 space-y-4">
                <div className="w-full h-3 bg-blue-500 rounded-full"></div>
                <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                <div className="w-full h-2 bg-gray-300 rounded-full"></div>
              </div>
            </div>
          </div>
        );
      case "creative":
        return (
          <div className="w-full h-full bg-gradient-to-br from-green-50 to-teal-50 rounded-md flex flex-col">
            <div className="h-1/4 bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 rounded-full"></div>
            </div>
            <div className="flex-1 p-4 space-y-3">
              <div className="flex justify-center">
                <div className="w-1/2 h-4 bg-gray-800 rounded-full"></div>
              </div>
              <div className="flex justify-center mb-4">
                <div className="w-1/3 h-3 bg-green-500 rounded-full"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="w-1/3 h-3 bg-green-500 rounded-full"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                </div>
                <div className="space-y-2">
                  <div className="w-1/3 h-3 bg-teal-500 rounded-full"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        );
      case "technical":
        return (
          <div className="w-full h-full bg-white rounded-md flex flex-col">
            <div className="h-1/6 border-b border-amber-500 flex items-center px-4">
              <div className="w-1/2 h-5 bg-gray-800 rounded-sm"></div>
            </div>
            <div className="grid grid-cols-9 flex-1">
              <div className="col-span-6 p-4 space-y-3 border-r border-gray-200">
                <div className="w-2/5 h-3 bg-amber-500 rounded-sm"></div>
                <div className="space-y-1">
                  <div className="w-full h-2 bg-gray-300 rounded-sm"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-sm"></div>
                </div>

                <div className="w-2/5 h-3 bg-amber-500 rounded-sm mt-4"></div>
                <div className="space-y-1">
                  <div className="w-full h-2 bg-gray-300 rounded-sm"></div>
                  <div className="w-full h-2 bg-gray-300 rounded-sm"></div>
                  <div className="w-4/5 h-2 bg-gray-300 rounded-sm"></div>
                </div>
              </div>
              <div className="col-span-3 p-4 bg-gray-50 space-y-3">
                <div className="w-4/5 h-3 bg-amber-500 rounded-sm"></div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-12 md:w-16 h-3 bg-gray-500 rounded-sm"></div>
                    <div className="w-16 md:w-24 h-2 bg-amber-300 rounded-sm"></div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-12 md:w-16 h-3 bg-gray-500 rounded-sm"></div>
                    <div className="w-12 md:w-16 h-2 bg-amber-300 rounded-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case "academic":
        return (
          <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-slate-50 rounded-md flex flex-col">
            <div className="h-1/5 flex items-center justify-center">
              <div className="w-3/4 h-6 bg-indigo-700 rounded-sm"></div>
            </div>
            <div className="flex-1 px-4 md:px-6 py-4 space-y-4">
              <div className="w-1/4 h-4 bg-indigo-600 rounded-sm"></div>
              <div className="space-y-1.5">
                <div className="w-full h-2 bg-gray-400 rounded-sm"></div>
                <div className="w-full h-2 bg-gray-400 rounded-sm"></div>
                <div className="w-2/3 h-2 bg-gray-400 rounded-sm"></div>
              </div>

              <div className="w-1/4 h-4 bg-indigo-600 rounded-sm"></div>
              <div className="space-y-1.5">
                <div className="w-1/2 h-2 bg-gray-400 rounded-sm"></div>
                <div className="w-full h-2 bg-gray-400 rounded-sm"></div>
                <div className="w-full h-2 bg-gray-400 rounded-sm"></div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
            Template Preview
          </div>
        );
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-12 md:py-16 mt-10 px-4 sm:px-6 lg:px-16 ">
      <div className="text-center mb-8 md:mb-16">
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-transparent bg-gradient-to-r from-gray-900 via-pink-800 to-indigo-900 bg-clip-text mb-2 md:mb-4">
          Professional Resume Templates
        </h2>
        <p className="text-base md:text-base text-gray-700 max-w-2xl mx-auto">
          Choose from our collection of beautifully designed templates to make
          your resume stand out from the crowd.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
        {templates.map((template) => (
          <div key={template.id} className="group">
            {template.available ? (
              <Link href="/resume-build/editResume">
                <div className="cursor-pointer transition-all duration-300">
                  <div
                    className={`relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 border-2 ${template.borderColor}`}
                  >
                    <div className="bg-white aspect-[3/4] flex items-center justify-center p-3 md:p-4">
                      {renderTemplatePreview(template)}
                    </div>
                    <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium shadow-lg">
                      Available
                    </div>
                  </div>
                  <h3 className="mt-2 md:mt-4 text-center font-medium text-gray-900 text-sm md:text-base">
                    {template.name}
                  </h3>
                </div>
              </Link>
            ) : (
              <div className="cursor-not-allowed">
                <div
                  className={`relative overflow-hidden rounded-lg shadow-md border-2 ${template.borderColor} opacity-80`}
                >
                  <div className="bg-white aspect-[3/4] flex items-center justify-center p-3 md:p-4">
                    {renderTemplatePreview(template)}

                    {/* Locked overlay */}
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm flex flex-col items-center justify-center">
                      <Lock className="w-8 h-8 md:w-12 md:h-12 text-white mb-2 md:mb-4" />
                      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold shadow-lg flex items-center">
                        <Clock className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                        Coming Soon
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="mt-2 md:mt-4 text-center font-medium text-gray-900 text-sm md:text-base">
                  {template.name}
                </h3>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Newsletter signup section - Optional */}
    </div>
  );
};

export default ResumePage;
