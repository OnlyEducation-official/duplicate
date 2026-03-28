"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Brain,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/2 w-[1000px] h-[1000px] bg-gradient-to-br from-pink-200/50 to-indigo-200/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tr from-blue-200/50 to-purple-200/50 rounded-full blur-3xl"></div>
        </div> */}

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            {/* <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full  mb-8"
            >
              <Sparkles className="w-4 h-4 text-yellow-300 mr-2 animate-spin-slow" />
              <span className="text-sm font-medium">
                AI-Powered Resume Builder
              </span>
            </motion.div> */}
            {/* <h1 className="sm:text-6xl text-4xl font-extrabold mb-6 text-transparent bg-gradient-to-r from-gray-900 via-pink-800 to-indigo-900 bg-clip-text">
              Create an Interview-Winning Resume with AI
            </h1> */}
            <p className="text-lg text-gray-700 mb-12 leading-relaxed">
              Elevate your career with AI-crafted resumes. Get expert-level
              summaries, job descriptions, and formatting in just a few clicks!
            </p>
            <Link href="/resume-build/templates">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 text-lg h-12 px-8 rounded-full shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200"
              >
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-24">
            <Card className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 border border-purple-200 shadow-md hover:shadow-lg transition-all duration-200">
              <div className="h-12 w-12 bg-pink-200 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-pink-800">
                AI Summary Generator
              </h3>
              <p className="text-gray-700">
                Instantly generate a powerful, professionally written summary.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-indigo-200 shadow-md hover:shadow-lg transition-all duration-200">
              <div className="h-12 w-12 bg-indigo-200 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-indigo-800">
                Smart Experience Writing
              </h3>
              <p className="text-gray-700">
                AI transforms your job descriptions into achievement-based
                highlights.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-100 to-indigo-50 border border-indigo-200 shadow-md hover:shadow-lg transition-all duration-200">
              <div className="h-12 w-12 bg-purple-200 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-purple-800">
                Professional Template
              </h3>
              <p className="text-gray-700">
                Access beautifully designed templates and formats tailored for
                success.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
