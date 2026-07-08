/**
 * THE data file. One object per city; add a city, get a pin, a magnet, and
 * its restaurant recs everywhere in the app automatically.
 *
 * ── HOW TO ADD A CITY (2 minutes) ────────────────────────────────────────
 * 1. Copy any entry below and edit the fields.
 * 2. coordinates are [longitude, latitude] (Google Maps shows lat,lon —
 *    flip them!).
 * 3. mapCountry must match the Natural Earth country name so the country
 *    shades on the map: "United States of America" (not USA), "South Korea",
 *    "Turkey", etc. Hong Kong is too small for the 110m map, so it shades
 *    "China". If the shading doesn't appear, this string is the reason.
 * 4. photo: real city photos, stored locally in /public/cities (sourced from
 *    Wikimedia Commons — see public/cities/ATTRIBUTIONS.md). Swap for your
 *    own shots via any https URL or another file in /public.
 * 5. magnet.emoji is the placeholder until the real magnet gets photographed
 *    into /public/magnets.
 * 6. home: true marks the home city — it pins first in the list, shows a
 *    "Home" chip instead of a year, and gets a ringed pin on the map.
 *
 * ⚠️ SEED CONTENT: restaurants are well-known institutions per city —
 * educated guesses at what you'd pick, meant to be confirmed or swapped.
 * A few invented ones are marked PLACEHOLDER. Notes and years are drafts.
 */

export interface Restaurant {
  name: string;
  dish: string; // the thing to order
  why: string; // one line on why it's the rec
}

export interface City {
  city: string;
  country: string; // display name
  mapCountry: string; // Natural Earth name for map shading (see note above)
  coordinates: [number, number]; // [lon, lat]
  year: number; // 0 for the home city
  home?: boolean;
  magnet: {
    emoji: string;
    description: string;
  };
  photo: string;
  restaurants: Restaurant[]; // 3-5 per city
  note?: string; // one favorite memory line
}

