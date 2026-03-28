export type AbroadItem = {
  id: number;
  title: string;
  slug: string;
  country_flag?: {
    url: string;
    width?: number;
    height?: number;
  };
  abroad_universities?: {
    count?: number;
  };
};

export type MapCountry = {
  id: number;
  title: string;
  slug: string;
  nameKey: string;
  iso3: string;
  count: number;
  flag: string;
};

export type MapCountryLookup = {
  byIso3: Record<string, MapCountry>;
  byNameKey: Record<string, MapCountry>;
  isoSet: Set<string>;
  nameSet: Set<string>;
};