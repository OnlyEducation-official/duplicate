import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface DocReqProps {
  doc_req?: {
    title: string;
    content: string;
  };
}

export default function DocReq({ doc_req }: DocReqProps) {
  // If doc_req is undefined or null, or if title or content is empty, don't render anything
  if (!doc_req || !doc_req.title || !doc_req.content) {
    return null;
  }

  // Function to parse HTML string and convert it to React elements
  const createMarkup = (htmlContent: string) => {
    return { __html: htmlContent };
  };

  return (
    <div className="mx-auto bg-white rounded-lg shadow-md font-sans max-w-full">
      <div className="mt-4 mb-6 space-y-4">
        <Card className="border rounded-sm overflow-hidden">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pb-2 px-2 sm:px-4 bg-gradient-to-r from-primary/10 to-primary/5">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-primary leading-tight border-l-4 border-orange-500 pl-3">
              {doc_req.title}
            </h2>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none w-full mx-0 px-1 sm:px-1 overflow-x-auto text-sm sm:text-base">
            <div
              className="prose-headings:font-semibold prose-headings:text-primary prose-h1:text-lg prose-h2:text-base prose-h3:text-base prose-h4:text-base
                prose-p:my-2 prose-p:leading-relaxed
                prose-a:text-blue-600 hover:prose-a:text-blue-800 dark:prose-a:text-blue-400 dark:hover:prose-a:text-blue-300
                prose-strong:text-primary/90 prose-em:text-primary/90 prose-code:text-primary/90
                prose-ol:pl-4 prose-ul:pl-3 prose-li:my-1 prose-li:marker:text-primary/60
                prose-table:w-full prose-table:text-left prose-table:border-collapse prose-table:overflow-x-auto
                prose-th:bg-muted prose-th:bg-slate-100 prose-th:p-2 prose-th:font-bold prose-th:text-base
                prose-td:p-2 prose-td:border prose-td:border-muted-foreground/20
                prose-img:rounded-md prose-img:shadow-sm prose-img:max-w-full prose-img:h-auto
                prose-blockquote:border-l-4 prose-blockquote:border-primary/30 prose-blockquote:pl-4 prose-blockquote:italic
                [&_*]:break-words [&_table]:break-words [&_table]:whitespace-normal [&_td]:min-w-[100px]"
              dangerouslySetInnerHTML={createMarkup(doc_req.content)}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
