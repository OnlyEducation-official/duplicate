import React from "react";
import { CheckCheck, Landmark } from "lucide-react";
import Link from "next/link";
import { course } from "@/types/course-types";
import parse from "html-react-parser";

interface CourseDetailCardProps {
  course: course;
}

const CourseDetailCard = ({ course }: CourseDetailCardProps) => {
  return (
    <article className="mb-3 w-full">
      <div className="w-full max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="p-5 sm:p-6">
          <div className="flex flex-col items-center md:flex-row md:items-start gap-4 w-full overflow-x-hidden">
            <div className="relative w-20 h-20 sm:w-20 sm:h-20 flex-shrink-0 rounded-xl ring-1 ring-slate-200 bg-slate-50">
              <img
                src={
                  "https://only-education-strapi-media.s3.ap-south-1.amazonaws.com/course_logo_4c4522a2ce.png"
                }
                alt={course.title}
                className="object-contain w-[78px] h-[78px] mx-auto"
                loading="lazy"
              />
            </div>


            <div className="flex-grow items-center md:items-center min-w-0">
              <Link href={`/courses/${course.slug}`} className="focus:outline-none">
                <h2 className="line-clamp-1 sm:line-clamp-none text-base sm:text-xl font-semibold text-gray-800 sm:my-2 "> {course.title} </h2>
              </Link>



              <div className="mt-3 flex flex-col md:flex-wrap sm:flex-row gap-2 sm:gap-3">
                {course.average_fees && (
                  <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs sm:text-sm text-slate-700">
                    <Landmark className="h-4 w-4 text-pink-500" />
                    <span>{course.average_fees}</span>
                  </div>
                )}

                {course.average_fees && (
                  <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs sm:text-sm text-slate-700">
                    <CheckCheck className="h-4 w-4 text-blue-600" />
                    <span>{course.average_fees}</span>
                  </div>
                )}


              </div>
            </div>
          </div>

          <div className="mt-4 sm:mt-5 h-px w-full bg-slate-100" />

          <div className="mt-4 sm:mt-5 text-[13.5px] sm:text-[15px] leading-relaxed text-slate-700 line-clamp-3 sm:line-clamp-2">
            {course.sections?.[0]?.content ? parse(course.sections[0].content + "") : (course.description ?? "") + ""}
          </div>
        </div>
      </div>
    </article>
  );
};

export default CourseDetailCard;
