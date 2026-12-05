"use client";

/**
 * The fridge view: every city as a souvenir magnet on a two-door fridge.
 *
 * Magnets are laid out by a shelf packer rather than a grid — rows are filled
 * left to right, justified with a capped gap and a random indent, so the result
 * reads like things stuck on by hand instead of a component gallery. A solver
 * picks the largest uniform scale whose packed rows still fit both doors, so
 * adding cities to lib/cities.ts can never push a magnet off the fridge.
 *
 * Sizes here and in fridge.css are one system. Change them together.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowsClockwise, Broom } from "@phosphor-icons/react";
import { CITIES, cityKey, type City, type MagnetShape } from "@/lib/cities";
import "./fridge.css";

/* ── geometry ──────────────────────────────────────────────────────────────
   Magnet coordinates are relative to .doors (the inner face of the unit),
   which sits at stage 71,35 and measures 1338 x 1002.
     left door  x 0..663      right door x 675..1338
     handles    x 629..648    and        x 690..709   — keep magnets clear  */
const SW = 1480;
const SH = 1072;
const DW = 1338;
const DH = 1002;
const ZL = { x: 18, y: 158, w: 592, h: 826 }; // below the DERRICK letters
const ZR = { x: 722, y: 24, w: 598, h: 960 };
const GX = 10; // smallest gap between two magnets

const SZ: Record<Exclude<MagnetShape, "word">, [number, number]> = {
  pano: [252, 78],
  photoL: [172, 122],
  photoP: [122, 166],
  tile: [138, 110],
  button: [92, 92],
  diecut: [122, 122],
  oval: [150, 106],
  shield: [108, 134],
  frame: [140, 126],
};

const RIM: Record<MagnetShape, string> = {
  pano: "#1c2a38",
  photoL: "#2e5a52",
  photoP: "#d8d2c8",
  tile: "#a8593c",
  button: "#3a5b86",
  diecut: "#1f3a44",
  oval: "#2f7d5c",
  shield: "#b4342f",
  frame: "#2b2b30",
  word: "#2a3550",
};

const SAVE = "magnetmap-fridge-pos-v1";
const SEEN = "magnetmap-fridge-seen-v1";

type Pos = { x: number; y: number; r: number };
type Zone = { x: number; y: number; w: number; h: number };

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const baseSize = (c: City): [number, number] =>
  c.magnet.shape === "word"
    ? [c.city.length * 29 - 2, 66]
    : SZ[c.magnet.shape as Exclude<MagnetShape, "word">];

const sizeOf = (c: City, k: number): [number, number] => {
  const [w, h] = baseSize(c);
  return [w * k, h * k];
};

const artFile = (c: City) => c.magnet.art.split("/").pop() ?? "";
const faceSrc = (c: City) =>
  c.magnet.shape === "pano" ? `/magnets/pano/${artFile(c)}` : c.magnet.art;

type Cell = { i: number; w: number; h: number };

/** First-fit over a shuffled pool, so sizes stay mixed down the door; a
 *  best-fit pass sorts big-to-small and ends up looking like a size chart. */
