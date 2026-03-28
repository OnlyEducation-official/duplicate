// layout.tsx (Server Component)
import { Suspense } from "react";
import Navbar from "@/modules/navbar";
import FooterVariation_2 from "@/components/footer-variation-2";
import ClientResumeProvider from "./components/Provider/ClientResumeProvider";

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div id="no-print">
        {" "}
        <Navbar />
      </div>

      <Suspense fallback={<div>Loading...</div>}>
        <ClientResumeProvider> {children}</ClientResumeProvider>
      </Suspense>
      <div id="no-print">
        <FooterVariation_2 />
      </div>
    </>
  );
}
