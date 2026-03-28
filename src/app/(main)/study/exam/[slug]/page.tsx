// This route is to redirect to new route `/exams/${params.slug}`
import { permanentRedirect } from "next/navigation";
const StudyUniversity = async ({
  params,
}: {
  params: { slug: string };
}) => {
    permanentRedirect(`/exams/${params.slug}`);
};

export default StudyUniversity;
