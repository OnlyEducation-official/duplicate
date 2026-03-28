// components/search/SearchResults.tsx

import React from 'react';
import { SearchItem, GroupedResults, University, Exam, Course, Article } from '@/types/search_types';
import {  ResultComponents } from '@/components/result_items';

interface SearchResultsProps {
  results: SearchItem[];
  query: string;
  onSelect?: () => void;
}

interface SectionHeaderProps {
  title: string;
  count: number;
}

// Type guards
const isUniversity = (item: SearchItem): item is University => item.source === 'University';
const isExam = (item: SearchItem): item is Exam => item.source === 'Exam';
const isCourse = (item: SearchItem): item is Course => item.source === 'Course';
const isArticle = (item: SearchItem): item is Article => item.source === 'Article';

const groupResultsByType = (results: SearchItem[]): GroupedResults => {
  return results.reduce<GroupedResults>(
    (grouped, item) => {
      if (isUniversity(item)) grouped.University.push(item);
      else if (isExam(item)) grouped.Exam.push(item);
      else if (isCourse(item)) grouped.Course.push(item);
      else if (isArticle(item)) grouped.Article.push(item);

      return grouped;
    },
    { University: [], Exam: [], Course: [], Article: [] }
  );
};

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, count }) => (
  <div className="flex items-center justify-between px-4 py-2 border-b">
    <div className="flex items-center gap-2">
      <h2 className="text-sm font-medium text-gray-600">{title}</h2>
      {count > 0 && (
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
          {count}
        </span>
      )}
    </div>
    {/* {count > 6 && (
      <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
        See all results
        <ChevronRight className="h-4 w-4" />
      </button>
    )} */}
  </div>
);


  type ResultComponentsMap = {
    [K in SearchItem['source']]: React.ComponentType<{ item: Extract<SearchItem, { source: K }> }>;
  };
  
  const RESULT_COMPONENTS: ResultComponentsMap = {
    University: ResultComponents.University,
    Exam: ResultComponents.Exam,
    Course: ResultComponents.Course,
    Article: ResultComponents.Article,
  };

  export const SearchResults: React.FC<SearchResultsProps> = ({ results, query, onSelect  }) => {
    const groupedResults = React.useMemo(() => groupResultsByType(results), [results]);
  
    if (!query || results.length === 0) {
      return null;
    }
    
    return (
      <div className="divide-y "  onClick={onSelect}>
        {Object.entries(groupedResults).map(([source, items]) => {
          if (items.length === 0) return null;
  
          const renderItem = (item: SearchItem) => {
            switch (item.source) {
              case 'University':
                return <ResultComponents.University key={item.slug} item={item}  />;
              case 'Exam':
                return <ResultComponents.Exam key={item.slug} item={item} />;
              case 'Course':
                return <ResultComponents.Course key={item.slug} item={item} />;
              case 'Article':
                return <ResultComponents.Article key={item.slug} item={item} />;
              default:
                return null;
            }
          };
  
          const displayItems = items.slice(0, 6);
  
          return (
            <section key={source} className="py-2" >
              <SectionHeader title={`${source}s`} count={items.length} />
              <div className="divide-y divide-gray-100">
                {displayItems.map(renderItem)}
              </div>
            </section>
          );
        })}
      </div>
    );
  };