export type SearchSource = "Exam" | "Course" | "University" | "Article";

export type Hit = {
  id?: string | number;
  title?: string;
  slug?: string;
  source: SearchSource;
  priority?: number;
  [key: string]: unknown;
};

export const baseUrlMapping: Record<string, string> = {
  Exam: "/exams/",
  Course: "/courses/",
  University: "/university/",
  Article: "/articles/",
};

export type SearchResult = {
  id: string | number;
  slug: string;
  title: string;
  source: "Exam" | "Course" | "University" | "Article";
  priority?: number;
};



