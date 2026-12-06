import { STATS } from "@/lib/cities";

/**
 * The counters, as one typographic rule instead of four dashboard tiles.
 * Figures in mono so the columns line up; labels small and quiet.
 */
export function StatsStrip() {
  const items: { value: string; label: string }[] = [
    { value: `${STATS.cities}`, label: "cities" },
    { value: `${STATS.countries}`, label: "countries" },
    { value: `${STATS.restaurants}`, label: "restaurants" },
    { value: STATS.latest.city, label: `latest · ${STATS.latest.year}` },
  ];

  return (
    <dl className="flex flex-wrap items-baseline gap-x-7 gap-y-2 md:gap-x-10">
      {items.map(({ value, label }) => (
        <div key={label} className="flex items-baseline gap-2">
          <dt className="sr-only">{label}</dt>
          <dd className="fig text-[19px] font-medium leading-none tracking-tight text-ink">
            {value}
          </dd>
          <span aria-hidden className="label text-ink-faint">
            {label}
          </span>
        </div>
      ))}
    </dl>
  );
}
