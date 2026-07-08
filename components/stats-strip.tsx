"use client";

import {
  AirplaneTilt,
  ForkKnife,
  GlobeHemisphereWest,
  MapPin,
} from "@phosphor-icons/react";
import { STATS } from "@/lib/cities";
import type { Icon } from "@phosphor-icons/react";

export function StatsStrip() {
  const items: { icon: Icon; value: string; label: string }[] = [
    { icon: MapPin, value: `${STATS.cities}`, label: "cities pinned" },
    { icon: GlobeHemisphereWest, value: `${STATS.countries}`, label: "countries" },
    { icon: ForkKnife, value: `${STATS.restaurants}`, label: "restaurants" },
    {
      icon: AirplaneTilt,
      value: STATS.latest.city,
      label: `latest · ${STATS.latest.year}`,
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ icon: IconComp, value, label }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-2xl border border-edge bg-panel p-3.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent">
            <IconComp size={18} weight="bold" />
          </span>
          <div className="min-w-0">
            <div className="truncate font-mono text-lg font-semibold tracking-tight text-ink">
              {value}
            </div>
            <div className="truncate text-xs text-ink-dim">{label}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
