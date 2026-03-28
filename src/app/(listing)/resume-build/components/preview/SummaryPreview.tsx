import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const SummaryPreview = ({ resumeInfo }: any) => {
  return (
    <div className="w-full min-h-10">
      <p className="text-[13px] !leading-4">
        {resumeInfo?.summery ||
          "Enter a brief description of your profession baground."}
      </p>
    </div>
  );
};

export default SummaryPreview;
