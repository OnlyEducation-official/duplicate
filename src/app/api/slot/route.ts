import { NextResponse } from "next/server";

const MEILI_HOST = process.env.MEILI_HOST ?? "https://search.onlyeducation.co.in";
const MEILI_KEY = process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY;

async function meiliSearch(index: string, q: string) {
  const url = `${MEILI_HOST}/indexes/${index}/search`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${MEILI_KEY}`,
    },
    body: JSON.stringify({
      q,
      limit: 10,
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
    return [];
  }

  try {
    const json = JSON.parse(text);
    return json?.hits ?? [];
  } catch {
    return [];
  }
}

export async function POST(req: Request) {
  if (!MEILI_KEY) {
    return NextResponse.json(
      { error: "Missing MEILI_MASTER_KEY" },
      { status: 500 }
    );
  }

  const { query } = (await req.json()) as { query?: string };
  const q = (query ?? "").trim();

  if (q.length < 2) return NextResponse.json([]);

  const u = await Promise.all([
    meiliSearch("universityyy", q),
  ]);

  return NextResponse.json(u[0]);
}