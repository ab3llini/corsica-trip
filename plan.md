# Corsica Road Trip — Website Brief for Claude Code

## Project goal

Build a **visually stunning, interactive road trip website** for a 7-day Corsica road trip (Aug 1–7, 2026) that can be shared as a GitHub Pages link.

Repo target: `~/repos/corsica-trip`
GitHub Pages URL pattern: `https://USERNAME.github.io/corsica-trip`

---

## Tech requirements

- **Vite** project (vanilla or React, your call — whatever renders cleanly)
- Proper multi-file structure (not a single blob HTML file)
- **Leaflet.js** for the interactive map — sticky on left, scrollable days on right. The map MUST render. Key fix: give `#map` an explicit pixel height (`height: 500px` or `calc(100vh - 64px)`), initialize inside `window.addEventListener('load', ...)`, and call `map.invalidateSize()` after mount.
- **GSAP + ScrollTrigger** for parallax hero and scroll-reveal animations
- Images from **Pexels CDN** — format: `https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&w=1200` — test that they load. Fallback to CSS gradients if a URL fails.
- Dark premium travel magazine aesthetic (see design tokens below)
- Mobile responsive
- `git init`, initial commit, `.nojekyll` file for GitHub Pages

---

## Design tokens

```css
--bg:       #06090f;
--bg2:      #0c1220;
--bg3:      #101828;
--text:     #e2e8f0;
--muted:    rgba(226,232,240,0.45);
--gold:     #c9a84c;
--teal:     #2ec4b6;
--coral:    #e8593a;
--green:    #4ade80;
```

Font: `Playfair Display` (headings, 900 weight) + `Inter` (body)

---

## Page sections (in order)

1. **Hero** — full-screen parallax, Corsica coast image, big title "Corsica. The Wild One.", pills with stats, CTA scroll button
2. **Stats bar** — 7 days / 800 km / 6+ beaches / 1218m highest pass / 50 min to Sardinia
3. **Route Explorer** — sticky Leaflet map (left) + scrollable day cards (right). As each day scrolls into view, map flies to that location (`map.flyTo`) and updates active marker. Scroll-spy via IntersectionObserver.
4. **Beaches** — 6-card grid with images, access badge (easy / shuttle boat)
5. **Getting There** — transport cards for Alberto (Dublin) and friend (Milano)
6. **Vehicle** — Golf with tassellati info (see below)
7. **Budget** — table breakdown per person
8. **Booking Checklist** — urgency-coded (NOW / THIS WEEK / JUNE)
9. **Tips** — 8 practical tip cards
10. **Footer** — links to ferry/flight booking sites

---

## Trip data

### The 7 days

