"use client";

import {
  Annotation,
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { geoCentroid } from "d3-geo";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { MapCountry } from "./world-map.types";
import {
  buildMapLookup,
  geoUrl,
  getGeoName,
  getISO3Safe,
  LABEL_OFFSETS,
  norm,
} from "./world-map.utils";

type GeoItem = {
  geo: any;
  rsmKey: string;
  iso3: string;
  name: string;
  nameKey: string;
  inList: boolean;
  centroid: [number, number];
};

function CountryShape({
  geo,
  fill,
  onClick,
}: {
  geo: GeoItem;
  fill: string;
  onClick: () => void;
}) {
  return (
    <Geography
      geography={geo.geo}
      onClick={onClick}
      style={{
        default: { fill },
        hover: { fill: geo.inList ? "#2563eb" : fill },
        pressed: { fill: "#2563eb" },
      }}
    />
  );
}

function CountryMarker({
  geo,
  country,
  selected,
  onClick,
}: {
  geo: GeoItem;
  country: MapCountry;
  selected: boolean;
  onClick: () => void;
}) {
  const off = LABEL_OFFSETS[geo.iso3] || { short: undefined };
  const labelText = off.short || geo.name;

  const badgeWidth = 140;
  const badgeHeight = 44;
  const rectX = -badgeWidth / 2;
  const rectY = -badgeHeight - 6;

  const truncate = (s: string, n = 22) =>
    s.length > n ? `${s.slice(0, n - 1)}…` : s;

  return (
    <Marker coordinates={geo.centroid}>
      <g
        onClick={onClick}
        style={{
          cursor: "pointer",
          transform: selected ? "scale(1.12)" : "scale(1)",
          transition: "all 150ms ease",
          WebkitTapHighlightColor: "transparent",
          pointerEvents: "all",
        }}
      >
        <circle r={3.5} fill="#2563eb" />

        <g transform={`translate(0, ${-12 - (selected ? 6 : 0)})`}>
          <rect
            x={rectX}
            y={rectY}
            width={badgeWidth}
            height={badgeHeight}
            rx={8}
            ry={8}
            fill="#ffffff"
            stroke={selected ? "#1e40af" : "#2563eb"}
            strokeWidth={selected ? 1.6 : 1.2}
            style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.12))" }}
          />

          <text
            x={0}
            y={rectY + 16}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={700}
            fill="#111827"
            style={{ userSelect: "none", pointerEvents: "none" }}
          >
            {truncate(labelText, 24)}
          </text>

          <text
            x={0}
            y={rectY + 32}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill="#2563eb"
            style={{ userSelect: "none", pointerEvents: "none" }}
          >
            {country.count} {country.count === 1 ? "College" : "Colleges"}
          </text>

          <rect
            x={rectX + 4}
            y={rectY + 4}
            width={24}
            height={18}
            rx={3}
            ry={4}
            fill="#fff"
            stroke="#2563eb"
            strokeWidth={0.8}
          />

          {country.flag ? (
            <image
              href={country.flag}
              x={rectX + 6}
              y={rectY + 6}
              width={20}
              height={14}
              preserveAspectRatio="xMidYMid meet"
            />
          ) : null}
        </g>
      </g>
    </Marker>
  );
}

