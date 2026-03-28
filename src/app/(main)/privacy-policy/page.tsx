import PrivacyPolicyPage from "@/modules/privacy-policy-page-content";
import { fetchCachedData, getLandingMetaData } from "@/utils/utils";
import React from "react";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";
import { Seo } from "@/types/types";

export async function generateMetadata(): Promise<Metadata> {
  const seoQ = "/api/privacy-and-policy?populate[seo][populate]=true";
  const data = await getLandingMetaData(seoQ);
  if (!data || !data.seo) return {};
  const seo: Seo = data.seo;
  return createMetadata(seo);
}

const privacyQuery = "/api/privacy-and-policy?fields[0]=content";
const PrivacyPolicy = async () => {
  const data = await fetchCachedData(privacyQuery);

  return <PrivacyPolicyPage data={data} />;
};

export default PrivacyPolicy;
