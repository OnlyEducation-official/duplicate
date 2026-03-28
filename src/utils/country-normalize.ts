// utils/country-normalize.ts
export const NAME_ALIASES: Record<string, string> = {
  usa: "United States of America",
  unitedstates: "United States of America",
  uk: "United Kingdom",
  uae: "United Arab Emirates",
  southkorea: "Republic of Korea",
  northkorea: "Dem. Rep. Korea",
  russia: "Russian Federation",
  vietnam: "Viet Nam",
  tanzania: "Tanzania",
  drc: "Democratic Republic of the Congo",
  congo: "Republic of the Congo",
  syria: "Syrian Arab Republic",
  iran: "Iran",
  bolivia: "Bolivia",
  venezuela: "Venezuela",
  laos: "Lao PDR",
  czech: "Czechia",
  // add more as needed
};

export const CODE_ALIASES: Record<string, string> = {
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
  // add more as needed
};

export function norm(s?: string) {
  return (s || "").toLowerCase().replace(/[^a-z]/g, "");
}

// Turn *anything* (title/slug/alias/code) into { name?, code? }
export function resolveCountry(input: string) {
  const n = norm(input);
  // Guess code directly if user passed a code
  const maybeCode = input.toUpperCase();
  const code =
    CODE_ALIASES[n] ||
    (/^[A-Z]{3}$/.test(maybeCode) ? maybeCode : undefined);

  const name = NAME_ALIASES[n] || undefined;

  return { name, code };
}
