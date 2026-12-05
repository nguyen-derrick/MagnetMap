"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MapTrifold, Shuffle, SquaresFour, Wind } from "@phosphor-icons/react";
import { CityCard } from "@/components/city-card";
import { Fridge } from "@/components/fridge";
import { StatsStrip } from "@/components/stats-strip";
import { WorldMap } from "@/components/world-map";
import {
  ALL_COUNTRIES,
  ALL_YEARS,
  CITIES,
  CITIES_NEWEST_FIRST,
  cityKey,
  type City,
} from "@/lib/cities";

type View = "fridge" | "map" | "list";

export default function HomePage() {
  const [view, setView] = useState<View>("fridge");
  const [selected, setSelected] = useState<City | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [country, setCountry] = useState<string>("all");
  const [year, setYear] = useState<string>("all");

  const filtered = useMemo(
    () =>
      CITIES_NEWEST_FIRST.filter(
        (c) =>
          (country === "all" || c.country === country) &&
          (year === "all" || c.year === Number(year))
      ),
    [country, year]
  );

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

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-ink">
            Every magnet on the fridge
          </h1>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-dim">
            One magnet per city, stuck to the fridge. Drag them around, then
            tap one for the restaurant you should eat at.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={surpriseMe}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-surface transition-transform active:scale-[0.97]"
          >
            <Shuffle size={14} weight="bold" />
            Pick my dinner
          </button>
          <div className="flex overflow-hidden rounded-xl border border-edge">
            <ViewButton
              active={view === "fridge"}
              onClick={() => setView("fridge")}
              label="Fridge"
            >
              <Wind size={15} weight="bold" />
            </ViewButton>
            <ViewButton
              active={view === "map"}
              onClick={() => setView("map")}
              label="Map"
            >
              <MapTrifold size={15} weight="bold" />
            </ViewButton>
            <ViewButton
              active={view === "list"}
              onClick={() => setView("list")}
              label="List"
            >
              <SquaresFour size={15} weight="bold" />
            </ViewButton>
          </div>
        </div>
      </div>

      <StatsStrip />

      {view === "fridge" ? (
        <div className="relative left-1/2 w-screen max-w-[1640px] -translate-x-1/2 px-4 md:px-6">
          <Fridge onSelect={openCity} />
        </div>
      ) : view === "map" ? (
        <>
          <WorldMap
            cities={CITIES}
            selectedKey={selected ? cityKey(selected) : null}
            onSelect={openCity}
          />
          <p className="text-center text-xs text-ink-faint">
            Tap a pin. Shaded countries have at least one magnet.
          </p>
        </>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label="Filter by country"
              className="rounded-xl border border-edge bg-panel px-3 py-2 text-xs text-ink outline-none focus-visible:border-accent"
            >
              <option value="all">All countries</option>
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              aria-label="Filter by year"
              className="rounded-xl border border-edge bg-panel px-3 py-2 text-xs text-ink outline-none focus-visible:border-accent"
            >
              <option value="all">All years</option>
              {ALL_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <span className="ml-auto text-xs text-ink-faint">
              {filtered.length} {filtered.length === 1 ? "city" : "cities"} · newest first
            </span>
          </div>

          {/* City grid */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-edge bg-panel py-16 text-center text-sm text-ink-faint">
              No magnets match those filters yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((c) => (
                <button
                  key={cityKey(c)}
                  onClick={() => openCity(c)}
                  className="group overflow-hidden rounded-2xl border border-edge bg-panel text-left transition-all hover:-translate-y-0.5 hover:border-edge-strong hover:shadow-lg hover:shadow-black/10 active:scale-[0.99]"
                >
                  <div className="relative">
                    <div className="relative h-36 w-full">
                      <Image
                        src={c.photo}
                        alt={`${c.city} placeholder photo`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute -bottom-5 left-3.5 flex h-12 w-12 -rotate-6 items-center justify-center rounded-xl border border-edge bg-panel text-2xl shadow-md shadow-black/20 transition-transform group-hover:-rotate-3">
                      {c.magnet.emoji}
                    </span>
                  </div>
                  <div className="px-4 pb-4 pt-7">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-ink">{c.city}</h3>
                      {c.home ? (
                        <span className="rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-semibold text-accent">
                          Home
                        </span>
                      ) : (
                        <span className="font-mono text-xs text-ink-faint">{c.year}</span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-ink-dim">
                      {c.country} · {c.restaurants.length}{" "}
                      {c.restaurants.length === 1 ? "rec" : "recs"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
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
    </div>
  );
}

function ViewButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors ${
        active ? "bg-edge text-ink" : "text-ink-dim hover:text-ink"
      }`}
    >
      {children}
      {label}
    </button>
  );
}