```js
const DAYS = [
  {
    num: 1, date: 'Sat Aug 1', name: 'Bastia',
    lat: 42.7034, lng: 9.4503,
    color: '#c9a84c',
    img: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: 'Arrive, pick up the car, decompress. The old port at golden hour with a Pietra beer is the perfect start.',
    tags: ['food', 'views'],
    bullets: [
      'Walk the Vieux Port — fishing boats, old houses, aperitivo bars',
      'Terra Nova citadel — sea views, tight streets',
      'First Corsican dinner: charcuterie, brocciu, Nielluccio wine'
    ],
    highlight: "Don't underestimate Bastia. It's one of the most authentic towns on the island.",
    eat: 'A Casarella (citadel) or U Tianu',
    sleep: 'Bastia centre'
  },
  {
    num: 2, date: 'Sun Aug 2', name: 'Cap Corse',
    lat: 42.9800, lng: 9.4200,
    color: '#2ec4b6',
    img: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: "The full D80 loop. 120 km of Corsica's most dramatic coastal road — narrow, winding, sheer drops, spectacular.",
    tags: ['swim', 'views', 'drive'],
    bullets: [
      'Erbalunga — Genoese tower hamlet, perfect coffee stop',
      'Barcaggio — wild beach at the very tip. Crystal clear. Swim here.',
      'Centuri-Port — lobster lunch in a pink granite fishing village 🦞',
      'Nonza — black sand beach below a clifftop village'
    ],
    highlight: 'Centuri lobster is mandatory. The D80 is narrow — add 40% to Google Maps time.',
    eat: 'Centuri lobster lunch (€25–35) · Dinner Saint-Florent',
    sleep: 'Saint-Florent'
  },
  {
    num: 3, date: 'Mon Aug 3', name: 'Desert des Agriates',
    lat: 42.7100, lng: 9.2130,
    color: '#e8593a',
    img: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: "Shuttle boat from Saint-Florent to Saleccia — arguably the best beach in France. Then drive west to Calvi.",
    tags: ['swim', 'offroad'],
    bullets: [
      'Shuttle boat Saint-Florent → Saleccia (20 min, €30 return)',
      'Plage de Saleccia: white sand, turquoise water, total wilderness',
      'Plage de Loto next door — even more secluded',
      'Drive coast: Île Rousse for the night (pink granite, harbour)'
    ],
    highlight: "Saleccia is the best beach in France. The boat is actually better than the 4x4 piste.",
    boatNote: 'Boat from Saint-Florent: ~€30 return, 20 min. Departs multiple times per day in summer.',
    eat: 'Picnic at Saleccia · Dinner in Calvi or Île Rousse',
    sleep: 'Île Rousse or Calvi'
  },
  {
    num: 4, date: 'Tue Aug 4', name: 'Calanques de Piana',
    lat: 42.2450, lng: 8.6350,
    color: '#a855f7',
    img: 'https://images.pexels.com/photos/3601426/pexels-photo-3601426.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: "UNESCO red granite sea cliffs on the D81 — one of Europe's most dramatic coastal drives. Porto bay swim.",
    tags: ['views', 'swim', 'drive'],
    bullets: [
      'D81 Calanques de Piana — pull over constantly, the light is unreal',
      'Porto bay — Genoese tower, teal water, good swim spot',
      'Gorges de Spelunca — 2h walk, chestnut forest, medieval bridges'
    ],
    highlight: 'Afternoon light on the red granite turns everything golden. Take it slow on the D81.',
    eat: 'Piana — Le Clos des Amandiers · Ajaccio — Le Grand Café Napoléon',
    sleep: 'Piana or Ajaccio'
  },
  {
    num: 5, date: 'Wed Aug 5', name: 'Bavella + Solenzara',
    lat: 41.7762, lng: 9.2126,
    color: '#3b82f6',
    img: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: "Mountain granite spires at Col de Bavella, then plunge into Solenzara's emerald rock pools.",
    tags: ['views', 'swim', 'offroad'],
    bullets: [
      "Quick stop in Ajaccio (Napoleon's birthplace, lively market)",
      'Col de Bavella 1218m — Aiguilles granite spires, 1h loop trail',
      'Solenzara river — rock pools, natural waterslides, emerald water',
      'Fiumicelle section: locals swim here, totally photogenic'
    ],
    highlight: "Solenzara rock pools are Corsica's best-kept secret. Don't skip it.",
    eat: 'Snack at Bavella pass · Dinner Porto Vecchio old town',
    sleep: 'Porto Vecchio'
  },
  {
    num: 6, date: 'Thu Aug 6', name: 'Palombaggia + Bonifacio',
    lat: 41.4870, lng: 9.2147,
    color: '#10b981',
    img: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: "Corsica's most famous beach in the morning, then its most spectacular town in the evening.",
    tags: ['swim', 'views', 'food'],
    bullets: [
      'Palombaggia — white sand, pink rocks, umbrella pines (arrive before 10am)',
      'Optional: Plage de Petit Sperone (secluded cove, 10 min)',
      'Bonifacio citadel — medieval town perched on 70m white limestone cliffs',
      "Escalier du Roi d'Aragon — 187 steps carved into the cliff face",
      'Sea caves kayak tour (€15–25) or drinks on the ramparts'
    ],
    highlight: "Arrive at Palombaggia before 9am. Bonifacio at sunset with a pastis is the trip's best moment.",
    eat: 'Bonifacio — Chez Marco (seafood, sea views)',
    sleep: 'Bonifacio'
  },
  {
    num: 7, date: 'Fri Aug 7', name: 'Bonifacio → Sardinia',
    lat: 41.3871, lng: 9.1594,
    color: '#f59e0b',
    img: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: 'Morning ferry across the Bouches de Bonifacio. 50 minutes. Another island, another adventure.',
    tags: ['drive'],
    bullets: [
      'Final coffee and croissant in Bonifacio',
      'Ferry: Bonifacio → Santa Teresa di Gallura (first departure ~07:00)',
      '50 minutes across the Bouches de Bonifacio',
      'Alberto: same ferry, or fly home from Figari airport (25 min from Bonifacio)'
    ],
    highlight: "You can see Sardinia from Bonifacio's cliffs. The crossing feels like a reward.",
    eat: 'Pack a breakfast — early departure',
    sleep: 'Sardinia 🇮🇹'
  }
];
```

### Beaches

