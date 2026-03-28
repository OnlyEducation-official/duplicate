import React from "react";

const SkillsPreview = ({ resumeInfo }: any) => {
  return (
    <div className="w-full my-5 print:my-3">
      <h5
        className="text-center font-bold mb-2 print:text-black"
      >
        Skills
      </h5>
      <hr
        className="border-[1.5px] my-2 print:border"
      />

      <div className="grid grid-cols-2 gap-6 print:gap-6 sm:gap-3 pt-3 my-1 min-h-9 print:grid print:grid-cols-2 sm:print:gap-3">
        {resumeInfo?.skills?.map((skill: any, index: any) => (
          <div
            key={index}
            className="flex items-center justify-between print:flex print:items-center print:justify-between"
          >
            <h5 className="text-[13px] print:text-black">{skill?.name}</h5>
            {skill?.rating && skill?.name ? (
              <div className="h-2  bg-gray-200 mx-5 sm:w-[120px] w-[70px] sm:print:w-[120px] print:inline-block">
                <div
                  className="h-2"
                  style={{
                    width: `${skill?.rating * 20}%`,
                    printColorAdjust: "exact",
                    WebkitPrintColorAdjust: "exact",
                  }}
                />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsPreview;
