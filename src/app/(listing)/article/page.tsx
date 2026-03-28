// This route is to redirect to new route `/articles`
import { SearchParamsProps } from "@/types/types";
import { permanentRedirect } from "next/navigation";

export default async function Page({
  searchParams,
}: {
  searchParams: Readonly<SearchParamsProps>;
}) {
    permanentRedirect(`/articles`);

}