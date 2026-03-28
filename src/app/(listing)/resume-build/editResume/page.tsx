"use client";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Eye,
  X,
  Maximize2,
  Minimize2,
  Home,
} from "lucide-react";
import FormSection from "../components/FormSection";
import ResumePreview from "../components/ResumePreview";
import Link from "next/link";
import ThemeColor from "../components/ThemeColor";

const EditResume = () => {
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewScale, setPreviewScale] = useState(100);

  const handlePreviewToggle = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  const handleZoom = (direction: any) => {
    setPreviewScale((prev) => {
      const newScale = direction === "in" ? prev + 10 : prev - 10;
      return Math.min(Math.max(newScale, 50), 150);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-12 p-4 md:p-8">
      <div className=" mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-center my-6">
            <h1 className="text-lg lg:text-xl font-bold text-gray-900 tracking-wide">
              Create & Customize Your{" "}
              <span className="text-purple-600">Professional Resume</span>
            </h1>
            <p className="text-blue-500 text-sm lg:text-base mt-2 ml-5">
              Stand out with a beautifully designed resume. Start editing now!
            </p>
          </div>

          <div className="flex gap-3">
            <ThemeColor />
            <Button
              variant={isPreviewMode ? "default" : "outline"}
              className="flex items-center gap-2"
              onClick={handlePreviewToggle}
            >
              {isPreviewMode ? (
                <>
                  <X className="w-4 h-4" />
                  Exit Preview
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-blue-600" />
                  Preview
                </>
              )}
            </Button>
            <Link href="/resume-build">
              <Button size="sm" className="bg-blue-600 border ">
                <Home className="text-white" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Preview Mode Overlay */}
        {isPreviewMode && (
          <div className="fixed inset-0 bg-gray-50 z-50 overflow-auto">
            <div className="max-w-7xl mx-auto p-4 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Preview Mode</h2>
                  <p className="text-sm text-gray-500">
                    Preview your resume before downloading
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleZoom("out")}
                      disabled={previewScale <= 50}
                    >
                      <Minimize2 className="w-4 h-4" />
                    </Button>
                    <span className="text-sm font-medium w-16 text-center">
                      {previewScale}%
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleZoom("in")}
                      disabled={previewScale >= 150}
                    >
                      <Maximize2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <Button onClick={handlePreviewToggle} variant="outline">
                    <X className="w-4 h-4 mr-2" />
                    Close Preview
                  </Button>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
                <div
                  style={{
                    transform: `scale(${previewScale / 100})`,
                    transformOrigin: "top center",
                  }}
                >
                  <ResumePreview />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        {!isPreviewMode && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Editor Section */}
            <Card className="order- lg:order-1">
              <CardContent className="p-6">
                <FormSection />
              </CardContent>
            </Card>

            <Card className="order-2 lg:order-2 h-[calc(100dvh)] overflow-auto">
              <CardContent className="p-6">
                <div className="sticky top-0 bg-white pb-4 mb-4 border-b">
                  <h2 className="text-lg font-semibold">Live Preview</h2>
                  <p className="text-sm text-gray-500">
                    See how your resume looks as you type
                  </p>
                </div>
                <ResumePreview />
              </CardContent>
            </Card>
            {/* Preview Section */}
          </div>
        )}
      </div>
    </div>
  );
};

export default EditResume;
