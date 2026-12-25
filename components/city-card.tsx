"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { House, Shuffle, X } from "@phosphor-icons/react";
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
  const [picked, setPicked] = useState<string | null>(
    highlightRestaurant ?? null
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const shuffleHere = () => {
    const others = city.restaurants.filter((r) => r.name !== picked);
    const pool = others.length > 0 ? others : city.restaurants;
    setPicked(pool[Math.floor(Math.random() * pool.length)].name);
  };

  const note = city.note?.replace(/^PLACEHOLDER\s*—\s*/, "");

  return (
    <div
      className="animate-scrim-in fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-[3px] sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${city.city} details`}
    >
      <article
        className="animate-card-in paper max-h-[88dvh] w-full overflow-y-auto rounded-t-[20px] sm:max-w-[26rem] sm:rounded-[20px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* The city, with its magnet stuck on top of the photo */}
        <header className="relative">
          <div className="relative h-32 w-full overflow-hidden rounded-t-[19px] sm:h-36">
            <Image
              src={city.photo}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 416px"
              className="scale-105 object-cover opacity-90 blur-[1px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-panel" />
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/70"
          >
            <X size={14} weight="bold" />
          </button>

          <div className="relative -mt-14 flex items-end gap-4 px-5">
            <span
              className="relative block h-[88px] w-[88px] shrink-0 -rotate-3 overflow-hidden rounded-[6px] bg-panel p-[5px] shadow-[0_14px_26px_-10px_rgba(0,0,0,.65)] ring-1 ring-black/20"
              title={city.magnet.description}
            >
              <Image
                src={city.magnet.art}
                alt={`${city.city} fridge magnet`}
                width={176}
                height={176}
                className="h-full w-full rounded-[3px] object-cover"
              />
            </span>
            <div className="min-w-0 pb-1">
              <h2 className="display truncate text-[27px] leading-none text-ink">
                {city.city}
              </h2>
              <p className="label mt-2 flex items-center gap-2 text-ink-faint">
                <span className="truncate">{city.country}</span>
                <span aria-hidden className="text-edge-strong">
                  /
                </span>
                {city.home ? (
                  <span className="inline-flex items-center gap-1 text-accent">
                    <House size={11} weight="fill" />
                    Home
                  </span>
                ) : (
                  <span className="fig normal-case tracking-normal">
                    {city.year}
                  </span>
                )}
              </p>
            </div>
          </div>
        </header>

        <div className="px-5 pb-6 pt-5">
          <p className="text-[13px] italic leading-relaxed text-ink-dim">
            {city.magnet.description}
          </p>

          {/* Where to eat */}
          <div className="rule mt-5 flex items-baseline justify-between pt-4">
            <h3 className="label text-ink-faint">
              Eat here
              <span className="fig ml-2 normal-case tracking-normal text-edge-strong">
                {String(city.restaurants.length).padStart(2, "0")}
              </span>
            </h3>
            <button
              onClick={shuffleHere}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-dim transition-colors hover:text-accent"
            >
              <Shuffle size={12} weight="bold" />
              Pick one for me
            </button>
          </div>

          <ol className="mt-1">
            {city.restaurants.map((r, i) => {
              const on = picked === r.name;
              return (
                <li
                  key={r.name}
                  className={`rule flex gap-3 py-3 transition-colors ${
                    on ? "-mx-3 rounded-lg border-t-transparent bg-accent/10 px-3" : ""
                  }`}
                >
                  <span
                    className={`fig pt-0.5 text-[11px] ${
                      on ? "text-accent" : "text-ink-faint"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h4 className="display text-[16px] leading-tight text-ink">
                        {r.name}
                      </h4>
                      {on && (
                        <span className="label text-[9px] text-accent">
                          tonight
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-ink">
                      Order the{" "}
                      <span className="font-semibold">{r.dish}</span>
                    </p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-ink-dim">
                      {r.why}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {note && (
            <blockquote className="relative mt-5 border-l-2 border-accent/50 pl-4">
              <p className="display text-[14px] italic leading-relaxed text-ink-dim">
                {note}
              </p>
            </blockquote>
          )}
        </div>
      </article>
    </div>
  );
}
