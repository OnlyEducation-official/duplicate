"use client";

import React, { useEffect, useState } from "react";
import parse from "html-react-parser";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type generalTab = {
  id: number;
  title: string;
  content: string;
};

const CommonTabContent = ({ data }: { data: generalTab }) => {
  const [isClient, setIsClient] = useState(false);

  // Ensures the component renders only on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (data.content === "N/A") {
    return null;
  }

  return (
    <div className="mx-auto font-sans max-w-full">
      <div className="mt-0 mb-6 space-y-4">
        <Card className="border overflow-hidden">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pb-2 px-2 sm:px-4 bg-gradient-to-r from-primary/10 to-primary/5">
            <h2
              id={data.id.toString()}
              key={data.id}
              className="text-base sm:text-lg md:text-xl font-semibold text-primary leading-tight border-l-4 border-orange-500 pl-3"
            >
              {data.title}
            </h2>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none w-full mx-0 px-2 sm:px-4 py-4 overflow-x-auto text-sm sm:text-base">
            <div
              className="prose-headings:font-semibold prose-headings:text-primary prose-h1:text-lg prose-h2:text-base prose-h3:text-base prose-h4:text-base
                      prose-p:my-2 prose-p:leading-relaxed
                      prose-a:text-blue-600 hover:prose-a:text-blue-800 dark:prose-a:text-blue-400 dark:hover:prose-a:text-blue-300
                      prose-strong:text-primary/90 prose-em:text-primary/90 prose-code:text-primary/90
                      prose-ol:pl-4 prose-ul:pl-4 prose-li:my-1 prose-li:marker:text-primary/60
                      prose-table:w-full prose-table:text-left prose-table:border-collapse prose-table:overflow-x-auto
                      prose-th:bg-muted prose-th:bg-slate-100 prose-th:p-2 prose-th:font-bold prose-th:text-base
                      prose-td:p-2 prose-td:border prose-td:border-muted-foreground/20
                      prose-img:rounded-md prose-img:shadow-sm prose-img:max-w-full prose-img:h-auto
                      prose-blockquote:border-l-4 prose-blockquote:border-primary/30 prose-blockquote:pl-4 prose-blockquote:italic
                      [&_*]:break-words [&_table]:break-words [&_table]:whitespace-normal [&_td]:min-w-[100px]"
            >
              {isClient ? parse(data.content) : null}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CommonTabContent;
