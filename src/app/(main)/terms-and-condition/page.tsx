import TermsConditionContent from "@/modules/terms-condition-page-content";
import { fetchCachedData, getLandingMetaData } from "@/utils/utils";
import React from "react";
import { Metadata } from "next";
import { createMetadata } from "@/utils/seo";
import { Seo } from "@/types/types";

export async function generateMetadata(): Promise<Metadata> {
  const seoQ = "/api/terms-and-condition?populate[seo][populate]=true";
  const data = await getLandingMetaData(seoQ);
  if (!data || !data.seo) return {};
  const seo: Seo = data.seo;
  return createMetadata(seo);
}
const TermsAndConditionQuery="/api/terms-and-condition?fields[0]=content"
const TermsAndCondition = async() => {
  const data = await fetchCachedData(TermsAndConditionQuery);

  return <TermsConditionContent data={data}/>;
};

export default TermsAndCondition;
