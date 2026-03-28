import type { Metadata } from "next";
import Providers from "./providers";
import { GoogleTagManager } from "@next/third-parties/google";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.onlyeducation.in",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-mode="light">
      {/* <head> 
        <link rel="icon" href="/images/onlyEducation.svg" sizes="any" />
      </head> */}

      <body>
        {/* ✅ Google Tag Manager (optimized, auto handles script + noscript) */}
        <GoogleTagManager  gtmId="GTM-WHS7LFFP" dataLayerName="dataLayer" />

        <Providers>
          <main className="relative">{children}</main>
        </Providers>
      </body>
    </html>
  );
}