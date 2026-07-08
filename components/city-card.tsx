"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CalendarBlank,
  ForkKnife,
  House,
  MapPin,
  Quotes,
  Shuffle,
  X,
} from "@phosphor-icons/react";
import type { City } from "@/lib/cities";

export function CityCard({
  city,
  highlightRestaurant,
  onClose,
}: {
  city: City;
  highlightRestaurant?: string | null;
  onClose: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(highlightRestaurant ?? null);

  const shuffleHere = () => {
    const others = city.restaurants.filter((r) => r.name !== picked);
    const pool = others.length > 0 ? others : city.restaurants;
    setPicked(pool[Math.floor(Math.random() * pool.length)].name);
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${city.city} details`}
    >
      <article
        className="animate-card-in max-h-[86dvh] w-full overflow-y-auto rounded-t-2xl border border-edge bg-panel shadow-2xl shadow-black/30 sm:max-w-md sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Photo header with the magnet stuck on top */}
        <div className="relative">
          <div className="relative h-40 w-full sm:h-48">
            <Image
              src={city.photo}
              alt={`${city.city} placeholder photo`}
              fill
              sizes="(max-width: 640px) 100vw, 448px"
              className="rounded-t-2xl object-cover"
              priority
            />
            <div className="absolute inset-0 rounded-t-2xl bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/65"
          >
            <X size={15} weight="bold" />
          </button>
          <div
            className="absolute -bottom-7 left-4 flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border border-edge bg-panel text-4xl shadow-lg shadow-black/25"
            title={city.magnet.description}
          >
            {city.magnet.emoji}
          </div>
          <div className="absolute bottom-2.5 left-24 right-4 text-white">
            <h2 className="text-lg font-semibold leading-tight">{city.city}</h2>
          </div>
        </div>

        <div className="px-4 pb-5 pt-9">
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-dim">
            <span className="inline-flex items-center gap-1">
              <MapPin size={13} weight="bold" className="text-accent" />
              {city.country}
            </span>
            {city.home ? (
              <span className="inline-flex items-center gap-1 font-semibold text-accent">
                <House size={13} weight="bold" />
                Home base
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <CalendarBlank size={13} weight="bold" className="text-accent" />
                {city.year}
              </span>
            )}
          </div>

          <p className="mt-2 text-xs text-ink-faint">
            Magnet: {city.magnet.description}
          </p>

          {/* Restaurants */}
          <div className="mt-4 flex items-center justify-between">
            <h3 className="text-xs font-medium uppercase tracking-wide text-ink-faint">
              Eat here · {city.restaurants.length}
            </h3>
            <button
              onClick={shuffleHere}
              className="inline-flex items-center gap-1 rounded-full border border-edge px-2.5 py-1 text-[11px] font-medium text-ink-dim transition-colors hover:border-accent/50 hover:text-accent active:scale-[0.96]"
            >
              <Shuffle size={12} weight="bold" />
              Shuffle
            </button>
          </div>
          <ul className="mt-2 space-y-2.5">
            {city.restaurants.map((r) => {
              const highlighted = picked === r.name;
              return (
                <li
                  key={r.name}
                  className={`rounded-xl border p-3 transition-colors ${
                    highlighted
                      ? "border-accent bg-accent/10"
                      : "border-edge bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ForkKnife size={15} weight="bold" className="shrink-0 text-accent" />
                    <span className="text-sm font-semibold text-ink">{r.name}</span>
                    {highlighted && (
                      <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-surface">
                        tonight&apos;s pick
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-ink">
                    Order the <span className="font-medium">{r.dish}</span>
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-dim">{r.why}</p>
                </li>
              );
            })}
          </ul>

          {/* Memory note */}
          {city.note && (
            <div className="mt-4 flex gap-2 rounded-xl border border-edge bg-surface p-3">
              <Quotes size={16} weight="fill" className="shrink-0 text-accent" />
              <p className="text-xs leading-relaxed text-ink-dim">
                {city.note.replace(/^PLACEHOLDER\s*—\s*/, "")}
              </p>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
