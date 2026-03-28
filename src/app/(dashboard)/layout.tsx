import React from "react";
import "@/styles/globals.css";
import "@/styles/normalize.css";
import { checkAuth } from "@/lib/auth";
import { Toaster } from "sonner";

const DashboardLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { authenticated, user } = await checkAuth();

  return (
    <>
      <div>{children}</div>
      <Toaster theme="light" richColors position="top-center" />
    </>
  );
};

export default DashboardLayout;
