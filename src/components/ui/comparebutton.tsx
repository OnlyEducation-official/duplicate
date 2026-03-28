"use client";

import { Button } from "@/components/ui/button";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";

interface CompareButtonProps {
  slug: string;
}

export const CompareButton = ({ slug }: CompareButtonProps) => {
  const handleNavigateToCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // window.location.href = `/compare?college=${encodeURIComponent(slug)}`;
    const query = `college=${encodeURIComponent(slug)}&stream=${encodeURIComponent("")}`;
    window.location.href = `/compare?${query}`;
    // http://localhost:3000/compare?college=national-law-school-of-india-university-nlsiu-bangalore&stream=law
  };

  return (
    <Button
      variant="outline"
      className="w-[100px] h-8 sm:h-10 text-xs sm:text-sm sm:w-auto sm:min-w-[110px] border-orange-500 text-orange-600 bg-orange-50  hover:bg-orange-500 hover:text-white flex items-center justify-center gap-1.5"
      size="sm"
      onClick={handleNavigateToCompare}
    >
      <ArrowsRightLeftIcon className="w-3.5 h-3.5 sm:mr-1" />
      <span>Compare</span>
    </Button>
  );
};
