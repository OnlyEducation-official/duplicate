import { NextResponse } from "next/server";

const MEILI_HOST = process.env.MEILI_HOST ?? "https://search.onlyeducation.co.in";
const MEILI_KEY = process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY;

type CollegeHit = {
  id: string | number;
  slug: string;
  title?: string;
  name?: string;
  logo?: unknown;
};

function escapeFilterValue(v: string) {
  // Meili filter string requires escaping quotes and backslashes
  return v.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

async function meiliGetBySlug(index: string, slug: string): Promise<CollegeHit | null> {
  const url = `${MEILI_HOST}/indexes/${index}/search`;
 
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${MEILI_KEY}`,
    },
    body: JSON.stringify({
      q: "", // empty query, we rely on filter
      limit: 1,
      filter: `slug = "${escapeFilterValue(slug)}"`,
      attributesToRetrieve: ["id","title","name", "slug", "logo","averagePackage","highestPackage","highlights","facilities","NewCoursesAndFees","ranking"],
    }),
    cache: "no-store",
  });

  const text = await res.text();

  if (!res.ok) {
    console.error("Meili error:", {
      index,
      status: res.status,
      statusText: res.statusText,
      url,
      body: text,
    });
    return null;
  }

  try {
    const json = JSON.parse(text);
    const hit = (json?.hits?.[0] ?? null) as CollegeHit | null;
    return hit;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  if (!MEILI_KEY) {
    return NextResponse.json({ error: "Missing MEILI_MASTER_KEY" }, { status: 500 });
  }

  const { collegeSlug } = (await req.json()) as { collegeSlug?: string };
  const s = (collegeSlug ?? "").trim();

  if (!s) return NextResponse.json({ error: "Missing slug" }, { status: 400 });

  const hit = await meiliGetBySlug("universityyy", s);

  // return a single object (or null) instead of array
  return NextResponse.json(hit);
}