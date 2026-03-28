import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface SyllabusHeading {
  topics_html: string;
  syllabus_unit: string;
  syllabus_heading: string;
}

interface Subject {
  units: SyllabusHeading[];
  subject_name: string;
}

interface SyllabusItem {
  subjects: Subject[];
  main_exam_title: string;
}

interface SyllabusContentProps {
  syllabus: SyllabusItem[];
}

export default function SyllabusContent({ syllabus }: SyllabusContentProps) {
  return (
    <div className="mx-auto bg-white rounded-lg shadow-md font-sans max-w-full mt-4 mb-6 space-y-4">
      {syllabus.map((item, index) => (
        <Card key={index} className="border m-0 rounded-sm overflow-hidden">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pb-2  bg-gradient-to-r from-primary/10 to-primary/5">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-primary leading-tight border-l-4 border-orange-500 pl-3">
              Syllabus
            </h2>
          </CardHeader>
          <CardContent className="p-0">
            <Accordion type="single" collapsible className="w-full">
              {item.subjects.map((subject, subjectIndex) => (
                <AccordionItem
                  key={subjectIndex}
                  value={`subject-${subjectIndex}`}
                  className="border-b last:border-b-0"
                >
                  <AccordionTrigger className="px-6 py-3 text-base text-gray-700 font-medium hover:no-underline hover:bg-gray-50">
                    {subject.subject_name}
                  </AccordionTrigger>
                  <AccordionContent className="px-7 pb-3">
                    <ul className=" px-2 space-y-2 font-semibold">
                      {subject.units.map((unit, unitIndex) => (
                        <li key={unitIndex} className="text-sm">
                          {unit.syllabus_heading}
                          {unit.topics_html &&
                            unit.topics_html !== "<ul></ul>" && (
                              <div
                                className="mt-1 text-xs text-muted-foreground px-2"
                                dangerouslySetInnerHTML={{
                                  __html: unit.topics_html
                                    .replace(
                                      /<ul>/g,
                                      "<ol class='list-disc pl-4 pb-2 '>"
                                    )
                                    .replace(/<\/ul>/g, "</ol>"),
                                }}
                              />
                            )}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
