// components/search/ResultItems.tsx

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Book, Building2, FileText, GraduationCap } from 'lucide-react';
import { University, Exam, Course, Article } from '@/types/search_types';

export const baseUrlMapping = {
    University: "/university/",
    Exam: "/exams/",
    Course: "/courses/",
    Article: "/articles/",
  } as const;


export const UniversityResult = ({ item }: { item: University }) => (
  <Link
    href={`${baseUrlMapping[item.source]}${item.slug}`}
    className="flex w-full items-center gap-3 px-4 py-2 hover:bg-gray-50 overflow-hidden"
  >
    {item.logo ? (
      <div className="relative h-10 w-10 rounded-full overflow-hidden border bg-white aspect-square">
        <Image
          src={item?.logo.url}
          alt={item?.title}
          fill
          className="object-cover aspect-square"
        />
      </div>
    ) : (
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 aspect-square">
        <Building2 className="h-5 w-5 text-gray-400" />
      </div>
    )}
    <div className='flex flex-col overflow-hidden pr-0 w-full sm:pr-0'>
      <div className="flex flex-col sm:flex-row justify-between">
        <h3 className="font-medium text-gray-900 truncate">
          { item?.title}
        </h3>
        <p className="text-sm text-gray-500 w-max min-w-0">
          {item?.city?.title}
        </p>
      </div>
    {item.ranking?.[0] && (
      <div className='flex flex-col sm:flex-row justify-between sm:gap-3 '>
        <span className="text-xs text-gray-500">
        {item?.ranking[0]?.rank_publisher}{" "} Rank #{item?.ranking[0]?.rank}
        </span>
        <span className="text-xs">
          In {item?.ranking[0]?.stream}
        </span>
      </div>
    )}
    </div>
  </Link>
);

export const  ExamResult = ({ item }: { item: Exam }) => (
    <Link
      href={`${baseUrlMapping[item.source]}${item.slug}`}
      className="flex w-full gap-3 px-4 py-2 hover:bg-gray-50 overflow-hidden"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 aspect-square">
        <GraduationCap className="h-5 w-5 text-purple-600" />
      </div>
      <div className='w-full overflow-hidden'>
        <div className='flex justify-between w-full'>
          <h3 className="font-medium text-gray-900 truncate">
            {item.title}
          </h3>
          <span className="hidden sm:block text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 capitalize">
            {item?.exam_type}
          </span>
        </div>
        <div className='flex flex-col sm:flex-row justify-between'>
          <div className='flex flex-col sm:flex-row text-sm  gap-x-2 gap-y-0.5 text-gray-500'>
            <span className='truncate'>{item?.conducting_body}</span>
            <span className='hidden sm:block'>•</span>
            <span className='truncate'>{item?.exam_level}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-gray-500 mt-1">
              {item?.stream?.title}
            </span>
            <span className="sm:hidden text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 capitalize">
              {item?.exam_type}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
  
  export const CourseResult = ({ item }: { item: Course }) => (
    <Link
      href={`${baseUrlMapping[item.source]}${item.slug}`}
      className="flex flex-col sm:flex-row gap-x-3 px-4 py-2 hover:bg-gray-50"
    >
      <div className='w-full flex gap-3'>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 aspect-square">
        <Book className="h-5 w-5 text-green-600" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-gray-900 truncate">
          {item.title}
        </h3>
        <div className="flex flex-col sm:flex-row text-sm  gap-x-2 gap-y-0.5 text-gray-500">
          <span>{item?.average_duration}</span>
          {item.average_fees && (
            <>
              <span className='hidden sm:block'>•</span>
              <span>{item.average_fees}</span>
            </>
          )}
        </div>
      </div>
      </div>
      {item.streams?.[0] && (
        <div className='w-full text-end'>
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 w-fit">
            {item.streams[0].title}
          </span>
        </div>
      )}
    </Link>
  );
  
  export const ArticleResult = ({ item }: { item: Article }) => (
    <Link
      href={`${baseUrlMapping[item.source]}${item.slug}`}
      className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
    >
      <div className="relative h-12 w-12 rounded-lg overflow-hidden">
        {item.image ? (
          <Image
            src={item.image.url}
            alt={item.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-100">
            <FileText className="h-6 w-6 text-gray-400" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-gray-900 truncate">
          {item.title}
        </h3>
        <p className="text-sm text-gray-500 truncate">
          {item?.description}
        </p>
        <div className="flex items-center gap-2 mt-1">
          {item.category && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {item.category.name}
            </span>
          )}
          <span className="text-xs text-gray-500">
            {/* {formatDistance(new Date(item.publishedAt), new Date(), { addSuffix: true })} */}
          </span>
        </div>
      </div>
    </Link>
  );
  
  // Update the ResultComponents mapping in your SearchResults component
 export const ResultComponents = {
  University: UniversityResult,
  Exam: ExamResult,
  Course: CourseResult,
  Article: ArticleResult,
} as const;