```js
const BEACHES = [
  {
    name: 'Plage de Saleccia', loc: 'Agriates Desert · North',
    emoji: '🏜️',
    desc: "Widely called the best beach in France. White sand, turquoise water, total wilderness.",
    access: 'boat', accessLabel: 'Shuttle boat (€30)',
    img: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    name: 'Barcaggio', loc: 'Cap Corse · North tip',
    emoji: '💎',
    desc: "Remote beach at the very tip of Cap Corse. Crystal-clear water, rugged landscape.",
    access: 'easy', accessLabel: 'Road + short walk',
    img: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    name: 'Porto Bay', loc: 'Porto · West coast',
    emoji: '🏔️',
    desc: "Dramatic teal bay framed by a Genoese tower and red granite cliffs.",
    access: 'easy', accessLabel: 'Road access',
    img: 'https://images.pexels.com/photos/3601426/pexels-photo-3601426.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    name: 'Solenzara River Pools', loc: 'East coast',
    emoji: '💧',
    desc: "Natural rock pools and waterslides carved by the Solenzara river. Freshwater, emerald green.",
    access: 'easy', accessLabel: 'Road (Fiumicelle)',
    img: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    name: 'Palombaggia', loc: 'Porto Vecchio · South',
    emoji: '🌴',
    desc: "Corsica's most iconic beach. White sand, pink granite boulders, umbrella pines.",
    access: 'easy', accessLabel: 'Road (arrive early)',
    img: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    name: 'Petit Sperone', loc: 'Bonifacio · South tip',
    emoji: '🦅',
    desc: "Secluded cove near Bonifacio. Less crowded than Palombaggia. Views of the Bouches.",
    access: 'easy', accessLabel: 'Short walk',
    img: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];
```

### Budget

| Item | Low | High | Notes |
|---|---|---|---|
| ✈️ Alberto: Flight Dublin → Bastia | €180 | €350 | Book now — Skyscanner / Google Flights |
| ⛴️ Friend: Ferry Livorno → Bastia (foot passenger) | €60 | €100 | Add car: +€100–180 · mobylines.com |
| 🚗 Car rental 4x4 (if not using Golf, per person) | €300 | €450 | Skip if using friend's Golf |
| 🏠 Accommodation (6 nights, shared Airbnb) | €360 | €600 | €60–100/person/night |
| 🍽️ Food (€50–70/day) | €350 | €490 | Cook 1 meal/day saves €100+ |
| ⛽ Fuel in Corsica (~€2/L) | €40 | €60 | Per person, split 2 ways |
| 🎟️ Activities (boats, caves) | €60 | €120 | Saleccia boat €30, kayak €25 |
| ⛴️ Bonifacio → Santa Teresa (foot) | €20 | €45 | With car: €80–100 |
| **Total with Golf** | **€1,070** | **—** | If booked early |
| **Total range** | **€1,070** | **€2,215** | — |

### Booking checklist

| Urgency | Item | Price |
|---|---|---|
| 🔴 NOW | Alberto: Flight DUB → Bastia (BIA) · Sat Aug 1 | €180–350 |
| 🔴 NOW | Friend: Ferry + car Livorno → Bastia · Jul 31 night | €160–280 total |
| 🔴 NOW | Optional: 4x4 rental at Bastia airport | €600–900/week |
| 🟡 THIS WEEK | 6× Airbnbs: Bastia, Saint-Florent, Calvi/Île Rousse, Piana/Ajaccio, Porto Vecchio, Bonifacio | €700–1,200 total |
| 🟢 JUNE | Bonifacio → Santa Teresa ferry (Aug 7) · ferryscanner.com | €17–45 pp |
| 🟢 JUNE | Saint-Florent → Saleccia shuttle boat · Les Bateliers de l'Agriates | €30 return |

---

## Getting there

### Alberto (Dublin → Corsica)
- Fly **Dublin (DUB) → Bastia (BIA)**: Ryanair / Air France / Aer Lingus, often via CDG or FCO
- ~4–6h total, cost **€180–350** one-way in August
- Book immediately on Skyscanner

### Friend (Milano → Corsica, with car)
- **Option A (recommended)**: Drive to Livorno (~2.5h), night ferry to Bastia (~5h crossing). Moby Lines / Corsica Ferries. Cost: **€60–100 pp + €100–180 car**. Night crossing departs ~22:00, arrives ~04:30.
- **Option B**: Drive to Genova (~1.5h), same crossing. Slightly pricier.
- Book immediately: mobylines.com or corsicaferries.com

