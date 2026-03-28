// This route is to redirect to new route ``/university/${params.slug}``
import { permanentRedirect } from "next/navigation";
const StudyUniversity = async ({
  params,
}: {
  params: { slug: string };
}) => {
    permanentRedirect(`/university/${params.slug}`);
};

export default StudyUniversity;