export const CITIES: City[] = [
  // ── Canada ────────────────────────────────────────────────────────────
  {
    city: "Toronto",
    country: "Canada",
    mapCountry: "Canada",
    coordinates: [-79.383, 43.653],
    year: 0,
    home: true,
    magnet: { emoji: "🍁", description: "CN Tower under a maple leaf" },
    photo: "/cities/toronto.jpg",
    restaurants: [
      {
        name: "Carousel Bakery",
        dish: "Peameal bacon sandwich",
        why: "St. Lawrence Market institution; eat it standing between the stalls.",
      },
      {
        name: "Seven Lives",
        dish: "Gobernador taco",
        why: "Smoked marlin and shrimp in Kensington. The line is always worth it.",
      },
      {
        name: "Pai",
        dish: "Khao soi",
        why: "Downtown northern Thai that ruined lesser khao soi forever.",
      },
      {
        name: "Banh Mi Boys",
        dish: "Five spice pork banh mi",
        why: "The Toronto fusion classic that actually earned it.",
      },
      {
        name: "Bang Bang",
        dish: "Ice cream sandwich on a fresh cookie",
        why: "Ossington line-up ritual, summer or not.",
      },
    ],
    note: "PLACEHOLDER — home base. The fridge itself lives here.",
  },
  {
    city: "Vancouver",
    country: "Canada",
    mapCountry: "Canada",
    coordinates: [-123.121, 49.283],
    year: 2017,
    magnet: { emoji: "🏔️", description: "North Shore mountains over the harbour" },
    photo: "/cities/vancouver.jpg",
    restaurants: [
      {
        name: "Phnom Penh",
        dish: "Butter beef + chicken wings",
        why: "Chinatown legend; order both, share neither.",
      },
      {
        name: "Miku",
        dish: "Aburi salmon oshi",
        why: "Flame-seared pressed sushi with a seawall view.",
      },
      {
        name: "Japadog",
        dish: "Kurobuta terimayo",
        why: "A hot dog that only makes sense in Vancouver, and completely does.",
      },
      {
        name: "Café Medina",
        dish: "Fricassée with a lavender latte",
        why: "The brunch line that locals still stand in.",
      },
    ],
    note: "PLACEHOLDER — grouse grind in the morning, wings by night.",
  },
  {
    city: "Winnipeg",
    country: "Canada",
    mapCountry: "Canada",
    coordinates: [-97.139, 49.895],
    year: 2015,
    magnet: { emoji: "🧸", description: "Winnie the bear — the original is from here" },
    photo: "/cities/winnipeg.jpg",
    restaurants: [
      {
        name: "VJ's Drive Inn",
        dish: "Fat Boy burger",
        why: "Chili sauce everywhere, napkins insufficient, zero regrets.",
      },
      {
        name: "Salisbury House",
        dish: "A Nip with fries",
        why: "Calling a burger a Nip is a Winnipeg birthright.",
      },
      {
        name: "Kum Koon Garden",
        dish: "Dim sum carts, Sunday morning",
        why: "The prairie dim sum hall nobody expects and everybody returns to.",
      },
    ],
    note: "PLACEHOLDER — colder than advertised, friendlier than advertised.",
  },
  {
    city: "Montreal",
    country: "Canada",
    mapCountry: "Canada",
    coordinates: [-73.567, 45.501],
    year: 2019,
    magnet: { emoji: "🥯", description: "Wood-fired bagel with sesame seeds" },
    photo: "/cities/montreal.jpg",
    restaurants: [
      {
        name: "St-Viateur Bagel",
        dish: "Sesame bagel, hot from the wood oven",
        why: "Open 24 hours; the 2am bagel hits different.",
      },
      {
        name: "Schwartz's",
        dish: "Smoked meat, medium fat",
        why: "Order it any other way and the counter guy will judge you correctly.",
      },
      {
        name: "La Banquise",
        dish: "La Classique poutine",
        why: "3am poutine is a Montreal sacrament.",
      },
      {
        name: "Kem CoBa",
        dish: "Soft serve swirl of the week",
        why: "The Mile End line that moves fast and ends happy.",
      },
    ],
    note: "PLACEHOLDER — the bagel debate got heated. Montreal won that night.",
  },

  // ── United States ─────────────────────────────────────────────────────
  {
    city: "New York",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-74.006, 40.713],
    year: 2018,
    magnet: { emoji: "🗽", description: "Tiny green Lady Liberty" },
    photo: "/cities/new-york.jpg",
    restaurants: [
      {
        name: "Joe's Pizza",
        dish: "Plain cheese, folded",
        why: "Because ordering anything else on a first visit is a rookie move.",
      },
      {
        name: "Katz's Delicatessen",
        dish: "Pastrami on rye",
        why: "Take the ticket, tip the cutter, thank yourself later.",
      },
      {
        name: "Xi'an Famous Foods",
        dish: "Spicy cumin lamb hand-pulled noodles",
        why: "The best fast meal in the city, no contest.",
      },
      {
        name: "Russ & Daughters",
        dish: "Classic lox bagel",
        why: "A hundred years of appetizing; set an alarm.",
      },
    ],
    note: "PLACEHOLDER — walked 14 miles in one day and regretted nothing.",
  },
  {
    city: "Chicago",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-87.63, 41.878],
    year: 2022,
    magnet: { emoji: "🌭", description: "Chicago dog, dragged through the garden" },
    photo: "/cities/chicago.jpg",
    restaurants: [
      {
        name: "Portillo's",
        dish: "Chicago dog, no ketchup obviously",
        why: "Celery salt is doing more work than you think.",
      },
      {
        name: "Pequod's",
        dish: "Caramelized-crust deep dish, sausage",
        why: "The burnt cheese ring is the whole point.",
      },
      {
        name: "Al's #1 Italian Beef",
        dish: "Italian beef, dipped, hot peppers",
        why: "Lean over the counter like you mean it.",
      },
      {
        name: "Lou Mitchell's",
        dish: "Double-yolk eggs and hash browns",
        why: "They hand out donut holes in the line. Civilization, peaked.",
      },
    ],
    note: "PLACEHOLDER — ate deep dish once, defended thin crust forever after.",
  },
  {
    city: "Denver",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-104.991, 39.739],
    year: 2023,
    magnet: { emoji: "⛷️", description: "Mile-high ski hill in tin" },
    photo: "/cities/denver.jpg",
    restaurants: [
      {
        name: "Santiago's",
        dish: "Breakfast burrito, smothered in green chile",
        why: "Colorado green chile is its own food group.",
      },
      {
        name: "Biker Jim's",
        dish: "Elk jalapeño cheddar dog",
        why: "Gourmet game dogs from a downtown cart empire.",
      },
      {
        name: "Snooze",
        dish: "Pancake flight",
        why: "Order for the table, defend your favorite.",
      },
    ],
    note: "PLACEHOLDER — altitude is real; so is the green chile.",
  },
  {
    city: "Dallas",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-96.797, 32.777],
    year: 2024,
    magnet: { emoji: "🤠", description: "Cowboy hat with a tiny star" },
    photo: "/cities/dallas.jpg",
    restaurants: [
      {
        name: "Pecan Lodge",
        dish: "Brisket, moist cut",
        why: "Deep Ellum line forms early; the burnt ends justify everything.",
      },
      {
        name: "Terry Black's",
        dish: "Beef rib by the pound",
        why: "A rib the size of your forearm, priced accordingly, worth it once.",
      },
      {
        name: "Mia's Tex-Mex",
        dish: "Brisket tacos",
        why: "Where Tex-Mex stops being a compromise and becomes the point.",
      },
    ],
    note: "PLACEHOLDER — everything really is bigger, especially the portions.",
  },
  {
    city: "Detroit",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-83.046, 42.331],
    year: 2023,
    magnet: { emoji: "🚗", description: "Chrome tailfin from Motor City" },
    photo: "/cities/detroit.jpg",
    restaurants: [
      {
        name: "Buddy's Pizza",
        dish: "Detroit-style square, corner piece",
        why: "The original pan pizza; the crispy cheese edge is non-negotiable.",
      },
      {
        name: "Lafayette Coney Island",
        dish: "Coney dog, everything",
        why: "Pick a side in the Lafayette vs American feud. This is the side.",
      },
      {
        name: "Sister Pie",
        dish: "Salted maple pie",
        why: "West Village bakery worth crossing town for.",
      },
    ],
    note: "PLACEHOLDER — an easy tunnel away from home and a different planet.",
  },
  {
    city: "Atlanta",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-84.388, 33.749],
    year: 2025,
    magnet: { emoji: "🍑", description: "Glossy peach, Georgia-issued" },
    photo: "/cities/atlanta.jpg",
    restaurants: [
      {
        name: "Fox Bros. Bar-B-Q",
        dish: "Brisket with Frito pie",
        why: "Texas roots, Atlanta swagger.",
      },
      {
        name: "Busy Bee Cafe",
        dish: "Fried chicken, dark meat",
        why: "Feeding the city right since 1947.",
      },
      {
        name: "The Varsity",
        dish: "Chili slaw dog and a frosted orange",
        why: "\"What'll ya have\" is a greeting, an order, and a way of life.",
      },
    ],
    note: "PLACEHOLDER — sweet tea calibration permanently altered.",
  },
  {
    city: "Seattle",
    country: "United States",
    mapCountry: "United States of America",
    coordinates: [-122.332, 47.606],
    year: 2024,
    magnet: { emoji: "☕", description: "Space Needle etched on a coffee mug" },
    photo: "/cities/seattle.jpg",
    restaurants: [
      {
        name: "Pike Place Chowder",
        dish: "Smoked salmon chowder",
        why: "Yes it's in the market, yes there's a line, yes it's still correct.",
      },
      {
        name: "Paseo",
        dish: "Caribbean roast pork sandwich",
        why: "Caramelized onions that should be studied by science.",
      },
      {
        name: "Dick's Drive-In",
        dish: "Deluxe with a shake",
        why: "The late-night burger every Seattleite defends to the death.",
      },
    ],
    note: "PLACEHOLDER — it only drizzled. Everyone lied.",
  },

  // ── Mexico & Europe ───────────────────────────────────────────────────
  {
    city: "Mexico City",
    country: "Mexico",
    mapCountry: "Mexico",
    coordinates: [-99.133, 19.433],
    year: 2023,
    magnet: { emoji: "🌮", description: "Hand-painted talavera tile taco" },
    photo: "/cities/mexico-city.jpg",
    restaurants: [
      {
        name: "El Huequito",
        dish: "Al pastor with pineapple, from the trompo",
        why: "The taquero's knife work alone is worth the line.",
      },
      {
        name: "El Moro",
        dish: "Churros with cajeta",
        why: "Open till late; you will be back the same night.",
      },
      {
        name: "Panadería Rosetta",
        dish: "Guava roll, still warm",
        why: "Arrive early or accept heartbreak.",
      },
      {
        name: "Contramar",
        dish: "Tuna tostadas",
        why: "The lunch that turns into an afternoon on purpose.",
      },
    ],
    note: "PLACEHOLDER — best food city on the fridge so far. Not close.",
  },
  {
    city: "Lisbon",
    country: "Portugal",
    mapCountry: "Portugal",
    coordinates: [-9.139, 38.722],
    year: 2023,
    magnet: { emoji: "🚋", description: "Yellow tram 28 in ceramic" },
    photo: "/cities/lisbon.jpg",
    restaurants: [
      {
        name: "Pastéis de Belém",
        dish: "Pastel de nata, cinnamon on top",
        why: "The original since 1837; eat two while they're warm.",
      },
      {
        name: "Cervejaria Ramiro",
        dish: "Garlic prawns, then the steak sandwich",
        why: "Seafood first, prego for dessert. House rules.",
      },
      {
        name: "O Trevo",
        dish: "Bifana and a beer",
        why: "A pork sandwich that costs almost nothing and delivers everything.",
      },
      {
        name: "Manteigaria",
        dish: "The rival pastel de nata",
        why: "Taste both sides of the great nata war. Refuse to pick.",
      },
    ],
    note: "PLACEHOLDER — got gloriously lost in Alfama for an entire afternoon.",
  },
  {
    city: "Paris",
    country: "France",
    mapCountry: "France",
    coordinates: [2.352, 48.857],
    year: 2022,
    magnet: { emoji: "🗼", description: "Eiffel Tower, the tourist classic, no shame" },
    photo: "/cities/paris.jpg",
    restaurants: [
      {
        name: "Du Pain et des Idées",
        dish: "Escargot pistache-chocolat",
        why: "A pastry shaped like a snail that tastes like a life decision.",
      },
      {
        name: "L'As du Fallafel",
        dish: "The special falafel",
        why: "Le Marais line-up, green sauce everywhere, worth every drop.",
      },
      {
        name: "Le Relais de l'Entrecôte",
        dish: "Steak frites — the only thing they serve",
        why: "No menu, no decisions, secret sauce, second helping.",
      },
      {
        name: "Berthillon",
        dish: "Two scoops on Île Saint-Louis",
        why: "Eat it on the bridge like everyone else. They're all correct.",
      },
    ],
    note: "PLACEHOLDER — croissant budget exceeded by day two.",
  },
  {
    city: "Munich",
    country: "Germany",
    mapCountry: "Germany",
    coordinates: [11.582, 48.135],
    year: 2022,
    magnet: { emoji: "🍺", description: "Tiny beer stein with a pewter lid" },
    photo: "/cities/munich.jpg",
    restaurants: [
      {
        name: "Augustiner Bräustuben",
        dish: "Schweinshaxe with a Helles",
        why: "Where the brewery workers actually eat.",
      },
      {
        name: "Café Frischhut",
        dish: "Schmalznudel, straight from the fryer",
        why: "Fried dough by the Viktualienmarkt at 9am. No notes.",
      },
      {
        name: "Viktualienmarkt stalls",
        dish: "Leberkässemmel with sweet mustard",
        why: "Lunch in hand, beer garden ten steps away.",
      },
    ],
    note: "PLACEHOLDER — learned the hard way that a Maß is a full litre.",
  },
  {
    city: "Frankfurt",
    country: "Germany",
    mapCountry: "Germany",
    coordinates: [8.682, 50.111],
    year: 2022,
    magnet: { emoji: "🍏", description: "Apfelwein jug, ribbed glass and all" },
    photo: "/cities/frankfurt.jpg",
    restaurants: [
      {
        name: "Kleinmarkthalle",
        dish: "Fleischwurst at the counter",
        why: "Stand, eat, point at cheeses you'll buy next.",
      },
      {
        name: "Apfelwein Wagner",
        dish: "Schnitzel with grüne soße",
        why: "Seven-herb sauce and sour apple wine; Sachsenhausen tradition.",
      },
      {
        name: "Bitter & Zart",
        dish: "Hot chocolate, the serious kind",
        why: "A chocolate shop that treats it like wine.",
      },
    ],
    note: "PLACEHOLDER — the banking district hides a very good market hall.",
  },
  {
    city: "Istanbul",
    country: "Turkey",
    mapCountry: "Turkey",
    coordinates: [28.978, 41.008],
    year: 2025,
    magnet: { emoji: "🕌", description: "Blue Mosque dome in painted tin" },
    photo: "/cities/istanbul.jpg",
    restaurants: [
      {
        name: "Çiya Sofrası",
        dish: "Whatever the steam table suggests",
        why: "Anatolian dishes you've never heard of and won't forget.",
      },
      {
        name: "Karaköy Güllüoğlu",
        dish: "Pistachio baklava with kaymak",
        why: "Baklava as a load-bearing cultural institution.",
      },
      {
        name: "Dürümzade",
        dish: "Adana dürüm",
        why: "The wrap that made the whole street smell like charcoal.",
      },
      {
        name: "Eminönü fish boats",
        dish: "Balık ekmek off the bobbing grill",
        why: "Fish sandwich, bridge view, seagull negotiations.",
      },
    ],
    note: "PLACEHOLDER — two continents, one very long food crawl.",
  },

  // ── Asia ──────────────────────────────────────────────────────────────
  {
    city: "Bangkok",
    country: "Thailand",
    mapCountry: "Thailand",
    coordinates: [100.502, 13.756],
    year: 2024,
    magnet: { emoji: "🛺", description: "Neon tuk-tuk that almost glows" },
    photo: "/cities/bangkok.jpg",
    restaurants: [
      {
        name: "Thipsamai",
        dish: "Pad thai wrapped in egg",
        why: "The famous one, and somehow still underrated.",
      },
      {
        name: "Raan Jay Fai",
        dish: "Crab omelet",
        why: "Michelin-starred street stall; the queue is part of the story.",
      },
      {
        name: "Wattana Panich",
        dish: "Beef noodle soup from the 50-year broth",
        why: "The perpetual stew pot is the city's best time machine.",
      },
      {
        name: "Or Tor Kor Market",
        dish: "Mango sticky rice in season",
        why: "The cleanest, ripest version of the thing you think you know.",
      },
    ],
    note: "PLACEHOLDER — street food every meal, zero exceptions, zero regrets.",
  },
  {
    city: "Chiang Mai",
    country: "Thailand",
    mapCountry: "Thailand",
    coordinates: [98.987, 18.788],
    year: 2024,
    magnet: { emoji: "🏮", description: "Paper lantern from the night bazaar" },
    photo: "/cities/chiang-mai.jpg",
    restaurants: [
      {
        name: "Khao Soi Khun Yai",
        dish: "Khao soi gai",
        why: "The khao soi other khao sois are measured against.",
      },
      {
        name: "The Cowboy Hat Lady",
        dish: "Khao kha moo",
        why: "Braised pork leg over rice from the most famous hat in Thailand.",
      },
      {
        name: "SP Chicken",
        dish: "Whole gai yang with sticky rice",
        why: "Rotisserie hypnosis near the old city gate.",
      },
    ],
    note: "PLACEHOLDER — old city loops on a scooter between meals.",
  },
  {
    city: "Hanoi",
    country: "Vietnam",
    mapCountry: "Vietnam",
    coordinates: [105.834, 21.028],
    year: 2026,
    magnet: { emoji: "🍜", description: "Steaming pho bowl, hand-painted" },
    photo: "/cities/hanoi.jpg",
    restaurants: [
      {
        name: "Phở Gia Truyền",
        dish: "Phở bò, extra rare beef",
        why: "Plastic stool, sidewalk table, best breakfast of the year.",
      },
      {
        name: "Bún Chả Hương Liên",
        dish: "The Obama combo",
        why: "Grilled pork, cold noodles, a president's endorsement.",
      },
      {
        name: "Bánh Mì 25",
        dish: "Grilled pork bánh mì",
        why: "Old Quarter counter that treats bread as seriously as filling.",
      },
      {
        name: "Cà Phê Giảng",
        dish: "Egg coffee",
        why: "Dessert pretending to be coffee. Order two immediately.",
      },
    ],
    note: "PLACEHOLDER — crossing the street is a trust exercise. Worth it.",
  },
  {
    city: "Da Nang",
    country: "Vietnam",
    mapCountry: "Vietnam",
    coordinates: [108.202, 16.054],
    year: 2026,
    magnet: { emoji: "🌉", description: "Dragon Bridge mid-fire-breath" },
    photo: "/cities/da-nang.jpg",
    restaurants: [
      {
        name: "Mì Quảng 1A",
        dish: "Mì quảng with everything",
        why: "The city's signature noodle, done the standard-setting way.",
      },
      {
        name: "Bánh Xèo Bà Dưỡng",
        dish: "Bánh xèo, wrapped at the table",
        why: "Sizzling crepes down an alley you'll doubt until you smell it.",
      },
      {
        name: "Con Market stalls",
        dish: "Whatever's frying loudest",
        why: "Lunch roulette with no losing numbers.",
      },
    ],
    note: "PLACEHOLDER — beach morning, dragon bridge by night.",
  },
  {
    city: "Ho Chi Minh City",
    country: "Vietnam",
    mapCountry: "Vietnam",
    coordinates: [106.66, 10.776],
    year: 2026,
    magnet: { emoji: "🛵", description: "A wave of scooters frozen in resin" },
    photo: "/cities/ho-chi-minh-city.jpg",
    restaurants: [
      {
        name: "Bánh Mì Huỳnh Hoa",
        dish: "The full bánh mì, everything on",
        why: "Heaviest, most opulent bánh mì in the country. Split one. Don't.",
      },
      {
        name: "The Lunch Lady",
        dish: "Whatever soup she's making today",
        why: "One rotating dish a day; the right answer is always yes.",
      },
      {
        name: "Cơm Tấm Ba Ghiền",
        dish: "Broken rice with the giant grilled chop",
        why: "A pork chop with its own gravitational field.",
      },
    ],
    note: "PLACEHOLDER — District 1 by day, food stalls by night.",
  },
  {
    city: "Seoul",
    country: "South Korea",
    mapCountry: "South Korea",
    coordinates: [126.978, 37.566],
    year: 2025,
    magnet: { emoji: "🏯", description: "Gyeongbokgung gate, mini enamel" },
    photo: "/cities/seoul.jpg",
    restaurants: [
      {
        name: "Gwangjang Market",
        dish: "Bindaetteok + makgeolli",
        why: "Mung bean pancake fried on a griddle the size of a car hood.",
      },
      {
        name: "Tosokchon",
        dish: "Samgyetang",
        why: "Whole-chicken ginseng soup in a hanok maze near the palace.",
      },
      {
        name: "Myeongdong Kyoja",
        dish: "Kalguksu and mandu",
        why: "Four things on the menu, all of them right.",
      },
      {
        name: "Hongdae Grill House", // PLACEHOLDER
        dish: "Samgyeopsal, cooked by whoever grabs the tongs first",
        why: "The banchan refills alone are a full meal.",
      },
    ],
    note: "PLACEHOLDER — swap with the real July trip recs when back.",
  },
  {
    city: "Tokyo",
    country: "Japan",
    mapCountry: "Japan",
    coordinates: [139.692, 35.69],
    year: 2024,
    magnet: { emoji: "🍣", description: "Lacquered sushi set, absurdly detailed" },
    photo: "/cities/tokyo.jpg",
    restaurants: [
      {
        name: "Fuunji",
        dish: "Tsukemen, dipping broth extra thick",
        why: "Ticket machine, eight seats, life-changing broth.",
      },
      {
        name: "Afuri",
        dish: "Yuzu shio ramen",
        why: "The bowl that proves ramen can be delicate.",
      },
      {
        name: "Tsukiji Outer Market",
        dish: "Tamagoyaki on a stick",
        why: "Sweet egg omelet at 8am beats every hotel breakfast.",
      },
      {
        name: "Depachika Basement", // PLACEHOLDER
        dish: "Whatever the katsu sando counter has left",
        why: "Department store basements are Japan's best restaurants.",
      },
    ],
    note: "PLACEHOLDER — konbini egg sandwiches deserve their reputation.",
  },
  {
    city: "Osaka",
    country: "Japan",
    mapCountry: "Japan",
    coordinates: [135.502, 34.694],
    year: 2024,
    magnet: { emoji: "🐙", description: "Takoyaki ball with a googly-eyed octopus" },
    photo: "/cities/osaka.jpg",
    restaurants: [
      {
        name: "Takoyaki Wanaka",
        dish: "Takoyaki, molten, patience required",
        why: "Roof-of-mouth hazard and completely worth it.",
      },
      {
        name: "Mizuno",
        dish: "Yamaimo-yaki okonomiyaki",
        why: "Dotonbori's honest line; watch it made on the flat-top.",
      },
      {
        name: "Kushikatsu Daruma",
        dish: "Kushikatsu — no double dipping",
        why: "The one rule in Osaka you never break.",
      },
      {
        name: "Rikuro's",
        dish: "Jiggly cheesecake, whole",
        why: "They stamp it, it wobbles, everyone films it, it's still delicious.",
      },
    ],
    note: "PLACEHOLDER — Osaka eats like Tokyo's louder, hungrier sibling.",
  },
  {
    city: "Taipei",
    country: "Taiwan",
    mapCountry: "Taiwan",
    coordinates: [121.565, 25.033],
    year: 2025,
    magnet: { emoji: "🧋", description: "Boba cup with a wobbly straw" },
    photo: "/cities/taipei.jpg",
    restaurants: [
      {
        name: "Din Tai Fung",
        dish: "Xiao long bao at the original",
        why: "Yes it's everywhere now. The Xinyi original still hits different.",
      },
      {
        name: "Shilin Night Market",
        dish: "Flame-torched beef cubes",
        why: "Follow the longest line with the most smoke.",
      },
      {
        name: "Fu Hang Dou Jiang",
        dish: "Salty soy milk with youtiao",
        why: "The breakfast line everyone tells you to skip and no one does.",
      },
      {
        name: "Ay-Chung",
        dish: "Flour-rice noodles, standing up",
        why: "No seats, no regrets, Ximending institution.",
      },
    ],
    note: "PLACEHOLDER — night markets ruined all other snacking forever.",
  },
  {
    city: "Hong Kong",
    country: "Hong Kong",
    mapCountry: "China",
    coordinates: [114.169, 22.319],
    year: 2025,
    magnet: { emoji: "⛴️", description: "Star Ferry crossing in painted tin" },
    photo: "/cities/hong-kong.jpg",
    restaurants: [
      {
        name: "Tim Ho Wan",
        dish: "Baked char siu bao",
        why: "The cheapest Michelin star on earth, and it tastes like it earned it.",
      },
      {
        name: "Australia Dairy Company",
        dish: "Scrambled egg toast + milk tea",
        why: "Brutal efficiency, perfect eggs, out in eleven minutes.",
      },
      {
        name: "Kam's Roast Goose",
        dish: "Roast goose, leg quarter",
        why: "Lacquered skin worth planning a day around.",
      },
      {
        name: "Mak's Noodle",
        dish: "Wonton noodles, small bowl",
        why: "The bowl is tiny on purpose. Order two.",
      },
    ],
    note: "PLACEHOLDER — the Peak at sunset, dai pai dong by dark.",
  },
];

// ---------------------------------------------------------------------------
// Derived helpers (no need to touch when adding cities)
// ---------------------------------------------------------------------------

/** Home first, then newest trips */
export const CITIES_NEWEST_FIRST = [...CITIES].sort((a, b) => {
  if (a.home !== b.home) return a.home ? -1 : 1;
  return b.year - a.year;
});

export const VISITED_MAP_COUNTRIES = new Set(CITIES.map((c) => c.mapCountry));

export const ALL_COUNTRIES = [...new Set(CITIES.map((c) => c.country))].sort();

export const ALL_YEARS = [
  ...new Set(CITIES.filter((c) => !c.home).map((c) => c.year)),
].sort((a, b) => b - a);

const latestTrip = [...CITIES]
  .filter((c) => !c.home)
  .sort((a, b) => b.year - a.year)[0];

export const STATS = {
  cities: CITIES.length,
  countries: ALL_COUNTRIES.length,
  restaurants: CITIES.reduce((n, c) => n + c.restaurants.length, 0),
  latest: latestTrip,
};

export function cityKey(c: City): string {
  return `${c.city}-${c.country}`;
}
