"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { House } from "@phosphor-icons/react";
import {
  ALL_COUNTRIES,
  ALL_YEARS,
  CITIES_NEWEST_FIRST,
  cityKey,
  type City,
} from "@/lib/cities";

type Sort = "recent" | "az" | "country";

const thumbSrc = (c: City) =>
  c.magnet.art.replace("/magnets/", "/magnets/thumb/");

/**
 * The index at the back of the guidebook. The fridge is for browsing,
 * this is for finding — so it stays dense, sorted and filterable, and
 * shows the things the fridge can't: year, country, what to order.
 */
export function CityIndex({ onSelect }: { onSelect: (c: City) => void }) {
  const [country, setCountry] = useState("all");
  const [year, setYear] = useState("all");
  const [sort, setSort] = useState<Sort>("recent");

  const rows = useMemo(() => {
    const filtered = CITIES_NEWEST_FIRST.filter(
      (c) =>
        (country === "all" || c.country === country) &&
        (year === "all" || c.year === Number(year))
    );
    if (sort === "az")
      return [...filtered].sort((a, b) => a.city.localeCompare(b.city));
    if (sort === "country")
      return [...filtered].sort(
        (a, b) =>
          a.country.localeCompare(b.country) || a.city.localeCompare(b.city)
      );
    return filtered;
  }, [country, year, sort]);

  return (
    <section>
      {/* Filters, set as a caption line rather than a toolbar */}
      <div className="rule flex flex-wrap items-center gap-x-5 gap-y-3 py-3">
        <Picker
          label="Country"
          value={country}
          onChange={setCountry}
          options={[
            { value: "all", label: "Everywhere" },
            ...ALL_COUNTRIES.map((c) => ({ value: c, label: c })),
          ]}
        />
        <Picker
          label="Year"
          value={year}
          onChange={setYear}
          options={[
            { value: "all", label: "Any year" },
            ...ALL_YEARS.map((y) => ({ value: String(y), label: String(y) })),
          ]}
        />
        <Picker
          label="Sort"
          value={sort}
          onChange={(v) => setSort(v as Sort)}
          options={[
            { value: "recent", label: "Most recent" },
            { value: "az", label: "A–Z" },
            { value: "country", label: "By country" },
          ]}
        />
        <span className="fig ml-auto text-[12px] text-ink-faint">
          {String(rows.length).padStart(2, "0")} of{" "}
          {String(CITIES_NEWEST_FIRST.length).padStart(2, "0")}
        </span>
      </div>

      {rows.length === 0 ? (
        <p className="rule py-20 text-center text-sm text-ink-faint">
          Nothing on the fridge matches that.
        </p>
      ) : (
        <ol className="lg:columns-2 lg:gap-x-12">
          {rows.map((c, i) => (
            <li key={cityKey(c)} className="rule break-inside-avoid">
              <button
                onClick={() => onSelect(c)}
                className="group flex w-full items-center gap-4 py-3 text-left transition-colors hover:bg-panel/70"
              >
                <span className="fig w-6 shrink-0 text-[11px] text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105">
                  <Image
                    src={thumbSrc(c)}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-inset ring-panel/90" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="display truncate text-[17px] leading-tight text-ink">
                      {c.city}
                    </span>
                    {c.home && (
                      <House
                        size={12}
                        weight="fill"
                        className="shrink-0 text-accent"
                        aria-label="Home base"
                      />
                    )}
                  </span>
                  <span className="mt-0.5 block truncate text-[12px] text-ink-dim">
                    {c.country} ·{" "}
                    <span className="text-ink-faint">
                      {c.restaurants[0]?.name}
                    </span>
                  </span>
                </span>

                <span className="flex shrink-0 items-baseline gap-3">
                  <span className="fig text-[12px] text-ink-faint">
                    {c.restaurants.length} rec
                    {c.restaurants.length === 1 ? "" : "s"}
                  </span>
                  <span className="fig w-10 text-right text-[12px] text-ink-dim">
                    {c.home ? "home" : `\u2019${String(c.year).slice(2)}`}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Picker({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="label text-ink-faint">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer border-b border-edge-strong bg-transparent py-1 pr-1 text-[13px] text-ink outline-none transition-colors hover:border-accent focus-visible:border-accent"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
