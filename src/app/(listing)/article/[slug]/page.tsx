// This route is to redirect to new route `/articles/${params.slug}`
import { permanentRedirect } from "next/navigation";
export default async function page({ params }: { params: { slug: string } }) {
    permanentRedirect(`/articles/${params.slug}`);
}