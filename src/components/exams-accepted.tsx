'use client'

import Link from "next/link";


interface ExamAccepted {
  title: string;
  slug: string
}

interface ExamsWrapper {
  exams?: {
    data: ExamAccepted[];
  };
}

export function ExamsAccepted({ exams }: ExamsWrapper) {
  return (
    <nav className="w-full pt-5 text-gray-800">
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h3 className="text-xl font-bold mb-2 text-indigo-700">🎓 Exams Accepted</h3>
        <p className="text-sm text-gray-600 mb-4">
          These are the entrance exams accepted by this university. Click to explore eligibility, syllabus, and preparation tips.
        </p>

        <ul className="space-y-3">
          {exams?.data?.map((exam, index) => (
            <li key={index}>
              <Link
                href={`/exams/${exam.slug}`}
                className="block bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md px-4 py-2 transition-all duration-200 hover:shadow-sm"
              >
                <span className="text-indigo-800 font-medium text-sm">{exam.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>

  );
}