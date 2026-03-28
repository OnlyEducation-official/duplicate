"use client";

import Link from "next/link";

interface Highlight {
  id: number;
  key: string;
  value: string;
}

interface Course {
  id: number;
  title: string;
  slug: string;
  highlights: Highlight[];
}

interface Stream {
  id: number;
  title: string;
  slug: string;
}

interface Courses {
  data: Course[];
}

interface Props {
  streamData: {
    data: Stream[];
  };
  courseData: Record<string, Courses>;
}

const streamIconMap: { [key: string]: string } = {
  Agriculture: "🚜",
  Architecture: "🏛️",
  Arts: "🎨",
  Commerce: "💼",
  Computer: "💻",
  Dental: "🦷",
  Design: "✏️",
  Education: "📚",
  Engineering: "⚙️",
  School: "🏫",
  Law: "⚖️",
  Management: "📊",
  "Study Abroad": "🌐",
  Medical: "🩺",
  Paramedical: "🚑",
  Pharmacy: "💊",
  Science: "🔬",
  Veterinary: "🐾",
  University: "🏛️",
  "Information Technology": "💻",
  Competition: "⚔️",
  Media: "🎥",
  Finance: "💵",
};

const getCourseDisplayValue = (course: Course) =>
  course.highlights?.[0]?.value || course.title;

const CourseButtons = ({ courses }: { courses: Course[] }) => (
  <div className="px-4 pb-4 grid grid-cols-2 gap-2">
    {courses.length > 0 ? (
      courses.map((course) => (
        <button
          key={course.id}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-3 rounded-md text-sm transition-colors duration-200"
        >
          <Link href={`/courses/${course.slug}`}>
            {getCourseDisplayValue(course)}
          </Link>
        </button>
      ))
    ) : (
      <p>No courses available</p>
    )}
  </div>
);

const StreamCard = ({ stream, courses }: { stream: Stream; courses: Course[] }) => {
  const streamIcon = streamIconMap[stream.title];

  return (
    <div className="bg-white shadow-sm border rounded-lg overflow-hidden">
      <div className="p-4 flex items-center space-x-4">
        <span className="text-2xl">{streamIcon}</span>
        <h2 className="text-xl font-semibold">{stream.title}</h2>
      </div>
      <CourseButtons courses={courses} />
      <div className="px-4 pb-4">
        <button className="text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
          <Link href={`/course-list?streamsParam=${stream.slug}`}>
            View All {stream.title} Courses
          </Link>
        </button>
      </div>
    </div>
  );
};

export function CourseGrid({ streamData, courseData }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {streamData.data.map((stream) => (
        <StreamCard
          key={stream.id}
          stream={stream}
          courses={courseData[stream.slug]?.data || []}
        />
      ))}
    </div>
  );
}
