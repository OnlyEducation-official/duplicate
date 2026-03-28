import React from "react";

const EducationalPreview = ({ resumeInfo }: any) => {
  return (
    <div className="w-full my-5">
      <h5
        className="text-center font-bold
      mb-2
      "
      >
        Education
      </h5>
      <hr
        className="
          border-[1.5px] my-2
          "
        
      />

      <div className="flex flex-col gap-2 min-h-9">
        {resumeInfo?.education?.map((education: any, index: any) => (
          <div key={index}>
            <h5
              className="text-sm font-bold -mb-1"
            >
              {education?.universityName}
            </h5>
            <div className="flex items-start justify-between mb-1">
              <h5 className="text-[13px]">
                {education?.degree}
                {education?.degree && education?.major && " in "}
                {education?.major}
              </h5>
              <span className="text-[13px]">
                {education?.startDate}
                {education?.startDate && " to "}
                {education?.endDate}
              </span>
            </div>
            <p className="text-[13px] ">{education?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationalPreview;
