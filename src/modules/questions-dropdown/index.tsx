'use client'
import { faqProps } from "@/types/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React from "react";
import { useState } from "react";

interface Props {
  faq: faqProps[];
}

const QuestionDropdown = ({ faq }: Props) => {
  const [visibleCount, setVisibleCount] = useState(10);
  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 10);
  };
   return (
    <section className="mb-2 w-full mt-2 mx-auto py-4 text-black">
      <h2 className="text-3xl font-extrabold text-start mb-5">
        Frequently Asked Questions
      </h2>

      <Accordion type="single" collapsible className="text-sm">
        {faq.slice(0, visibleCount).map((faq, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Show More Button */}
      {faq.length > visibleCount && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={handleShowMore}
            className="px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-100 border border-blue-300 rounded hover:bg-blue-200 transition"
          >
            Show More
          </button>
        </div>
      )}
    </section>
  );
};

export default QuestionDropdown;
