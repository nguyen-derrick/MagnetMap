# MagnetMap

Every city with a fridge magnet on my fridge, with the restaurant you should eat at in each one. See them as magnets on a fridge, pins on a world map, or a list.

**Live:** https://magnetmap-dn.vercel.app

![The fridge view: a two-door steel fridge covered in illustrated city magnets, from Chicago and Hong Kong to Lisbon and Winnipeg](docs/images/fridge.png)

> **Some of this is still sample content.** The restaurants are well-known places picked as a starting point, and two are made-up names. The years and the notes on each city are drafts. The magnets are illustrations, not photos of the real ones.

## What It Does

- **Fridge** (home): 52 cities as souvenir magnets in ten shapes. Drag them anywhere, or use Tab and the arrow keys. Positions are saved in the browser. Shuffle mixes them up and Tidy Up puts them back.
- **Map:** a pin for every city, with its country shaded. Point at a pin for its name, or tap it to open the city. The home city has a ring.

  ![The map view: a world map with a pin for each city, countries with a magnet shaded orange, and the Lisbon pin showing its name](docs/images/map.png)

- **List:** a card for each city, home first and then newest, with filters for country and year.

  ![The list view: cards with a picture, year and number of restaurants for Toronto, Hanoi, Da Nang, Ho Chi Minh City, Hoi An and Atlanta](docs/images/list.png)

- **City card:** three to five restaurants, what to order at each one, and why.
- **Pick My Dinner** opens a random restaurant from any city. Shuffle on a city card picks again within that city.

  <img src="docs/images/pick.png" width="380" alt="A restaurant pick: the Taipei card with Din Tai Fung marked as tonight's pick, above three other places to eat">

- **Totals:** cities, countries, restaurants and the latest trip, counted from the data.
- **Light and dark mode** follow the system, with a button to switch.

## The Data

All content lives in one typed file: [lib/cities.ts](lib/cities.ts). Each city has a name, country, coordinates, year, magnet, photo, three to five restaurants and an optional note.

**To add a city**, copy any entry and edit the fields. The magnet, pin, country shading, list card, filters and totals all come from that one entry. A few things to know:

- Coordinates are `[longitude, latitude]`, the reverse of what Google Maps shows.
- `mapCountry` must match the Natural Earth country name, such as "United States of America", or the country won't be shaded.
- Magnet art goes in `public/magnets/`. The wide `pano` shape also needs a version in `public/magnets/pano/`.

**Pictures** are stored in the project. 27 cities use photos from Wikimedia Commons, listed in [ATTRIBUTIONS.md](public/cities/ATTRIBUTIONS.md). The other 25 use their magnet art.

**Sample entries:** search `lib/cities.ts` for `PLACEHOLDER` to find the draft notes and the two made-up restaurants.

## Run It

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Built with TypeScript, Next.js, React and Tailwind CSS. The map is drawn as SVG with `d3-geo` and `world-atlas`, so it needs no map service or API key. Icons are Phosphor. It deploys to Vercel with no environment variables.
