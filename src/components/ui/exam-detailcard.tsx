import React from "react";
import {
  Landmark,
  MapPin,
  CheckCheck,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import parse from "html-react-parser";

const ExamDetailCard = ({ university }: { university: any }) => {
  const {
    accepting_colleges,
    conducting_body,
    exam_logo,
    exam_level,
    highlights,
    sections,
    title,
    total_applications,
    slug,
    logo,
    exam_type,
  } = university;


  return (
    <article className="mb-3 w-full">
      <div className="w-full max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="p-5 sm:p-6">
          <div className="flex flex-col items-center md:flex-row md:items-start gap-4 w-full overflow-x-hidden">
            <div className="relative w-20 h-20 sm:w-20 sm:h-20 flex-shrink-0 rounded-xl ring-1 ring-slate-200 bg-slate-50">
              <img
                src={
                  exam_logo?.url ||
                  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/letter_b14e10c957.png"
                }
                alt={`${title} logo`}
                className="object-contain w-[78px] h-[78px] mx-auto"
                loading="lazy"
              />
            </div>


            <div className="flex-grow items-center md:items-center min-w-0">
              <Link href={`/exams/${slug}`} className="focus:outline-none">
                <h2 className="hidden sm:block text-xl font-semibold tracking-tight text-slate-900 hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500/30 rounded">
                  {title}
                </h2>
              </Link>

              <div className="sm:hidden flex justify-center">
                <Link href={`/exams/${slug}`} className="focus:outline-none">
                  <h2 className="text-lg font-semibold tracking-tight text-slate-900 mt-1">
                    {highlights[0]?.value ? highlights[0].value : title}
                  </h2>
                </Link>
              </div>

              <div className="mt-3 flex flex-col md:flex-wrap sm:flex-row gap-2 sm:gap-3">
                {conducting_body && (
                  <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs sm:text-sm text-slate-700">
                    <Landmark className="h-4 w-4 text-pink-500" />
                    <span>{conducting_body}</span>
                  </div>
                )}

                {accepting_colleges && (
                  <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs sm:text-sm text-slate-700">
                    <CheckCheck className="h-4 w-4 text-blue-600" />
                    <span>{accepting_colleges}</span>
                  </div>
                )}

                {exam_level && (
                  <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs sm:text-sm text-slate-700">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span>{exam_level}</span>
                  </div>
                )}

                {exam_type && (
                  <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs sm:text-sm text-slate-700">
                    <GraduationCap className="h-4 w-4 text-red-500" />
                    <span>Type: {exam_type}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 sm:mt-5 h-px w-full bg-slate-100" />

          <div className="mt-4 sm:mt-5 text-[13.5px] sm:text-[15px] leading-relaxed text-slate-700 line-clamp-3 sm:line-clamp-2">
            {parse(sections[0]?.content || "")}
          </div>
        </div>
      </div>
    </article>

  );
};

export default ExamDetailCard;
