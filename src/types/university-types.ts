// Basic interfaces for nested objects
interface City {
  id: number;
  title: string;
}

interface IndianState {
  id: number;
  title: string;
}

interface Ranking {
  rank: string;
  id: number;
  rank_publisher: string;
  stream: string;
}

interface Tab {
  id: number;
  title: string;
  sections: any[]; // Type can be made more specific based on sections structure
}

interface Facility {
  id: number;
  title: string;
}

interface ExamAccepted {
  title: string;
  slug:string;
}

interface Logo {
  id: number;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: any | null;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: any | null;
  createdAt: string;
  updatedAt: string;
  blurhash: string;
}


export interface FullTimeCourse {
  course_name: string;
  course_duration?: string;
  course_fees?: string;
  course_eligibility?: string;
  [key: string]: any; // support additional fields
}

export interface CourseDetails {
  full_time_courses?: FullTimeCourse[];
  [key: string]: any; // to handle other nested course types if added later
}

export interface CourseFeesSection {
  id: number;
  title: string;
  courseDetails: CourseDetails;
}

export interface NewCoursesAndFees {
  id: number;
  courseFeesSections: CourseFeesSection[];
}

// Main college interface
export interface College {
  id: number;
  title: string;
  slug: string;
  NewCoursesAndFees?: NewCoursesAndFees;
  highest_packagee: string;
  average_packagee: string;
  accreditation: string;
  avg_package: string;
  ownership: 'government' | 'private';
  description: string;
  indian_city: string;
  state: string;
  rankings: Ranking[];
  tabs: Tab[];
  facilities: Facility[];
  exams_accepted: ExamAccepted[];
  exams:ExamAccepted[];
  logo: string;
  source: string;
  fees?:  {
      course: string;
      fees: number;
      year: string;
      stream?: {
        title: string;
      };
    }[];
}
export interface Colleges {
  data: College[]
}

export interface AbroadCollege {
  id: number;
  title: string;
  slug: string;
  NewCoursesAndFees?: NewCoursesAndFees;
  highest_packagee: string;
  average_packagee: string;
  accreditation: string;
  avg_package: string;
  ownership: 'government' | 'private';
  description: string;
  indian_city: City;
  state: IndianState;
  rankings: Ranking[];
  tabs: Tab[];
  facilities: Facility[];
  exams_accepted: ExamAccepted[];
  exams:ExamAccepted[];
  logo: string;
  source: string;
  fees?:  number;
}

export interface AbroadCollege {
  data: AbroadCollege[]
}



