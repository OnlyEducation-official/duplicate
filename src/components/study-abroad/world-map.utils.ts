import { AbroadItem, MapCountry, MapCountryLookup } from "./world-map.types";

export const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export const norm = (s?: string) =>
  (s || "").toLowerCase().replace(/[^a-z]/g, "");

const NAME_ALIASES: Record<string, string> = {
  usa: "United States of America",
  uk: "United Kingdom",
  uae: "United Arab Emirates",
  southkorea: "Republic of Korea",
  northkorea: "Dem. Rep. Korea",
  russia: "Russia",
  vietnam: "Viet Nam",
  laos: "Lao PDR",
  czech: "Czechia",
};

const CODE_ALIASES: Record<string, string> = {
  india: "IND",
  china: "CHN",
  canada: "CAN",
  australia: "AUS",
  nepal: "NPL",
  bangladesh: "BGD",
  georgia: "GEO",
  kazakhstan: "KAZ",
  kyrgyzstan: "KGZ",
  russia: "RUS",
  usa: "USA",
  uk: "GBR",
  uae: "ARE",
};

export const LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor?: "start" | "middle" | "end"; short?: string }
> = {
  IND: { dx: 14, dy: -2, anchor: "start" },
  NPL: { dx: 20, dy: -12, anchor: "start" },
  BGD: { dx: 14, dy: 8, anchor: "start" },
  LKA: { dx: 10, dy: 6, anchor: "start" },
  BTN: { dx: 10, dy: 0, anchor: "start" },
  GEO: { dx: 10, dy: -8, anchor: "start" },
  KAZ: { dx: 16, dy: -6, anchor: "start" },
  KGZ: { dx: 12, dy: -2, anchor: "start" },
  UZB: { dx: 12, dy: 6, anchor: "start" },
  ARM: { dx: 10, dy: 6, anchor: "start" },
  AZE: { dx: 12, dy: 0, anchor: "start" },
  TUR: { dx: 16, dy: 10, anchor: "start" },
  ARE: { dx: 12, dy: 6, anchor: "start", short: "UAE" },
  GBR: { dx: 10, dy: 4, anchor: "start" },
  USA: { dx: 12, dy: 10, anchor: "start" },
  AUS: { dx: 14, dy: 10, anchor: "start" },
  RUS: { dx: 16, dy: -10, anchor: "start", short: "Russia" },
};

export function resolveCountry(input: string) {
  const n = norm(input);
  const iso3 =
    CODE_ALIASES[n] || (/^[A-Z]{3}$/.test(input) ? input.toUpperCase() : "");
  const asName = NAME_ALIASES[n] || input;

  return {
    iso3,
    nameKey: norm(asName.replace(/-/g, " ")),
  };
}

export function buildMapCountries(abroad: AbroadItem[]): MapCountry[] {
  const grouped = new Map<string, MapCountry>();

  for (const item of abroad) {
    const count = item.abroad_universities?.count || 0;
    if (count <= 0) continue;

    const { iso3, nameKey } = resolveCountry(item.title || item.slug);
    if (!iso3) continue;

    const existing = grouped.get(iso3);

    if (existing) {
      existing.count += count;
      if (!existing.flag && item.country_flag?.url) {
        existing.flag = item.country_flag.url;
      }
    } else {
      grouped.set(iso3, {
        id: item.id,
        title: item.title,
        slug: item.slug,
        nameKey,
        iso3,
        count,
        flag: item.country_flag?.url || "",
      });
    }
  }

  return Array.from(grouped.values());
}

// export function buildMapLookup(countries: MapCountry): never;
export function buildMapLookup(countries: MapCountry[]): MapCountryLookup {
  const byIso3: Record<string, MapCountry> = {};
  const byNameKey: Record<string, MapCountry> = {};
  const isoSet = new Set<string>();
  const nameSet = new Set<string>();

  for (const c of countries) {
    byIso3[c.iso3] = c;
    byNameKey[c.nameKey] = c;
    isoSet.add(c.iso3);
    nameSet.add(c.nameKey);
  }

  return { byIso3, byNameKey, isoSet, nameSet };
}

export const getGeoName = (p: any) =>
  p.ADMIN || p.NAME_LONG || p.NAME || p.name || "";

const ISO3_BY_ID: Record<string, string> = {
  "004": "AFG",
  "008": "ALB",
  "012": "DZA",
  "036": "AUS",
  "124": "CAN",
  "156": "CHN",
  "356": "IND",
  "364": "IRN",
  "398": "KAZ",
  "417": "KGZ",
  "524": "NPL",
  "586": "PAK",
  "643": "RUS",
  "702": "SGP",
  "704": "VNM",
  "710": "ZAF",
  "826": "GBR",
  "840": "USA",
  "860": "UZB",
};

export function getISO3Safe(p: any, geo: any): string {
  const direct =
    p?.ISO_A3 || p?.iso_a3 || p?.ADM0_A3 || p?.WB_A3 || p?.BRK_A3 || "";
  const cleanDirect = String(direct).toUpperCase();
  if (cleanDirect && cleanDirect !== "-99") return cleanDirect;

  const n3Raw = geo?.id ?? p?.ISO_N3 ?? p?.iso_n3;
  if (n3Raw != null) {
    const n3 = String(n3Raw).padStart(3, "0");
    return ISO3_BY_ID[n3] || "";
  }

  return "";
}

export function zoomForWidth(w: number): number {
  if (w < 480) return 0.8;
  if (w < 640) return 1.15;
  if (w < 768) return 1;
  if (w < 1024) return 0.99;
  if (w < 1280) return 1;
  return 0.8;
}

export function centerForWidth(w: number): [number, number] {
  if (w < 480) return [0, 25];
  if (w < 768) return [0, 28];
  return [0, 33];
}