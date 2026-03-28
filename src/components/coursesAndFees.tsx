"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Card } from "./ui/card";

type SubCourse = {
  sub_course_name: string;
  sub_course_fees: string;
  sub_course_application_date: string | null;
  sub_course_cutoff: string | null;
};

type Course = {
  course_name: string;
  course_fees: string;
  course_eligibility: string;
  sub_course_info_list: SubCourse[];
};

type Section = {
  title: string;
  courseDetails: {
    full_time_courses?: Course[];
    part_time_courses?: Course[];
  };
};

interface data {
  courseid: number;
  newcourseandfees: {
    courseFeesSections: {
      id: number;
      title: string;
      courseDetails: any;
    }[];
  };
}

export default function ModalCourses({ newcourseandfees, courseid }: data) {
  const [modalData, setModalData] = useState<SubCourse[]>([]);

  const renderCourses = (courses: Course[]) => (
    <>
      {courses.map((course, idx) => {
        return (
          <>
            {/* DESKTOP ROW */}
            <TableRow
              key={`desktop-${idx}`}
              className="hidden md:table-row border-b hover:bg-orange-50/60 transition-colors"
            >
              <TableCell className="px-6 py-5 align-top">
                <div className="font-semibold text-[#282738]">
                  {course.course_name}
                </div>

                {course.sub_course_info_list?.length > 0 && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        onClick={() =>
                          setModalData(course.sub_course_info_list)
                        }
                        className="mt-2 inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-orange-50 text-[#f38222] hover:bg-orange-100 transition"
                      >
                        {course.sub_course_info_list.length} Specializations
                      </button>
                    </DialogTrigger>

                    <DialogContent className="max-w-5xl p-0 overflow-hidden rounded-xl">
                      <div className="bg-[#282738] px-6 py-5 text-white">
                        <h3 className="text-lg font-semibold">
                          Course Specializations
                        </h3>
                      </div>

                      <div className="max-h-[70vh] overflow-y-auto">
                        <Table>
                          <TableHeader className="bg-orange-50">
                            <TableRow>
                              <TableHead className="px-6 py-4">
                                Course
                              </TableHead>
                              <TableHead className="px-6 py-4">Fees</TableHead>
                              {/* <TableHead className="px-6 py-4">
                              Application
                            </TableHead> */}
                              <TableHead className="px-6 py-4">
                                Cutoff
                              </TableHead>
                            </TableRow>
                          </TableHeader>

                          <TableBody>
                            {modalData.map((sub, i) => (
                              <TableRow
                                key={i}
                                className="hover:bg-orange-50/70"
                              >
                                <TableCell className="px-6 py-4 font-medium text-[#282738]">
                                  {sub.sub_course_name}
                                </TableCell>

                                <TableCell className="px-6 py-4 font-semibold text-[#f38222]">
                                  {sub.sub_course_fees}
                                </TableCell>

                                {/* <TableCell className="px-6 py-4">
                                {sub.sub_course_application_date || "-"}
                              </TableCell> */}

                                <TableCell className="px-6 py-4">
                                  {sub.sub_course_cutoff || "-"}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </TableCell>

              <TableCell className="px-6 py-5 font-semibold text-[#f38222]">
                {course.course_fees}
              </TableCell>

              <TableCell className="px-6 py-5 text-gray-700">
                {course.course_eligibility}
              </TableCell>
            </TableRow>

            {/* MOBILE CARD ROW */}
            <div
              key={`mobile-${idx}`}
              className="md:hidden border rounded-lg p-4 mb-3 bg-white shadow-sm"
            >
              <div className="font-semibold text-[#282738]">
                {course.course_name}
              </div>

              <div className="mt-2 text-sm text-gray-600">
                Eligibility: {course.course_eligibility}
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[#f38222] font-semibold">
                  {course.course_fees}
                </span>

                {course.sub_course_info_list?.length > 0 && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        onClick={() =>
                          setModalData(course.sub_course_info_list)
                        }
                        className="text-xs px-3 py-1 rounded-full bg-orange-50 text-[#f38222]"
                      >
                        {course.sub_course_info_list.length} Courses
                      </button>
                    </DialogTrigger>

                    <DialogContent className="max-w-lg p-0 overflow-hidden rounded-xl">
                      <DialogHeader>
                        <DialogTitle className="bg-[#282738] px-4 py-4 text-white">
                          <h3 className="text-lg font-semibold text-start">
                            Course Specializations
                          </h3>
                        </DialogTitle>
                        {/* <DialogDescription>
                          This action cannot be undone.
                        </DialogDescription> */}
                      </DialogHeader>

                      <div className="max-h-[70vh] overflow-y-auto p-4 space-y-3">
                        {modalData.map((sub, i) => (
                          <div key={i} className="border rounded-lg p-3">
                            <div className="font-medium text-[#282738]">
                              {sub.sub_course_name}
                            </div>

                            <div className="text-sm text-gray-600">
                              Fees: {sub.sub_course_fees}
                            </div>

                            <div className="text-sm text-gray-600">
                              Application:{" "}
                              {sub.sub_course_application_date || "-"}
                            </div>

                            <div className="text-sm text-gray-600">
                              Cutoff: {sub.sub_course_cutoff || "-"}
                            </div>
                          </div>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
            </div>
          </>
        );
      })}
    </>
  );

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-[#f38222] to-[#ff9b4b]">
        <div className="px-4 py-4 md:px-6 md:py-6 text-white">
          <h2 className="text-lg md:text-xl font-semibold">
            Complete Courses & Fees Structure
          </h2>
          <p className="text-sm opacity-90">
            Compare courses, eligibility and fee structure
          </p>
        </div>
      </Card>

      {newcourseandfees.courseFeesSections.map(
        (section: Section, idx: number) => (
          <div
            key={idx}
            className="rounded-xl border border-gray-200 shadow-sm overflow-hidden bg-white"
          >
            <div className="bg-[#282738] text-white px-4 py-4 md:px-6">
              <h3 className="text-lg font-semibold">{section.title} Courses</h3>
            </div>

            <div className="overflow-x-auto">
              <Table className="hidden md:table">
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="px-6 py-4 font-semibold">
                      Course
                    </TableHead>

                    <TableHead className="px-6 py-4 font-semibold">
                      Fees
                    </TableHead>

                    <TableHead className="px-6 py-4 font-semibold">
                      Eligibility
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {section.courseDetails.full_time_courses &&
                    renderCourses(section.courseDetails.full_time_courses)}

                  {section.courseDetails.part_time_courses &&
                    renderCourses(section.courseDetails.part_time_courses)}
                </TableBody>
              </Table>

              {/* Mobile rows render inside renderCourses */}

              <div className="md:hidden p-3">
                {section.courseDetails.full_time_courses &&
                  renderCourses(section.courseDetails.full_time_courses)}

                {section.courseDetails.part_time_courses &&
                  renderCourses(section.courseDetails.part_time_courses)}
              </div>
            </div>
          </div>
        ),
      )}
    </div>
  );
}
