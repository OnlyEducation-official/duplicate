// This route is to redirect to new route `/${stream}`
import { permanentRedirect } from "next/navigation";
export default async function UniversitiesList({
  params,
}: {
  params: { slug: string };
}) {
  const stream = params.slug;
  permanentRedirect(`/articles/${stream}`);
}