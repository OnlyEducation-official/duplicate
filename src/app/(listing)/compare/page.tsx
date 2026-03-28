import React from "react";
import Comparison from "./comparison/comparison";
import Navbar from "@/modules/navbar";
import FooterVariation_2 from "@/components/footer-variation-2";

export default function Page() {
  return (
    <>
      <Navbar />
      <div>
        <Comparison />
      </div>
      <div>
        <FooterVariation_2 />
      </div>
    </>
  );
}
