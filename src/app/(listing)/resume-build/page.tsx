import React from "react";
import Addresume from "./addResume/page";
import Navbar from "@/modules/navbar";

const page = () => {
  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 px-4">

        {/* Background Blobs */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 w-[900px] h-[900px] bg-gradient-to-br from-pink-200/40 to-indigo-200/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-gradient-to-tr from-blue-200/40 to-purple-200/40 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="text-center max-w-4xl w-full">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-8 text-transparent bg-gradient-to-r from-gray-900 via-pink-800 to-indigo-900 bg-clip-text">
            Create an Interview-Winning Resume with AI
          </h1>

          <div className="flex justify-center">
            <Addresume />
          </div>
        </div>

      </div>
    </>
  );
};

export default page;
