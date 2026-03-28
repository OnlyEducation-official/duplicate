import UniversitiesRail from "./slider-two";
import { fetchCachedTableData } from "@/utils/utils";
import type { Institution } from "@/types/types";

export default async function UniversitiesRailSection() {
  const path =
    "/api/universityyys?pagination[page]=0&pagination[pageSize]=25&filters[section]=slider&filters[streams][slug][$eq]=management";

  const response = await fetchCachedTableData(path);
  const data: Institution[] = response?.data || [];

  return <UniversitiesRail initialData={data} />; 
}