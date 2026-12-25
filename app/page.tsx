"use client";

import { useState } from "react";
import { Shuffle } from "@phosphor-icons/react";
import { CityCard } from "@/components/city-card";
import { CityIndex } from "@/components/city-index";
import { Fridge } from "@/components/fridge";
import { StatsStrip } from "@/components/stats-strip";
import { WorldMap } from "@/components/world-map";
import { CITIES, cityKey, type City } from "@/lib/cities";

type View = "fridge" | "map" | "index";

const VIEWS: { id: View; label: string; short: string; blurb: string }[] = [
  {
    id: "fridge",
    label: "The fridge",
    short: "Fridge",
    blurb: "Everything, stuck on the door.",
  },
  { id: "map", label: "The map", short: "Map", blurb: "Where they all are." },
  {
    id: "index",
    label: "The index",
    short: "Index",
    blurb: "Find one, fast.",
  },
];

export default function HomePage() {
  const [view, setView] = useState<View>("fridge");
  const [selected, setSelected] = useState<City | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);

  const openCity = (c: City) => {
    setHighlight(null);
    setSelected(c);
  };

  const surpriseMe = () => {
    const pool = CITIES.flatMap((c) => c.restaurants.map((r) => ({ c, r })));
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setHighlight(pick.r.name);
    setSelected(pick.c);
  };

  const current = VIEWS.find((v) => v.id === view)!;

  return (
    <>
      <StatsStrip />

      {/* The one bar that follows you down the page */}
      <nav className="rule sticky top-0 z-30 -mx-5 mt-5 flex items-center justify-between gap-4 bg-surface/88 px-5 backdrop-blur-md md:-mx-9 md:px-9">
        <div className="flex min-w-0 items-end gap-5 md:gap-7">
          {VIEWS.map((v) => {
            const on = v.id === view;
            return (
              <button
                key={v.id}
                onClick={() => setView(v.id)}
                aria-current={on ? "page" : undefined}
                className={`label shrink-0 border-b-2 py-3.5 transition-colors ${
                  on
                    ? "border-accent text-ink"
                    : "border-transparent text-ink-faint hover:text-ink-dim"
                }`}
              >
                <span className="hidden sm:inline">{v.label}</span>
                <span className="sm:hidden">{v.short}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={surpriseMe}
          className="label my-2.5 inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-accent px-3.5 py-2.5 text-panel shadow-sm transition-transform active:scale-[0.97] dark:text-[#1a0d05]"
        >
          <Shuffle size={13} weight="bold" />
          <span className="hidden sm:inline">Pick my dinner</span>
          <span className="sm:hidden">Dinner</span>
        </button>
      </nav>

      <p className="mt-4 text-[13px] text-ink-dim">{current.blurb}</p>

      {view === "fridge" && (
        /* full-bleed: the room runs edge to edge, the fridge stands in it */
        <section className="relative left-1/2 mt-4 w-screen -translate-x-1/2">
          <div className="room px-4 pb-6 pt-5 md:px-8">
            <div className="mx-auto max-w-[1640px]">
              <Fridge onSelect={openCity} />
            </div>
          </div>
        </section>
      )}

      {view === "map" && (
        <section className="mt-4">
          <WorldMap
            cities={CITIES}
            selectedKey={selected ? cityKey(selected) : null}
            onSelect={openCity}
          />
          <p className="mt-3 text-[12px] text-ink-faint">
            Every magnet, dropped where it came from. Shaded countries have at
            least one.
          </p>
        </section>
      )}

      {view === "index" && (
        <section className="mt-4">
          <CityIndex onSelect={openCity} />
        </section>
      )}

      {selected && (
        <CityCard
          key={`${cityKey(selected)}-${highlight ?? "none"}`}
          city={selected}
          highlightRestaurant={highlight}
          onClose={() => {
            setSelected(null);
            setHighlight(null);
          }}
        />
      )}
    </>
  );
}
