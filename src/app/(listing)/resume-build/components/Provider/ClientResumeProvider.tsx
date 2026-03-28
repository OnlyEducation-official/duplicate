// ClientResumeProvider.tsx
"use client";

import React, { useState, useEffect } from "react";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";

interface ResumeInfoType {
  themeColor?: string;
  // Add other properties if needed
}

export default function ClientResumeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [resumeInfo, setResumeInfo] = useState<ResumeInfoType | null>(null);

  // Restore from sessionStorage (per session)
  useEffect(() => {
    const storedResume = sessionStorage.getItem("resumeInfo");
    if (storedResume) {
      setResumeInfo(JSON.parse(storedResume) as ResumeInfoType);
    }
  }, []);

  // Save to sessionStorage when state updates
  useEffect(() => {
    if (resumeInfo) {
      sessionStorage.setItem("resumeInfo", JSON.stringify(resumeInfo));
    }
  }, [resumeInfo]);

  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      {children}
    </ResumeInfoContext.Provider>
  );
}
