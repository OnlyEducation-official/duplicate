import { College } from "@/types/types";
import { School } from "lucide-react";

export const ComparisonTable: React.FC<{
  type: string;
  colleges: College[];
  stream: string;
  authenticated: boolean;
}> = ({ type, colleges, stream, authenticated }) => {
  const TableHeader: React.FC<{ colleges: College[] }> = ({ colleges }) => (
    <tr className="border-b">
      <th className="p-4 bg-gray-50 w-1/4"></th>
      {colleges.map((college, index) => (
        <th key={index} className="p-4 border-l border-gray-100">
          <div className="flex items-center gap-3 justify-center">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-50">
              {college.logo?.formats?.thumbnail?.url ? (
                <img
                  src={college.logo.formats.thumbnail.url}
                  alt={`${college.title} logo`}
                  className="w-6 h-6 object-contain"
                />
              ) : (
                <School className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <div className="text-sm font-medium text-gray-900">
              {college.title}
            </div>
          </div>
        </th>
      ))}
    </tr>
  );

  const rowGenerators = {
    Rankings: () => {
      if (stream) {
        return [
          {
            label: "Rank",
            getValue: (college: College) => {
              const match = college.ranking?.find((r) => r.stream === stream);
              return match ? 
                <span className="text-blue-500">
                  #{match.rank} ({match.stream.toUpperCase()}) 
                </span>
                : "-";
            },
          },
        ];
      }
      const allStreams = Array.from(
        new Set(colleges.flatMap((c) => c.ranking?.map((r) => r.stream)))
      );
      return allStreams.map((streamName) => ({
        label: streamName.toUpperCase(),
        getValue: (college: College) => {
          const match = college.ranking?.find((r) => r.stream === streamName);
          return match ? 
                <span className="text-blue-500">
                  #{match.rank}
                </span>
                 : "-";
        },
      }));
    },

    "College Details": () => {
      const highlights = Array.from(
        new Set(colleges.flatMap((c) => c.highlights.map((h) => h.key)))
      );
      return highlights.map((key) => ({
        label: key,
        getValue: (college: College) => {
          const item = college.highlights.find((h) => h.key === key);
          return item?.value || (item ? "✅" : "-");
        },
      }));
    },

    "Courses Offered": () => {
      const maxCourses = Math.max(
        ...colleges.map(
          (college) =>
            college?.NewCoursesAndFees?.courseFeesSections?.[0]?.courseDetails?.full_time_courses?.length || 0
        )
      );

      return Array.from({ length: maxCourses }, (_, i) => ({
        label: `Course ${i + 1}`,
        getValue: (college: College) => {
          const fullTimeCourses =
            college?.NewCoursesAndFees?.courseFeesSections?.[0]?.courseDetails?.full_time_courses;
          const course = fullTimeCourses?.[i];
          return course
            ? <div className="flex flex-col items-center justify-center">
                
                <div className="text-black">
                  {course.course_name}
                </div>

                <div className="text-gray-600">                  
                  {course.course_fees}
                </div>  
                
              
              </div>
              
            : "-";
        },
      }));
    },

    Facilities: () => {
      const titles = Array.from(
        new Set(colleges.flatMap((c) => c.facilities.map((f) => f.title)))
      );
      return titles.map((title) => ({
        label: title,
        getValue: (college: College) => {
          const has = college.facilities.some((f) => f.title === title);
          return has ? "✅" : "❌";
        },
      }));
    },

    "Fees & Packages": () => [
      {
        label: "Average Package",
        getValue: (college: College) =>
          `₹${Intl.NumberFormat("en-IN").format(
            Number(college.averagePackage) || 0
          )}`,
      },
      {
        label: "Highest Package",
        getValue: (college: College) =>
          `₹${Intl.NumberFormat("en-IN").format(
            Number(college.highestPackage) || 0
          )}`,
      },
    ],
  };

  const renderTable = () => {
    const rows = rowGenerators[type as keyof typeof rowGenerators]?.() || [];

    return (
      <div className="w-full overflow-x-auto relative">
        <table className="w-full text-sm border border-gray-200 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <TableHeader colleges={colleges} />
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t bg-white">
                <td className="px-6 py-4 whitespace-nowrap font-medium">
                  {row.label}
                </td>
                {colleges.map((college, idx) => (
                  <td
                    key={idx}
                    className="text-center text-sm px-4 py-3"
                  >
                    <span
                      className={`$ {
                        "font-semibold text-black"
                      }`}
                    >
                      {row.getValue(college)}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="bg-white">
      {rowGenerators[type as keyof typeof rowGenerators] ? (
        renderTable()
      ) : (
        <div className="text-center py-8 text-gray-500">
          Content for {type} will appear here
        </div>
      )}
    </div>
  );
};
