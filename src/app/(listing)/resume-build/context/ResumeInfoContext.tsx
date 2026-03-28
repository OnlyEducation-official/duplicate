import { createContext } from "react";

interface ResumeInfoType {
  name?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  address?: string;
  phone?: string;
  summery?: string;
  themeColor?: string;
  experience?: [];
  // Add other properties as needed
}

interface ResumeContextType {
  resumeInfo: ResumeInfoType | null;
  setResumeInfo: (info: ResumeInfoType | null) => void;
}

export const ResumeInfoContext = createContext<ResumeContextType>({
  resumeInfo: null,
  setResumeInfo: () => {},
});
