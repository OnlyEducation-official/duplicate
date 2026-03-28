"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapCountry } from "./world-map.types";
import { centerForWidth, zoomForWidth } from "./world-map.utils";
import WorldMapRenderer from "./WorldMapRenderer";

export function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frameId: number | null = null;

    const updateWidth = (nextWidth: number) => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      frameId = requestAnimationFrame(() => {
        setWidth((prev) => (prev !== nextWidth ? nextWidth : prev));
      });
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      updateWidth(entry.contentRect.width);
    });

    observer.observe(el);

    updateWidth(el.offsetWidth);

    return () => {
      observer.disconnect();

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return { ref, width };
}

export default function WorldMap({
  countries,
}: {
  countries: MapCountry[];
}) {
  const { ref, width } = useElementWidth<HTMLDivElement>();

  const initialView = useMemo(() => {
    const safeWidth = width || 1024;
    return {
      zoom: zoomForWidth(safeWidth),
      center: centerForWidth(safeWidth),
    };
  }, [width]);

  const [zoom, setZoom] = useState(initialView.zoom);
  const [center, setCenter] = useState<[number, number]>(initialView.center);
  const [selectedIso3, setSelectedIso3] = useState<string | null>(null);

  useEffect(() => {
    setZoom(initialView.zoom);
    setCenter(initialView.center);
  }, [initialView]);

  return (
    <div ref={ref} className="h-full w-full">
      <WorldMapRenderer
        countries={countries}
        zoom={zoom}
        center={center}
        selectedIso3={selectedIso3}
        onZoomChange={setZoom}
        onCenterChange={setCenter}
        onSelectIso3={setSelectedIso3}
        width={width}
      />

      <div className="mt-2 hidden gap-2 md:flex">
        <button
          onClick={() => setZoom((z) => Math.min(8, z * 1.2))}
          className="rounded border px-3 py-1"
        >
          +
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(0.85, z / 1.2))}
          className="rounded border px-3 py-1"
        >
          −
        </button>
        <button
          onClick={() => {
            const safeWidth = width || 1024;
            setCenter(centerForWidth(safeWidth));
            setZoom(zoomForWidth(safeWidth));
            setSelectedIso3(null);
          }}
          className="rounded border px-3 py-1"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
