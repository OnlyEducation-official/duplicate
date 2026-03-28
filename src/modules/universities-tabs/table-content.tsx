import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CardHeader } from "@/components/ui/card";

interface HighlightItem {
  id: number;
  key: string;
  value: string;
}

interface TableContentProps {
  highlights: HighlightItem[];
  highlightId: number | undefined;
}

export default function TableContent({
  highlights = [],
  highlightId,
}: TableContentProps) {
  if (highlights.length === 0) {
    return (
      <p className="text-center text-muted-foreground">No data available</p>
    );
  }

  return (
    <div className="rounded-lg border  font-sans">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pb-2 px-2 sm:px-4 bg-gradient-to-r from-primary/10 to-primary/5">
        <h2
          id={highlightId?.toString()}
          key={highlightId}
          className="text-base sm:text-lg md:text-xl font-semibold text-primary leading-tight border-l-4 border-orange-500 pl-3"
        >
          Highlights
        </h2>
      </CardHeader>
      <Table className="w-full table-auto">
        <TableHeader className=" border-t-2 border-gray-300 bg-gray-100">
          <TableRow className="border-b border-gray-200">
            <TableHead className="p-4 text-black text-lg text-left">
              Category
            </TableHead>
            <TableHead className="p-4 text-black text-lg text-left">
              Details
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {highlights.map((item) => (
            <TableRow
              key={item.id}
              className="border-b border-gray-200 hover:bg-gray-50"
            >
              <TableCell className="p-4 text-black font-medium">
                {item.key}
              </TableCell>
              <TableCell className="p-4 text-black">{item.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
