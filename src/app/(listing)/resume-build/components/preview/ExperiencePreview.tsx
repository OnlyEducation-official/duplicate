import React from "react";

const ExperiencePreview = ({ resumeInfo }: any) => {
  return (
    <div className="w-full my-5">
      <h5
        className="text-center font-bold
    mb-2
    "
      >
        Professional Experience
      </h5>
      <hr
        className="
        border-[1.5px] my-2
        "
      />

      <div className="flex flex-col gap-2 min-h-9">
        {resumeInfo?.experience?.map((experience: any, index: any) => (
          <div className="my-1" key={index}>
            <h5
              className="text-[14px] font-bold -mb-1"
            >
              {experience?.title}
            </h5>
            <div
              className="flex items-start 
          justify-between mb-1"
            >
              <h5 className="text-[12px]">
                {experience?.companyName}
                {experience?.companyName && experience?.city && " - "}
                {experience?.city}
                {experience?.city && experience?.state && ", "}
                {experience?.state}
              </h5>
              <span className="text-[12px]">
                {experience?.startDate}
                {experience?.startDate && " to "}
                {experience?.currentlyWorking ? "Present" : experience?.endDate}
              </span>
            </div>
            <div
              style={{ fontSize: "12px" }}
              className="exp-preview leading-[14.6px]"
              dangerouslySetInnerHTML={{
                __html: experience?.workSummery || "",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperiencePreview;
