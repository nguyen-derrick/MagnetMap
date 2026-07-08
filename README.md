# MagnetMap

Every city with a fridge magnet on my fridge, pinned on a world map, with the restaurant you should eat at in each one. Map view with visited-country shading, list view with country/year filters, a stats strip, and a "Pick my dinner" button that opens a random restaurant rec.

## Data model

All content lives in one typed file: [lib/cities.ts](lib/cities.ts). One object per city: name, country, `[lon, lat]` coordinates, year, a magnet (emoji + description), 1–3 restaurants (name, dish to order, one-line why), and an optional memory note.

**Adding a city takes two minutes**: copy any entry, edit the fields, done — the pin, country shading, list card, filters, and stats all derive from that one object. Two gotchas are documented at the top of the file: coordinates are `[longitude, latitude]` (flip what Google Maps shows), and `mapCountry` must match the Natural Earth country name ("United States of America", "South Korea") or the country won't shade.

Current content is clearly marked placeholder seed data (grep `PLACEHOLDER`). Photos are seeded picsum.photos URLs — swap for real shots via any https URL or a file in `/public` (e.g. `/magnets/seoul.jpg`).

## Stack

Next.js (App Router) + TypeScript + Tailwind v4. The map is hand-projected with `d3-geo` (Natural Earth projection) over `world-atlas` TopoJSON — no map service, no API key, works offline. Icons are Phosphor. Light/dark mode follows the system with a manual toggle.

```bash
npm install
npm run dev
npm run build
```

Deploy: push to GitHub → import in Vercel. No env vars.
