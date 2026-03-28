// This route is to redirect to new route `/study/${countrySlug}/${params.slug}`
import { fetchCachedData } from "@/utils/utils";
import { permanentRedirect } from "next/navigation";

const AbroadUniversity = async ({
  params,
}: {
  params: { slug: string };
}) => {
  const getUniQuery =
    `/api/abroad-universities?filters[slug][$eq]=${encodeURIComponent(
      params.slug
    )}` +
    `&populate[abroad_country][fields][0]=title&populate[abroad_country][fields][1]=slug&fields[0]=title`;

  const data = await fetchCachedData(getUniQuery);

  const uni = data?.data?.[0];

  const countrySlug = uni?.abroad_country?.slug;

  if (!countrySlug) return permanentRedirect(`/all-abroad`);

  if (!uni) return permanentRedirect(`/study-abroad/${countrySlug}`);

  permanentRedirect(`/study/${countrySlug}/${params.slug}`);
};

export default AbroadUniversity;