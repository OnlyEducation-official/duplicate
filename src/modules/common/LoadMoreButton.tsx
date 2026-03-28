// File: components/blog/LoadMoreButton.tsx
'use client';

import { Button } from "@/components/ui/button";

export default function LoadMoreButton({ onClick, hasMore }: { onClick: () => void, hasMore: boolean }) {

  return (
    <div className="w-full justify-center flex my-10">
    <Button
      onClick={onClick} 
      disabled={!hasMore}
      className="bg-[#29283d] text-white px-4 py-2 rounded disabled:bg-gray-300"
    >
      {hasMore ? 'Load More' : 'No More Articles'}
    </Button>
    </div>
  );
}