"use client";

import { useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";
import { VISITED_MAP_COUNTRIES, cityKey, type City } from "@/lib/cities";

const W = 960;
const H = 500;

interface CountryProps {
  name: string;
}

type WorldTopology = Topology<{ countries: GeometryCollection<CountryProps> }>;

/** Country outlines and the projection are static; compute them once. */
function buildMap() {
  const topo = worldData as unknown as WorldTopology;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<
    Geometry,
    CountryProps
  >;
  const countries = fc.features.filter(
    (f) => f.properties?.name !== "Antarctica"
  );
  const projection = geoNaturalEarth1().fitExtent(
    [
      [6, 6],
      [W - 6, H - 6],
    ],
    { type: "FeatureCollection", features: countries }
  );
  const path = geoPath(projection);
  return {
    countries: countries.map((f) => ({
      name: f.properties?.name ?? "",
      d: path(f) ?? "",
    })),
    project: (lonLat: [number, number]) => projection(lonLat),
  };
}

let cached: ReturnType<typeof buildMap> | null = null;
function getMap() {
  if (!cached) cached = buildMap();
  return cached;
}

export function WorldMap({
  cities,
  selectedKey,
  onSelect,
}: {
  cities: City[];
  selectedKey: string | null;
  onSelect: (c: City) => void;
}) {
  const [hoverKey, setHoverKey] = useState<string | null>(null);
  const { countries, project } = useMemo(getMap, []);

  const pins = useMemo(
    () =>
      cities
        .map((c) => {
          const pt = project(c.coordinates);
          return pt ? { city: c, x: pt[0], y: pt[1] } : null;
        })
        .filter((p): p is NonNullable<typeof p> => p !== null),
    [cities, project]
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-edge bg-panel">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full"
        role="img"
        aria-label="World map with a pin for every city that has a magnet"
      >
        {countries.map((c) => (
          <path
            key={c.name}
            d={c.d}
            fill={
              VISITED_MAP_COUNTRIES.has(c.name)
                ? "var(--map-visited)"
                : "var(--map-land)"
            }
            stroke="var(--map-stroke)"
            strokeWidth={0.6}
          />
        ))}

        {pins.map(({ city, x, y }) => {
          const key = cityKey(city);
          const active = key === selectedKey;
          const hovered = key === hoverKey;
          const r = active ? 7 : hovered ? 6.5 : 4.5;
          return (
            <g
              key={key}
              transform={`translate(${x}, ${y})`}
              className="cursor-pointer"
              onMouseEnter={() => setHoverKey(key)}
              onMouseLeave={() => setHoverKey(null)}
              onClick={() => onSelect(city)}
            >
              {active && (
                <circle className="pin-pulse" r={8} fill="var(--accent)" />
              )}
              {city.home && (
                <circle
                  r={r + 3.5}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={1.25}
                  opacity={0.9}
                />
              )}
              <circle
                r={r}
                fill="var(--accent)"
                stroke="var(--panel)"
                strokeWidth={1.75}
                style={{ transition: "r 0.15s ease" }}
              />
              {(hovered || active) && (
                <g pointerEvents="none">
                  <rect
                    x={-city.city.length * 3.6 - 7}
                    y={-26}
                    width={city.city.length * 7.2 + 14}
                    height={17}
                    rx={8.5}
                    fill="var(--panel)"
                    stroke="var(--edge-strong)"
                    strokeWidth={0.75}
                  />
                  <text
                    y={-13.5}
                    textAnchor="middle"
                    fontSize={10.5}
                    fontWeight={600}
                    fill="var(--ink)"
                    fontFamily="var(--font-sans)"
                  >
                    {city.city}
                  </text>
                </g>
              )}
              {/* generous invisible tap target for phones */}
              <circle r={15} fill="transparent" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
