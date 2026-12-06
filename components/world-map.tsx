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
/* trim the empty polar bands the projection leaves behind */
const TOP = 34;
const VIEW_H = 398;
const R = 8.5;
/* pins must not sit on top of each other, but must not lie about where
   they are either: push them apart, then leash them back to the city. */
const MIN_GAP = R * 2 + 2.5;
const LEASH = 17;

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

/** 96px centre-crop of the magnet art, so 52 pins cost ~80 KB, not 3.7 MB. */
const thumbSrc = (c: City) =>
  c.magnet.art.replace("/magnets/", "/magnets/thumb/");

/**
 * Spread overlapping pins apart with a few rounds of pairwise repulsion,
 * each one leashed to its true position so nothing drifts into the wrong
 * country. Deterministic — it runs on the server too.
 */
function declutter(pts: { x: number; y: number }[]) {
  const out = pts.map((p) => ({ ...p }));
  for (let pass = 0; pass < 120; pass++) {
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        let dx = out[j].x - out[i].x;
        let dy = out[j].y - out[i].y;
        let d = Math.hypot(dx, dy);
        if (d < 0.001) {
          // exactly coincident: nudge along a per-pair fixed angle
          const a = ((i * 7 + j * 13) % 360) * (Math.PI / 180);
          dx = Math.cos(a);
          dy = Math.sin(a);
          d = 1;
        }
        if (d >= MIN_GAP) continue;
        const push = ((MIN_GAP - d) / 2) * 0.55;
        const ux = (dx / d) * push;
        const uy = (dy / d) * push;
        out[i].x -= ux;
        out[i].y -= uy;
        out[j].x += ux;
        out[j].y += uy;
      }
    }
    for (let i = 0; i < out.length; i++) {
      const dx = out[i].x - pts[i].x;
      const dy = out[i].y - pts[i].y;
      const d = Math.hypot(dx, dy);
      if (d > LEASH) {
        out[i].x = pts[i].x + (dx / d) * LEASH;
        out[i].y = pts[i].y + (dy / d) * LEASH;
      }
    }
  }
  return out;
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

  const pins = useMemo(() => {
    const placed = cities
      .map((c) => {
        const pt = project(c.coordinates);
        return pt ? { city: c, x: pt[0], y: pt[1] } : null;
      })
      .filter((p): p is NonNullable<typeof p> => p !== null);
    const moved = declutter(placed.map(({ x, y }) => ({ x, y })));
    return placed.map((p, i) => ({
      city: p.city,
      /* where it is drawn */
      x: moved[i].x,
      y: moved[i].y,
      /* where it actually is */
      tx: p.x,
      ty: p.y,
    }));
  }, [cities, project]);

  /* The raised pin has to paint over its neighbours, and SVG has no
     z-index — so the active one is simply drawn last. */
  const ordered = useMemo(() => {
    const raised = (k: string) => (k === selectedKey ? 2 : k === hoverKey ? 1 : 0);
    return [...pins].sort(
      (a, b) => raised(cityKey(a.city)) - raised(cityKey(b.city))
    );
  }, [pins, hoverKey, selectedKey]);

  return (
    <figure className="paper overflow-hidden rounded-[18px]">
      <svg
        viewBox={`0 ${TOP} ${W} ${VIEW_H}`}
        className="block w-full"
        style={{ background: "var(--map-paper)" }}
        role="img"
        aria-label="World map with a souvenir magnet dropped on every city Derrick has been to"
      >
        <defs>
          <clipPath id="mm-pin" clipPathUnits="userSpaceOnUse">
            <circle cx={0} cy={0} r={R} />
          </clipPath>
          <filter id="mm-pin-shadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="1.4"
              stdDeviation="1.5"
              floodColor="#000"
              floodOpacity="0.4"
            />
          </filter>
        </defs>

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

        {ordered.map(({ city, x, y, tx, ty }) => {
          const key = cityKey(city);
          const active = key === selectedKey;
          const hovered = key === hoverKey;
          const s = active ? 1.65 : hovered ? 1.45 : 1;
          const label = city.city;

          const off = Math.hypot(x - tx, y - ty);

          return (
            <g
              key={key}
              transform={`translate(${x}, ${y})`}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`${city.city}, ${city.country}`}
              onMouseEnter={() => setHoverKey(key)}
              onMouseLeave={() => setHoverKey(null)}
              onFocus={() => setHoverKey(key)}
              onBlur={() => setHoverKey(null)}
              onClick={() => onSelect(city)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(city);
                }
              }}
            >
              {/* if the pin had to move, show where the city really is */}
              {off > 3 && (
                <g
                  pointerEvents="none"
                  stroke="var(--ink-faint)"
                  strokeWidth={0.6}
                  opacity={0.65}
                >
                  <line x1={0} y1={0} x2={tx - x} y2={ty - y} />
                  <circle
                    cx={tx - x}
                    cy={ty - y}
                    r={1.3}
                    fill="var(--ink-faint)"
                    stroke="none"
                  />
                </g>
              )}

              {active && (
                <circle className="pin-pulse" r={R + 2} fill="var(--accent)" />
              )}

              <g
                transform={`scale(${s})`}
                style={{ transition: "transform .18s cubic-bezier(.16,1,.3,1)" }}
                filter="url(#mm-pin-shadow)"
              >
                {/* the magnet itself, cropped to a disc */}
                <circle r={R} fill="var(--map-land)" />
                <image
                  href={thumbSrc(city)}
                  x={-R}
                  y={-R}
                  width={R * 2}
                  height={R * 2}
                  clipPath="url(#mm-pin)"
                  preserveAspectRatio="xMidYMid slice"
                />
                {/* white moulded rim, like the real thing */}
                <circle
                  r={R - 0.5}
                  fill="none"
                  stroke="#fbf8f2"
                  strokeWidth={1.6}
                />
                <circle
                  r={R + 0.3}
                  fill="none"
                  stroke="rgba(0,0,0,.35)"
                  strokeWidth={0.7}
                />
                {city.home && (
                  <circle
                    r={R + 2.6}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth={1.3}
                  />
                )}
              </g>

              {(hovered || active) && (
                <g pointerEvents="none" transform={`translate(0, ${-R * s - 9})`}>
                  <rect
                    x={-label.length * 3.3 - 7}
                    y={-13}
                    width={label.length * 6.6 + 14}
                    height={16}
                    rx={3}
                    fill="var(--ink)"
                  />
                  <text
                    y={-1.5}
                    textAnchor="middle"
                    fontSize={10}
                    fontWeight={600}
                    letterSpacing={0.2}
                    fill="var(--panel)"
                    fontFamily="var(--font-sans)"
                  >
                    {label}
                  </text>
                </g>
              )}

              {/* generous invisible tap target for phones */}
              <circle r={16} fill="transparent" />
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
