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
      attributesToRetrieve: ["id","title","name","slug","logo","exam_level","exam_type","conducting_body","average_fees","average_duration","description","image","Created"],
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

  const [u, c, e, a] = await Promise.all([
    meiliSearch("universityyy", q),
    meiliSearch("coursee", q),
    meiliSearch("exam", q),
    meiliSearch("article", q),
  ]);

  const combined = [
    ...e.map((hit: any) => ({ ...hit, source: "Exam", priority: 1 })),
    ...c.map((hit: any) => ({ ...hit, source: "Course", priority: 2 })),
    ...u.map((hit: any) => ({ ...hit, source: "University", priority: 3 })),
    ...a.map((hit: any) => ({ ...hit, source: "Article", priority: 3 })),
  ].sort((x, y) => (x.priority ?? 0) - (y.priority ?? 0));

  return NextResponse.json(combined);
}