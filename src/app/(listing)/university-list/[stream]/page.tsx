// This route is to redirect to new route `/${stream}`
import { permanentRedirect } from "next/navigation";
export default async function UniversitiesList({
  params,
}: {
  params: { stream: string };
}) {
  const stream = params.stream;
  permanentRedirect(`/universities/${stream}`);
}