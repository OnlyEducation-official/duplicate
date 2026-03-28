// utils/seo.ts
import { Seo } from "@/types/types";
import { Metadata } from "next";

export function createMetadata(data: Seo, slug?: string): Metadata {
  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL || "https://admin.onlyeducation.co.in";
  const frontendBaseUrl = "https://www.onlyeducation.in";

  const canonicalURL =
    data.canonicalURL || (slug ? `${frontendBaseUrl}/${slug}` : undefined);
  return {
    title: data.metaTitle || "Only Education | Choose one wisely",
    description:
      data.metaDescription ||
      "Learn how to choose the right college with Education's comprehensive guide",
    keywords: data.keywords,
    alternates: {
      canonical: data.canonicalURL || canonicalURL,
    },
    openGraph: {
      title: data.metaTitle || "Only Education | Choose one wisely",
      description:
        data.metaDescription ||
        "Learn how to choose the right college with Education's comprehensive guide",
      url: data.canonicalURL || canonicalURL || baseUrl,
      images: [
        {
          url: data.metaImage?.url
            ? new URL(data.metaImage.url, baseUrl).toString()
            : `${baseUrl}/uploads/only_education_f_logo_2_b4d4bc1c95.png`,
          alt: data.metaImage?.alt || "Only Education",
        },
      ],
      siteName: "Only Education",
    },
    twitter: {
      card: "summary_large_image",
      title:
        data.metaSocial?.find(
          (item: { socialNetwork: string }) => item.socialNetwork === "Twitter",
        )?.title ||
        data.metaTitle ||
        "Only Education | Choose one wisely",
      description:
        data.metaSocial?.find(
          (item: { socialNetwork: string }) => item.socialNetwork === "Twitter",
        )?.description ||
        data.metaDescription ||
        "Learn how to choose the right college with Education's comprehensive guide",
      images: [
        data.metaImage?.url
          ? new URL(data.metaImage.url, baseUrl).toString()
          : `${baseUrl}/uploads/only_education_f_logo_2_b4d4bc1c95.png`,
      ],
    },
    robots: data.metaRobots || "index, follow",
    viewport: data.metaViewport || "width=device-width, initial-scale=1.0",
  };
}
