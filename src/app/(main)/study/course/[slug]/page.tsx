// This route is to redirect to new route `/courses/${params.slug}`
import { permanentRedirect } from "next/navigation";
const StudyCourse = async ({
  params,
}: {
  params: { slug: string };
}) => {
    permanentRedirect(`/courses/${params.slug}`);
};

export default StudyCourse;