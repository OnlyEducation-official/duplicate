"use client";

import Link from "next/link";

export interface Highlight {
  id: number;
  key: string;
  value: string;
}

export interface Exam {
  id: number;
  title: string;
  slug: string;
  highlights: Highlight[];
}

export interface Stream {
  id: number;
  title: string;
  slug: string;
}

export interface Exams {
  data: Exam[];
}

interface Props {
  streamData: {
    data: Stream[];
  };
  examData: Record<string, Exams>;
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
  Finanace: "💵",
};

const getExamDisplayValue = (exam: Exam) =>
  exam.highlights?.[0]?.value || exam.title;

const ExamButtons = ({ exams }: { exams: Exam[] }) => (
  <div className="px-4 pb-4 grid grid-cols-2 gap-2">
    {exams.length > 0 ? (
      exams.map((exam) => (
        <button
          key={exam.id}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-3 rounded-md text-sm transition-colors duration-200"
        >
          <Link href={`/exams/${exam.slug}`}>
            {getExamDisplayValue(exam)}
          </Link>
        </button>
      ))
    ) : (
      <p>No exams available</p>
    )}
  </div>
);

const StreamCard = ({ stream, exams }: { stream: Stream; exams: Exam[] }) => {
  const streamIcon = streamIconMap[stream.title];

  return (
    <div className="bg-white shadow-sm border rounded-lg overflow-hidden">
      <div className="p-4 flex items-center space-x-4">
        <span className="text-2xl">{streamIcon}</span>
        <h2 className="text-xl font-semibold">{stream.title}</h2>
      </div>
      <ExamButtons exams={exams} />
      <div className="px-4 pb-4">
        <button className="text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
          <Link href={`/exams-list?streamsParam=${stream.slug}`}>
            View All {stream.title} Exams
          </Link>
        </button>
      </div>
    </div>
  );
};

export function ExamGrid({ streamData, examData }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {streamData.data.map((stream) => (
        <StreamCard
          key={stream.id}
          stream={stream}
          exams={examData[stream.slug]?.data || []}
        />
      ))}
    </div>
  );
}