export default function WorldMapRenderer({
  countries,
  zoom,
  center,
  selectedIso3,
  onZoomChange,
  onCenterChange,
  onSelectIso3,
}: {
  countries: MapCountry[];
  zoom: number;
  center: [number, number];
  selectedIso3: string | null;
  onZoomChange: (value: number | ((prev: number) => number)) => void;
  onCenterChange: (value: [number, number]) => void;
  onSelectIso3: (iso3: string | null) => void;
  width: number;
}) {
  const router = useRouter();

  const lookup = useMemo(() => buildMapLookup(countries), [countries]);

  const geoItems = useMemo<GeoItem[]>(() => {
    return [];
  }, []);

  const translateExtent = useMemo<[[number, number], [number, number]]>(
    () => [[-900, -520], [900, 520]],
    []
  );

  const filterZoomEvent = (e: any) => {
    if (e?.type === "wheel") return false;

    if ("pointerType" in e) {
      const isMouse = e.pointerType === "mouse";
      if (isMouse) return true;

      const touchesLen =
        e.nativeEvent?.touches?.length ??
        e.targetTouches?.length ??
        e.touches?.length ??
        0;

      return touchesLen >= 2;
    }

    if ("touches" in e) return (e.touches?.length ?? 0) >= 2;

    return true;
  };

  const handleCountryRoute = (country: MapCountry) => {
    router.push(`/study-abroad/${country.slug}`);
  };

  return (
    <div className="flex h-full w-full items-center justify-center py-6">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 170 }}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        style={{
          width: "100%",
          backgroundColor: "transparent",
          touchAction: "pan-y pinch-zoom",
        }}
      >
        <ZoomableGroup
          center={center}
          zoom={zoom}
          minZoom={0.85}
          maxZoom={8}
          translateExtent={translateExtent}
          filterZoomEvent={filterZoomEvent}
          onMoveEnd={({ coordinates, zoom }) => {
            onCenterChange(coordinates as [number, number]);
            onZoomChange(zoom);
          }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) => {
              const items: GeoItem[] = geographies.map((geo) => {
                const p = geo.properties as any;
                const iso3 = getISO3Safe(p, geo) || "";
                const name = getGeoName(p);
                const nameKey = norm(name);
                const inList =
                  lookup.nameSet.has(nameKey) || (iso3 ? lookup.isoSet.has(iso3) : false);

                return {
                  geo,
                  rsmKey: geo.rsmKey,
                  iso3,
                  name,
                  nameKey,
                  inList,
                  centroid: geoCentroid(geo) as [number, number],
                };
              });

              const shapes = items.map((g) => {
                const selected = selectedIso3 === g.iso3;
                const fill = selected ? "#2563eb" : "#f97316";
                const country = lookup.byIso3[g.iso3] || lookup.byNameKey[g.nameKey];

                return (
                  <CountryShape
                    key={g.rsmKey}
                    geo={g}
                    fill={fill}
                    onClick={() => {
                      if (!country) return;
                      onSelectIso3(g.iso3);
                      handleCountryRoute(country);
                    }}
                  />
                );
              });

              const markers = items
                .filter((g) => g.inList)
                .map((g) => {
                  const country = lookup.byIso3[g.iso3] || lookup.byNameKey[g.nameKey];
                  if (!country) return null;

                  return (
                    <CountryMarker
                      key={`marker-${g.rsmKey}`}
                      geo={g}
                      country={country}
                      selected={selectedIso3 === g.iso3}
                      onClick={() => {
                        onSelectIso3(g.iso3);
                        handleCountryRoute(country);
                      }}
                    />
                  );
                });

              const selected = selectedIso3
                ? items.find((g) => g.iso3 === selectedIso3)
                : null;

              const selectedCountry = selected
                ? lookup.byIso3[selected.iso3] || lookup.byNameKey[selected.nameKey]
                : null;

              return (
                <>
                  {shapes}
                  {markers}

                  {selected && selectedCountry ? (
                    <Annotation
                      key={`selected-${selected.rsmKey}`}
                      subject={selected.centroid}
                      dx={(LABEL_OFFSETS[selected.iso3] || { dx: 0 }).dx}
                      dy={(LABEL_OFFSETS[selected.iso3] || { dy: 0 }).dy}
                      connectorProps={{
                        stroke: "#2563eb",
                        strokeWidth: 1,
                        strokeOpacity: 0.8,
                        pointerEvents: "none",
                      }}
                    >
                      <g
                        transform={`translate(${
                          (LABEL_OFFSETS[selected.iso3] || { dx: 0 }).dx
                        }, ${
                          ((LABEL_OFFSETS[selected.iso3] || { dy: 0 }).dy || 0) - 20
                        })`}
                        onClick={() => handleCountryRoute(selectedCountry)}
                        style={{ cursor: "pointer", transition: "all 0.2s ease-in-out" }}
                      >
                        <rect
                          x={-65}
                          y={-46}
                          width={135}
                          height={65}
                          rx={10}
                          ry={10}
                          fill="#ffffff"
                          stroke="#2563eb"
                          strokeWidth={1.2}
                          style={{ filter: "drop-shadow(0 0 6px rgba(0,0,0,0.15))" }}
                        />
                        <text
                          textAnchor="middle"
                          fontSize={13.5}
                          fontWeight={700}
                          fill="#111827"
                          y={-20}
                          style={{ userSelect: "none", pointerEvents: "none" }}
                        >
                          {(LABEL_OFFSETS[selected.iso3]?.short || selected.name) as string}
                        </text>
                        <text
                          textAnchor="middle"
                          fontSize={11.5}
                          fontWeight={600}
                          fill="#2563eb"
                          y={-4}
                          style={{ userSelect: "none", pointerEvents: "none" }}
                        >
                          {selectedCountry.count}{" "}
                          {selectedCountry.count === 1 ? "College" : "Colleges"} Available
                        </text>
                        <text
                          textAnchor="middle"
                          fontSize={10.5}
                          fontWeight={600}
                          fill="#2563eb"
                          y={12}
                          style={{ userSelect: "none", pointerEvents: "none" }}
                        >
                          Click to Explore →
                        </text>
                      </g>
                    </Annotation>
                  ) : null}
                </>
              );
            }}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
}