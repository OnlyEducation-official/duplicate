"use client";
import { Button } from "@/components/ui/button";
import React, { useContext } from "react";
import ResumePreview from "../components/ResumePreview";
import { ResumeInfoContext } from "../context/ResumeInfoContext";
import Link from "next/link";
import { Download, Edit } from "lucide-react";

const Myresume = () => {
  const { resumeInfo } = useContext(ResumeInfoContext);

  if (!resumeInfo)
    return (
      <p className="text-center mt-10 text-lg text-gray-700">
        Loading your resume...
      </p>
    );

  const HandleDownload = () => {
    window.print(); // Consider using html2pdf.js for better download experience
  };

  return (
    <div className="bg-slate-100  ">
      {/* Header Section */}
      <div id="no-print" className="text-center mb-10 pt-20 ">
        <h1 className="text-4xl font-extrabold text-gray-900 ">
          🎉 Your Resume is Ready!
        </h1>
        <p className="text-lg text-gray-700 mt-2">
          Review, edit, and download your resume below.
        </p>
      </div>

      {/* Action Buttons */}
      <div id="no-print" className="flex justify-center gap-5 my-8">
        <Button
          onClick={HandleDownload}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md"
        >
          <Download className="h-5 w-5" />
          Download Resume
        </Button>

        <Link href="/resume-build/editResume">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-gray-700 border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg"
          >
            <Edit className="h-5 w-5" />
            Edit Resume
          </Button>
        </Link>
      </div>

      {/* Resume Preview */}
      <div id="print-area" className="max-w-4xl mx-auto bg-white">
        <ResumePreview />
      </div>

      {/* Footer Tips */}
      <div id="no-print" className="text-center text-gray-600 mt-10 pb-7">
        <p className="font-medium">
          🔍 Pro tip: Double-check your details before downloading!
        </p>
      </div>
    </div>
  );
};

export default Myresume;