function buildRows(cities: City[], W: number, seed: number, k: number): Cell[][] {
  const rnd = mulberry32(seed);
  const pool: Cell[] = cities.map((c, i) => {
    const [w, h] = sizeOf(c, k);
    return { i, w, h };
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const rows: Cell[][] = [];
  while (pool.length) {
    const row: Cell[] = [];
    let used = 0;
    for (;;) {
      const avail = W - used - (row.length ? GX : 0);
      // never seat two letter-word magnets together: "ROME" beside "DAEGU"
      // reads as one word
      const lastWord =
        row.length > 0 && cities[row[row.length - 1].i].magnet.shape === "word";
      let bi = -1;
      for (let m = 0; m < pool.length; m++) {
        if (pool[m].w > avail) continue;
        if (lastWord && cities[pool[m].i].magnet.shape === "word") continue;
        bi = m;
        break;
      }
      if (bi < 0 && lastWord) {
        for (let m = 0; m < pool.length; m++) {
          if (pool[m].w <= avail) {
            bi = m;
            break;
          }
        }
      }
      if (bi < 0) break;
      const cell = pool.splice(bi, 1)[0];
      used += cell.w + (row.length ? GX : 0);
      row.push(cell);
    }
    if (!row.length) row.push(pool.shift() as Cell);
    rows.push(row);
  }
  return rows;
}

function layout(rows: Cell[][], zone: Zone, seed: number, out: Pos[]) {
  const rnd = mulberry32(seed);
  const rhs = rows.map((r) => Math.max(...r.map((o) => o.h)));
  const sum = rhs.reduce((a, b) => a + b, 0);
  let vg = rows.length > 1 ? (zone.h - sum) / (rows.length - 1) : 0;
  vg = Math.max(-4, Math.min(vg, 18));
  let y = zone.y + Math.max(0, (zone.h - (sum + vg * (rows.length - 1))) / 2);
  rows.forEach((row, ri) => {
    const rh = rhs[ri];
    const tw = row.reduce((a, o) => a + o.w, 0);
    const g =
      row.length > 1
        ? Math.max(GX, Math.min((zone.w - tw) / (row.length - 1), 14))
        : 0;
    const span = tw + g * (row.length - 1);
    let x = zone.x + (zone.w - span) * (0.18 + rnd() * 0.64);
    row.forEach((o) => {
      out[o.i] = {
        x: Math.round(x + o.w / 2),
        y: Math.round(y + o.h / 2 + (rh - o.h) * (0.18 + rnd() * 0.64)),
        r: Number(((rnd() - 0.5) * 6.6).toFixed(1)),
      };
      x += o.w + g;
    });
    y += rh + vg;
  });
}

/** Largest scale whose packed rows fit both doors, plus the home positions. */
function solveLayout(cities: City[]) {
  const W = Math.min(ZL.w, ZR.w);
  const SEED = 8412677;
  const cap = ZL.h + ZR.h;
  const need = (k: number) => {
    const rows = buildRows(cities, W, SEED, k);
    const hs = rows.map((r) => Math.max(...r.map((o) => o.h)));
    return { rows, hs, sum: hs.reduce((a, b) => a + b, 0) + (rows.length - 1) * 6 };
  };
  let lo = 0.5;
  let hi = 1.12;
  for (let t = 0; t < 18; t++) {
    const mid = (lo + hi) / 2;
    if (need(mid).sum <= cap * 0.985) lo = mid;
    else hi = mid;
  }
  const k = lo;
  const { rows, hs } = need(k);
  const total = hs.reduce((a, b) => a + b, 0);
  const target = (total * ZL.h) / (ZL.h + ZR.h);
  let acc = 0;
  let cut = rows.length;
  for (let i = 0; i < rows.length; i++) {
    if (acc + hs[i] / 2 > target) {
      cut = i;
      break;
    }
    acc += hs[i];
  }
  cut = Math.max(1, Math.min(cut, rows.length - 1));
  const home: Pos[] = new Array(cities.length);
  layout(rows.slice(0, cut), ZL, 20240101, home);
  layout(rows.slice(cut), ZR, 77310244, home);
  return { home, k };
}

const NAME_COLOURS: [string, string][] = [
  ["#2b2e34", "#f4f1e8"],
  ["#e8623a", "#ffffff"],
  ["#f4f1e8", "#2b2e34"],
  ["#3a6ea5", "#ffffff"],
  ["#e8b23a", "#2b2e34"],
  ["#f4f1e8", "#2b2e34"],
  ["#2b2e34", "#f4f1e8"],
];

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

function MagnetFace({ city }: { city: City }) {
  const n = city.city;
  const src = faceSrc(city);
  const img = <img src={src} alt="" loading="lazy" draggable={false} />;
  const long = (lim: number) => (n.length > lim ? " long" : "");

  switch (city.magnet.shape) {
    case "pano":
      return (
        <span className="obj pn">
          {img}
          <i className={`scr${long(10)}`}>{n}</i>
        </span>
      );
    case "photoL":
    case "photoP":
      return (
        <span className="obj ph">
          <span className="pw">{img}</span>
          <i className={`cap${long(12)}`}>{n}</i>
        </span>
      );
    case "tile":
      return (
        <span className="obj tl">
          <span className="tw">{img}</span>
          <i className={`eng${long(10)}`}>{n}</i>
        </span>
      );
    case "button":
      return (
        <span className="obj bt">
          <span className="bw">
            {img}
            <i className={`bnd${long(9)}`}>{n}</i>
          </span>
        </span>
      );
    case "diecut":
      return (
        <span className="obj dc">
          <span className="dw">{img}</span>
          <i className={`rib${long(9)}`}>{n}</i>
        </span>
      );
    case "oval":
      return (
        <span className="obj ov">
          <span className="ow">{img}</span>
          <i className={`ban${long(10)}`}>{n}</i>
        </span>
      );
    case "shield":
      return (
        <span className="obj sd">
          <span className="sw">
            {img}
            <i className={`crs${long(8)}`}>{n}</i>
          </span>
        </span>
      );
    case "frame":
      return (
        <span className="obj fr">
          <span className="mat">
            <span className="fw">{img}</span>
            <i className={`plq${long(10)}`}>{n}</i>
          </span>
        </span>
      );
    case "word": {
      const pal = city.magnet.palette ?? ["#f4f1e8"];
      return (
        <span className="obj wd">
          {n.split("").map((ch, i) => {
            const c = pal[i % pal.length];
            return (
              <b
                key={i}
                style={
                  {
                    "--c": c,
                    "--t": lum(c) > 0.6 ? "#2a2a2e" : "#fff",
                    "--rot": `${i % 2 ? 1.8 : -2.1}deg`,
                  } as React.CSSProperties
                }
              >
                {ch}
              </b>
            );
          })}
        </span>
      );
    }
  }
}

export function Fridge({ onSelect }: { onSelect: (c: City) => void }) {
  const { home, k } = useMemo(() => solveLayout(CITIES), []);

  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const doorsRef = useRef<HTMLDivElement>(null);
  const magRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scaleRef = useRef(1);
  const posRef = useRef<Record<string, Pos>>({});
  const [seenCount, setSeenCount] = useState(0);

  const setVars = useCallback((el: HTMLElement, p: Pos) => {
    el.style.setProperty("--x", String(p.x));
    el.style.setProperty("--y", String(p.y));
    el.style.setProperty("--r", String(p.r));
  }, []);

  const persist = useCallback(() => {
    try {
      localStorage.setItem(SAVE, JSON.stringify(posRef.current));
    } catch {
      /* private mode, quota — positions just won't survive the reload */
    }
  }, []);

  /* Saved positions and seen-markers are per browser, so they're applied after
     mount rather than during render — otherwise SSR and the client disagree. */
  useEffect(() => {
    let saved: Record<string, Pos> = {};
    let seen: Record<string, 1> = {};
    try {
      saved = JSON.parse(localStorage.getItem(SAVE) || "{}");
      seen = JSON.parse(localStorage.getItem(SEEN) || "{}");
    } catch {
      /* ignore malformed storage */
    }
    posRef.current = saved;
    CITIES.forEach((c, i) => {
      const el = magRefs.current[i];
      if (!el) return;
      const p = saved[cityKey(c)];
      if (p) setVars(el, p);
      if (seen[cityKey(c)]) el.classList.add("on");
    });
    setSeenCount(Object.keys(seen).length);
  }, [setVars]);

  /* Fill the width when the unit fits; otherwise fill the available height and
     let the door scroll sideways, which keeps magnets legible on a phone. */
  useEffect(() => {
    const fit = () => {
      const wrap = wrapRef.current;
      const inner = innerRef.current;
      const stage = stageRef.current;
      if (!wrap || !inner || !stage) return;
      const availW = wrap.clientWidth - 12;
      const availH = Math.max(
        380,
        window.innerHeight - wrap.getBoundingClientRect().top - 64
      );
      const s = Math.min(1.04, Math.max(availW / SW, Math.min(availH / SH, 1.04)));
      scaleRef.current = s;
      stage.style.setProperty("--fit", String(s));
      inner.style.width = `${Math.round(SW * s)}px`;
      inner.style.height = `${Math.round(SH * s)}px`;
      if (SW * s > availW) wrap.scrollLeft = (SW * s - availW) / 2;
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  /* drag */
  const drag = useRef<{
    el: HTMLButtonElement;
    i: number;
    sx: number;
    sy: number;
    ox: number;
    oy: number;
    moved: boolean;
  } | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    const el = (e.target as HTMLElement).closest(".mag") as HTMLButtonElement | null;
    if (!el) return;
    const i = Number(el.dataset.idx);
    drag.current = {
      el,
      i,
      sx: e.clientX,
      sy: e.clientY,
      ox: parseFloat(el.style.getPropertyValue("--x")),
      oy: parseFloat(el.style.getPropertyValue("--y")),
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
    el.classList.add("drag");
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const s = scaleRef.current;
    const dx = (e.clientX - d.sx) / s;
    const dy = (e.clientY - d.sy) / s;
    if (!d.moved && Math.hypot(dx, dy) * s > 4) d.moved = true;
    if (!d.moved) return;
    d.el.style.setProperty("--x", String(Math.round(Math.max(-56, Math.min(DW + 56, d.ox + dx)))));
    d.el.style.setProperty("--y", String(Math.round(Math.max(-14, Math.min(DH + 34, d.oy + dy)))));
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d) return;
    d.el.classList.remove("drag");
    if (d.moved) {
      posRef.current[cityKey(CITIES[d.i])] = {
        x: Number(d.el.style.getPropertyValue("--x")),
        y: Number(d.el.style.getPropertyValue("--y")),
        r: Number(d.el.style.getPropertyValue("--r")),
      };
      persist();
    }
    // keep `moved` readable by the click handler that fires straight after
    window.setTimeout(() => {
      if (drag.current === d) drag.current = null;
    }, 0);
  };

  const open = (i: number) => {
    const c = CITIES[i];
    const el = magRefs.current[i];
    if (el && !el.classList.contains("on")) {
      el.classList.add("on");
      try {
        const seen = JSON.parse(localStorage.getItem(SEEN) || "{}");
        seen[cityKey(c)] = 1;
        localStorage.setItem(SEEN, JSON.stringify(seen));
        setSeenCount(Object.keys(seen).length);
      } catch {
        setSeenCount((n) => n + 1);
      }
    }
    onSelect(c);
  };

  const onClick = (e: React.MouseEvent) => {
    const el = (e.target as HTMLElement).closest(".mag") as HTMLButtonElement | null;
    if (!el) return;
    if (drag.current?.moved && e.detail !== 0) return; // that was a drag
    open(Number(el.dataset.idx));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const el = (e.target as HTMLElement).closest(".mag") as HTMLButtonElement | null;
    if (!el) return;
    const step = e.shiftKey ? 20 : 5;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const d = delta[e.key];
    if (!d) return;
    e.preventDefault();
    const x = Math.max(-56, Math.min(DW + 56, parseFloat(el.style.getPropertyValue("--x")) + d[0]));
    const y = Math.max(-14, Math.min(DH + 34, parseFloat(el.style.getPropertyValue("--y")) + d[1]));
    el.style.setProperty("--x", String(x));
    el.style.setProperty("--y", String(y));
    posRef.current[cityKey(CITIES[Number(el.dataset.idx)])] = {
      x,
      y,
      r: Number(el.style.getPropertyValue("--r")),
    };
    persist();
  };

  const shuffle = () => {
    const rnd = mulberry32(Date.now() & 0xffffff);
    CITIES.forEach((c, i) => {
      const el = magRefs.current[i];
      if (!el) return;
      const [w, h] = sizeOf(c, k);
      const z = home[i].x < 670 ? ZL : ZR;
      const p = {
        x: Math.round(z.x + w / 2 + rnd() * Math.max(0, z.w - w)),
        y: Math.round(z.y + h / 2 + rnd() * Math.max(0, z.h - h)),
        r: Number(((rnd() - 0.5) * 14).toFixed(1)),
      };
      setVars(el, p);
      posRef.current[cityKey(c)] = p;
    });
    persist();
  };

  const tidy = () => {
    CITIES.forEach((c, i) => {
      const el = magRefs.current[i];
      if (el) setVars(el, home[i]);
    });
    posRef.current = {};
    persist();
  };

  return (
    <div className="fridge">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-faint">
          Drag the magnets anywhere. Tap one for the restaurants.{" "}
          <span className="hidden sm:inline">
            Tab to move between them, Enter to open, arrow keys to nudge.
          </span>
        </p>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-ink-faint">
            {seenCount}/{CITIES.length} opened
          </span>
          <button
            onClick={shuffle}
            className="inline-flex items-center gap-1.5 rounded-xl border border-edge px-2.5 py-1.5 text-[11px] font-medium text-ink-dim transition-colors hover:border-accent/50 hover:text-accent active:scale-[0.96]"
          >
            <ArrowsClockwise size={13} weight="bold" />
            Shuffle
          </button>
          <button
            onClick={tidy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-edge px-2.5 py-1.5 text-[11px] font-medium text-ink-dim transition-colors hover:border-accent/50 hover:text-accent active:scale-[0.96]"
          >
            <Broom size={13} weight="bold" />
            Tidy up
          </button>
        </div>
      </div>

      <div className="fr-wrap" ref={wrapRef}>
        <div className="fr-inner" ref={innerRef}>
          <div className="fr-stage" ref={stageRef}>
            <div className="fr-floor" />
            <div className="fr-pool" />
            <div className="unit">
              <div
                className="doors"
                ref={doorsRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onClick={onClick}
                onKeyDown={onKeyDown}
              >
                <div className="door" />
                <div className="door" />
                <div className="seam" />
                <div className="handle handle--l" />
                <div className="handle handle--r" />
                <div className="fr-name">
                  {"DERRICK".split("").map((ch, i) => {
                    const [c, t] = NAME_COLOURS[i];
                    return (
                      <b
                        key={i}
                        style={
                          {
                            "--c": c,
                            "--t": t,
                            "--rot": `${(i % 2 ? 2.4 : -2.6).toFixed(1)}deg`,
                            "--ty": `${i % 3 === 1 ? 4 : 0}px`,
                            "--dl": `${(0.16 + i * 0.075).toFixed(2)}s`,
                          } as React.CSSProperties
                        }
                      >
                        {ch}
                      </b>
                    );
                  })}
                </div>
                <div className="fr-sub">PLACES I&apos;VE BEEN</div>

                {CITIES.map((c, i) => (
                  <button
                    key={cityKey(c)}
                    type="button"
                    data-idx={i}
                    ref={(el) => {
                      magRefs.current[i] = el;
                    }}
                    className={`mag t-${c.magnet.shape}`}
                    aria-label={`${c.city}, ${c.country}${c.home ? " — home" : `, ${c.year}`}. Open details.`}
                    style={
                      {
                        "--x": home[i].x,
                        "--y": home[i].y,
                        "--r": home[i].r,
                        "--rim": RIM[c.magnet.shape],
                        ...(k !== 1 ? { "--k": k.toFixed(4) } : {}),
                        ...(c.magnet.shape === "word"
                          ? { width: `${c.city.length * 29 - 2}px` }
                          : {}),
                      } as React.CSSProperties
                    }
                  >
                    <MagnetFace city={c} />
                  </button>
                ))}
              </div>
              <div className="vent" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
