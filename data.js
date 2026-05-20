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
      'Centuri-Port — lobster lunch in a pink granite fishing village',
      'Nonza — black sand beach below a clifftop village'
    ],
    highlight: 'Centuri lobster is mandatory. The D80 is narrow — add 40% to Google Maps time.',
    eat: 'Centuri lobster lunch (€25–35) · Dinner Saint-Florent',
    sleep: 'Saint-Florent'
  },
  {
    num: 3, date: 'Mon Aug 3', name: 'Désert des Agriates',
    lat: 42.7100, lng: 9.2130,
    color: '#e8593a',
    img: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1200',
    desc: "Shuttle boat from Saint-Florent to Saleccia — arguably the best beach in France. Then drive west toward Calvi.",
    tags: ['swim', 'offroad'],
    bullets: [
      'Shuttle boat Saint-Florent → Saleccia (20 min, €30 return)',
      'Plage de Saleccia: white sand, turquoise water, total wilderness',
      'Plage de Loto next door — even more secluded',
      'Drive coast: Île Rousse for the night (pink granite, harbour)'
    ],
    highlight: "Saleccia is the best beach in France. The boat beats the 4x4 piste every time.",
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
    sleep: 'Sardinia'
  }
];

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

const ROUTE = [
  [42.7034, 9.4503],
  [42.9800, 9.4200],
  [42.6800, 9.3050],
  [42.7100, 9.2130],
  [42.6325, 8.9389],
  [42.2450, 8.6350],
  [41.9267, 8.7369],
  [41.7762, 9.2126],
  [41.8530, 9.3930],
  [41.5887, 9.2799],
  [41.5264, 9.3247],
  [41.3871, 9.1594],
];

const BUDGET_ROWS = [
  { icon: '✈️', item: 'Alberto: Flight Dublin → Bastia', low: '€180', high: '€350', note: 'Book now — Skyscanner / Google Flights' },
  { icon: '⛴️', item: 'Friend: Ferry Livorno → Bastia (foot)', low: '€60', high: '€100', note: 'Add car: +€100–180 · mobylines.com' },
  { icon: '🚗', item: 'Car rental 4x4 (if not using Golf, per person)', low: '€300', high: '€450', note: 'Skip if using friend\'s Golf' },
  { icon: '🏠', item: 'Accommodation (6 nights, shared Airbnb)', low: '€360', high: '€600', note: '€60–100/person/night' },
  { icon: '🍽️', item: 'Food (€50–70/day)', low: '€350', high: '€490', note: 'Cook 1 meal/day saves €100+' },
  { icon: '⛽', item: 'Fuel in Corsica (~€2/L)', low: '€40', high: '€60', note: 'Per person, split 2 ways' },
  { icon: '🎟️', item: 'Activities (boats, caves, kayak)', low: '€60', high: '€120', note: 'Saleccia boat €30, kayak €25' },
  { icon: '⛴️', item: 'Bonifacio → Santa Teresa (foot)', low: '€20', high: '€45', note: 'With car: €80–100' },
];

const CHECKLIST = [
  { urgency: 'now', label: 'NOW', item: 'Alberto: Flight DUB → Bastia (BIA) · Sat Aug 1', price: '€180–350' },
  { urgency: 'now', label: 'NOW', item: "Friend: Ferry + car Livorno → Bastia · Jul 31 night", price: '€160–280' },
  { urgency: 'now', label: 'NOW', item: 'Optional: 4x4 rental at Bastia airport — August sells out', price: '€600–900/wk' },
  { urgency: 'week', label: 'THIS WEEK', item: '6× Airbnbs: Bastia, Saint-Florent, Calvi/Île Rousse, Piana/Ajaccio, Porto Vecchio, Bonifacio', price: '€700–1,200 total' },
  { urgency: 'june', label: 'JUNE', item: 'Bonifacio → Santa Teresa ferry (Aug 7) · ferryscanner.com', price: '€17–45 pp' },
  { urgency: 'june', label: 'JUNE', item: "Saint-Florent → Saleccia shuttle boat · Les Bateliers de l'Agriates", price: '€30 return' },
];

const TIPS = [
  { icon: '🛣️', title: 'Roads', body: 'Add 40% to Google Maps times. D80 and D81 are narrow with sheer drops. No overtaking.' },
  { icon: '⛽', title: 'Fuel', body: 'Fill up in every main town. Remote areas have no stations for 50+ km. ~€1.90–2.10/L.' },
  { icon: '🌅', title: 'Beach Parking', body: 'Full by 9am in August. Arrive before 9 or after 3pm — then the light is better anyway.' },
  { icon: '📵', title: 'Offline Maps', body: 'Download Google Maps offline before heading into mountains. Signal is patchy in the interior.' },
  { icon: '💶', title: 'Cash', body: 'Many restaurants and markets are cash-only. Keep €150–200 on hand at all times.' },
  { icon: '🧀', title: 'What to Eat', body: 'Prisuttu, lonzu, coppa, figatellu (charcuterie), brocciu cheese, grilled loup. Nielluccio red, Vermentino white.' },
  { icon: '🌊', title: 'Sea Temp', body: '24–26°C in August. Check locally for méduses (jellyfish) — they appear in warm August waters.' },
  { icon: '🗣️', title: 'Language', body: 'French + some Italian/Corsican. A few words of French open doors. Italian also works well.' },
];