### End: Bonifacio → Sardinia (Aug 7)
- **Bonifacio → Santa Teresa di Gallura**: Moby Lines / Ichnusa Lines / Corsica Ferries
- 50 min crossing, first departure ~07:00
- Cost: **€17–45 foot passenger**, ~€80–100 with car
- Book June: ferryscanner.com or ferryhopper.com

---

## Vehicle

### Golf with pneumatici tassellati (all-terrain tires) ✅
- **Tassellati = all-terrain / knobby tires. 100% legal in France year-round.** (Not to be confused with pneumatici chiodati = studded winter tires, which ARE banned in summer.)
- Great for Corsica's gravel roads, mountain passes, minor piste tracks
- Ground clearance ~150mm — fine for 90% of this route
- D80 Cap Corse, D81 Piana, Col de Bavella road, Solenzara: all fine ✅
- **Agriates Desert piste to Saleccia**: risky for a Golf — take the shuttle boat from Saint-Florent instead (€30, 20 min, better experience)

### Rent 4x4 instead (optional upgrade)
- Dacia Duster, Jeep Renegade — pick up at Bastia airport
- ~€600–900/week total → €300–450 per person
- **Must book immediately** — August sells out
- Sixt, Europcar, Corsica Car Rental at BIA airport

---

## Practical tips

1. **Roads**: Add 40% to Google Maps times. D80 and D81 are narrow with sheer drops. No overtaking.
2. **Fuel**: Fill up in every main town. Remote areas have no stations for 50+ km. ~€1.90–2.10/L.
3. **Beach parking**: Full by 9am in August. Arrive before 9 or after 3pm.
4. **Offline maps**: Download Google Maps offline before heading into mountains. Signal is patchy.
5. **Cash**: Many restaurants and markets are cash-only. Keep €150–200 on hand.
6. **What to eat**: Prisuttu, lonzu, coppa, figatellu (charcuterie), brocciu cheese, grilled loup. Nielluccio red wine, Vermentino white.
7. **Sea temp**: 24–26°C in August. Check locally for méduses (jellyfish) in August.
8. **Language**: French + some Italian/Corsican. A few words of French open doors.

---

## Map route coordinates (in order)

```js
// Leaflet polyline route — counterclockwise Bastia → Bonifacio
const ROUTE = [
  [42.7034, 9.4503],  // Bastia
  [42.9800, 9.4200],  // Cap Corse
  [42.6800, 9.3050],  // Saint-Florent
  [42.7100, 9.2130],  // Saleccia / Agriates
  [42.6325, 8.9389],  // Île Rousse / Calvi
  [42.2450, 8.6350],  // Calanques de Piana
  [41.9267, 8.7369],  // Ajaccio
  [41.7762, 9.2126],  // Col de Bavella
  [41.8530, 9.3930],  // Solenzara
  [41.5887, 9.2799],  // Porto Vecchio
  [41.5264, 9.3247],  // Palombaggia
  [41.3871, 9.1594],  // Bonifacio
];
```

Map tile (dark, looks great): `https://{s}.basemaps.cartocdn.com/dark_matter/{z}/{x}/{y}{r}.png`

---

## Map rendering fix (critical)

Previous attempts failed because the map container had no explicit height in a flex layout. Fix:

```css
/* The sticky container */
.map-sticky {
  position: sticky;
  top: 64px;
  height: calc(100vh - 64px);
  width: 100%;
}

/* The map div itself — must have explicit pixel height */
#map {
  width: 100%;
  height: 100%;
  min-height: 400px;
}
```

```js
// Init only after DOM + all resources are loaded
window.addEventListener('load', () => {
  const map = L.map('map', { zoomControl: false }).setView([42.0, 9.1], 8);
  // ... add tiles, markers, etc.
  // Force size recalculation after a brief delay
  setTimeout(() => map.invalidateSize(), 100);
});
```

---

## Suggested file structure

```
corsica-trip/
├── index.html        ← HTML structure only
├── style.css         ← all CSS
├── data.js           ← trip data (DAYS, BEACHES, BUDGET, etc.)
├── app.js            ← map init, render logic, GSAP animations
├── .nojekyll         ← prevents GitHub Pages Jekyll processing
└── README.md         ← GitHub Pages deploy instructions
```

No bundler needed — plain `<script>` tags with `defer`, Leaflet + GSAP from CDN.

---

## Footer links

- Ferry booking: https://www.ferryhopper.com/en/ferries/france/corsica
- Flights: https://www.skyscanner.ie
- Airbnb Corsica: https://www.airbnb.com/corsica-france/stays
- Corsica guide: https://corsicalovers.fr/en/