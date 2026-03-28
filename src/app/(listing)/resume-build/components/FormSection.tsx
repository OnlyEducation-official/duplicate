import React, { useEffect, useState } from "react";

import PersonalDetail from "./forms/PersonalDetail";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Summary from "./forms/Summary";
import Experience from "./forms/Experience";
import Education from "./forms/Education";
import Skills from "./forms/Skills";

const FormSection = () => {
  const [activeFormIndex, setActiveFormIndex] = useState(1);

  useEffect(() => {
    if (activeFormIndex === 6) {
      window.location.href = "/resume-build/my-resume";
    }
  }, [activeFormIndex]);
  return (
    <div>
      <div>
        <div className="flex items-center gap-4">
          {activeFormIndex > 1 && (
            <Button
              size="sm"
              className="px-4 py-2 rounded-lg flex items-center gap-2 
        bg-gray-200 hover:bg-gray-300 active:scale-95 transition-all"
              onClick={() => setActiveFormIndex(activeFormIndex - 1)}
            >
              <ArrowLeft className="w-4 h-4 text-gray-700" />
              <span className="text-gray-700 font-medium">Back</span>
            </Button>
          )}

          <Button
            size="sm"
            className="px-4 py-2 rounded-lg flex items-center gap-2
      bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all"
            onClick={() => setActiveFormIndex(activeFormIndex + 1)}
          >
            <span className="font-medium">Next</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* PersonalDetail */}
      {activeFormIndex == 1 ? (
        <PersonalDetail />
      ) : activeFormIndex == 2 ? (
        <Summary />
      ) : activeFormIndex == 3 ? (
        <Experience />
      ) : activeFormIndex == 4 ? (
        <Education />
      ) : activeFormIndex == 5 ? (
        <Skills />
      ) : null}
    </div>
  );
};

export default FormSection;
