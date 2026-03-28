import React from 'react'
import "@/styles/globals.css";
// import "@/styles/normalize.css";
import Providers from "./providers/provider";
import { Toaster } from "sonner";

const ListingLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <div>
        <Providers>{children}</Providers>
        <Toaster theme="light" richColors position="top-center" />
      </div>
    </>
  );
}

export default ListingLayout