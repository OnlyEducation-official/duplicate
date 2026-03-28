import React from "react";

const PersonalDetailPreview = ({ resumeInfo }: any) => {
  return (
    <div className="w-full min-h-14">
      <h2
        className="
      font-bold text-xl text-center
    "
      >
        {resumeInfo?.firstName || "First Name"}{" "}
        {resumeInfo?.lastName || "Last Name"}
      </h2>
      <h5 className="text-center text-sm font-medium">
        {resumeInfo?.jobTitle || "Job Title"}
      </h5>
      <p
        className="text-center font-normal
          text-[13px]
        "
      >
        {resumeInfo?.address || "House Address"}
      </p>

      <div className="flex items-center justify-between pt-3">
        <h5 className="font-normal text-[13px]">
          {resumeInfo?.phone || "Phone number"}
        </h5>
        <h5 className="font-normal text-[13px]">
          {resumeInfo?.email || "Email address"}
        </h5>
      </div>

      <hr
        className="
        border-[1.5px] my-2
        "
      />
    </div>
  );
};

export default PersonalDetailPreview;
