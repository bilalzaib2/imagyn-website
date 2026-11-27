import type { StillLifePalette, StillLifeSubject } from "./StillLife";
import type { ThemeId } from "./appearance";

// Five demonstration storefronts, one per kind of store a merchant is likely to recognise
// their own in. Every one is fictional: the store names, the products and the reviews exist
// only so a widget has something realistic to sit in. The page says so beside every
// demonstration ("Sample store and reviews, for demonstration").
//
// A storefront here is two separate things, deliberately kept apart the way they are in
// reality:
//   * the STORE's own look (its page colours, its buttons, its product imagery) — what the
//     merchant's theme provides; and
//   * the THEME the review widgets start from — one of Brand Studio's five real themes,
//     chosen to suit that store. The visitor can change it; the store's look stays put.

export interface DemoReview {
  name: string;
  date: string;
  rating: number;
  verified: boolean;
  title: string;
  body: string;
  helpful: number;
  /** Customer photos, drawn (see StillLife). */
  media?: StillLifeSubject[];
  reply?: string;
}

export interface DemoStorefront {
  id: "fashion" | "beauty" | "home" | "wellness" | "electronics";
  /** The tab label. */
  industry: string;
  store: string;
  domain: string;
  nav: string[];
  product: { name: string; price: string; blurb: string; subject: StillLifeSubject };
  /** The store's own page chrome. */
  page: { background: string; text: string; muted: string; rule: string; buttonBg: string; buttonText: string; radius: number };
  palette: StillLifePalette;
  /** Whether the store's wordmark is set in capitals, the one typographic lever a wordmark has here. */
  wordmark: "caps" | "lower" | "title";
  theme: ThemeId;
  rating: { average: string; count: number; verified: number; histogram: [number, number, number, number, number] };
  aiSummary: string;
  /** The store-wide AI summary, across every product (the Store AI Summary block). */
  storeSummary: string;
  /** A collection page's worth of products. A count of 0 renders no badge, as on a store. */
  catalog: { name: string; price: string; subject: StillLifeSubject; rating: number; count: number }[];
  reviews: DemoReview[];
}

export const STOREFRONTS: DemoStorefront[] = [
  {
    id: "home",
    industry: "Home and lifestyle",
    store: "Hearth & Hue",
    domain: "hearthandhue.example",
    nav: ["Kitchen", "Table", "Living", "Journal"],
    product: {
      name: "Stoneware Mug",
      price: "$28.00",
      blurb: "Hand-glazed stoneware, 350 ml. Dishwasher safe.",
      subject: "mug",
    },
    page: { background: "#fbfaf7", text: "#23211d", muted: "#6f6a60", rule: "#e7e2d8", buttonBg: "#23211d", buttonText: "#ffffff", radius: 10 },
    palette: { ground: "#ece5d8", floor: "#f6f1e7", body: "#8a6f4e", deep: "#3d3327", light: "#fbfaf7", accent: "#c9a25a" },
    wordmark: "title",
    theme: "amber",
    rating: { average: "4.9", count: 128, verified: 112, histogram: [96, 21, 7, 3, 1] },
    aiSummary:
      "Customers consistently praise the weight and the glaze, and say it keeps coffee warm longer than expected. A few mention the handle is on the small side.",
    storeSummary:
      "Across the shop, customers single out the glaze and the weight of the stoneware, and describe careful packaging. The most common request is more colourways.",
    catalog: [
      { name: "Stoneware Mug", price: "$28.00", subject: "mug", rating: 5, count: 129 },
      { name: "Linen Table Runner", price: "$42.00", subject: "tote", rating: 5, count: 64 },
      { name: "Olive Pot, Small", price: "$36.00", subject: "plant", rating: 4, count: 38 },
      { name: "Hearth Candle", price: "$24.00", subject: "candle", rating: 5, count: 0 },
    ],
    reviews: [
      {
        name: "Maya K.",
        date: "Nov 12, 2026",
        rating: 5,
        verified: true,
        title: "The one I reach for every morning",
        body: "Heavier than it looks in the best way, and the glaze is even prettier in person. Bought two more as gifts.",
        helpful: 18,
        media: ["mug", "plant"],
        reply: "Thank you, Maya. The second colourway arrives next month if you are still gifting.",
      },
      {
        name: "Jonas P.",
        date: "Nov 3, 2026",
        rating: 5,
        verified: true,
        title: "Keeps heat, survives the dishwasher",
        body: "Three weeks of daily use and it still looks new. Arrived well packed, two days early.",
        helpful: 9,
      },
      {
        name: "Sofia R.",
        date: "Oct 28, 2026",
        rating: 4,
        verified: false,
        title: "Lovely, slightly small handle",
        body: "Beautiful mug. My partner finds the handle a little tight, but for me it is perfect.",
        helpful: 4,
      },
    ],
  },
  {
    id: "fashion",
    industry: "Fashion and apparel",
    store: "Maren",
    domain: "maren.example",
    nav: ["New", "Bags", "Outerwear", "Sale"],
    product: {
      name: "Field Canvas Tote",
      price: "$64.00",
      blurb: "Waxed 18 oz canvas with leather-trim straps.",
      subject: "tote",
    },
    page: { background: "#ffffff", text: "#111111", muted: "#6b6b6b", rule: "#e6e6e6", buttonBg: "#111111", buttonText: "#ffffff", radius: 0 },
    palette: { ground: "#d9d6cf", floor: "#ecebe6", body: "#8c8a83", deep: "#1c1c1a", light: "#f7f6f2", accent: "#8c8a83" },
    wordmark: "caps",
    theme: "ink",
    rating: { average: "4.8", count: 342, verified: 301, histogram: [264, 52, 16, 7, 3] },
    aiSummary:
      "Reviewers describe the canvas as sturdy and roomy enough for a laptop and a change of clothes. Several note the straps soften after the first few weeks.",
    storeSummary:
      "Customers describe Maren pieces as sturdy and well finished, and say they soften with wear. Sizing questions come up most on outerwear.",
    catalog: [
      { name: "Field Canvas Tote", price: "$64.00", subject: "tote", rating: 5, count: 342 },
      { name: "Market Bag", price: "$48.00", subject: "tote", rating: 5, count: 117 },
      { name: "Wool Beanie", price: "$32.00", subject: "plant", rating: 4, count: 58 },
      { name: "Travel Pouch", price: "$26.00", subject: "serum", rating: 5, count: 0 },
    ],
    reviews: [
      {
        name: "Priya N.",
        date: "Nov 14, 2026",
        rating: 5,
        verified: true,
        title: "Sturdy and roomy",
        body: "Carries a 15-inch laptop, a water bottle and a jumper without sagging. The wax finish shrugs off rain.",
        helpful: 31,
        media: ["tote"],
      },
      {
        name: "Daniel O.",
        date: "Nov 6, 2026",
        rating: 5,
        verified: true,
        title: "Great everyday bag",
        body: "Stiff for the first week, then it breaks in beautifully. Stitching is impeccable.",
        helpful: 12,
      },
      {
        name: "Elena V.",
        date: "Oct 30, 2026",
        rating: 4,
        verified: true,
        title: "Wish it had an inner pocket",
        body: "Love the shape and the colour. One small zip pocket inside would make it perfect.",
        helpful: 8,
      },
    ],
  },
  {
    id: "beauty",
    industry: "Beauty and skincare",
    store: "Solène",
    domain: "solene.example",
    nav: ["Skincare", "Body", "Sets", "About"],
    product: {
      name: "Renewal Face Serum",
      price: "$48.00",
      blurb: "Niacinamide and squalane, 30 ml. Fragrance free.",
      subject: "serum",
    },
    page: { background: "#fff8f6", text: "#2a1119", muted: "#7d5b63", rule: "#f1dcd9", buttonBg: "#2a1119", buttonText: "#fff8f6", radius: 999 },
    palette: { ground: "#f3d5d2", floor: "#fbecea", body: "#c98a8f", deep: "#6e2f3c", light: "#fff8f6", accent: "#e7b8a4" },
    wordmark: "title",
    theme: "rose",
    rating: { average: "4.7", count: 219, verified: 188, histogram: [158, 41, 12, 5, 3] },
    aiSummary:
      "Customers report a lighter texture than most serums and visible evenness within a few weeks. A small number with very dry skin layer a moisturiser on top.",
    storeSummary:
      "Shoppers mention gentle, fragrance-free formulas and visible results within a few weeks. Several with dry skin pair the serums with a moisturiser.",
    catalog: [
      { name: "Renewal Face Serum", price: "$48.00", subject: "serum", rating: 5, count: 219 },
      { name: "Calm Night Balm", price: "$38.00", subject: "candle", rating: 5, count: 96 },
      { name: "Hydra Mist", price: "$24.00", subject: "serum", rating: 4, count: 41 },
      { name: "Gift Set", price: "$86.00", subject: "tote", rating: 5, count: 0 },
    ],
    reviews: [
      {
        name: "Amelia R.",
        date: "Nov 10, 2026",
        rating: 5,
        verified: true,
        title: "Glows in a week",
        body: "Absorbs fast, with no sticky finish. My skin looks more even after seven days of evening use.",
        helpful: 27,
        media: ["serum", "candle"],
      },
      {
        name: "Hana S.",
        date: "Nov 1, 2026",
        rating: 5,
        verified: true,
        title: "Finally fragrance free",
        body: "Sensitive skin here and no reaction at all. A little goes a long way.",
        helpful: 14,
      },
      {
        name: "Camille D.",
        date: "Oct 22, 2026",
        rating: 4,
        verified: true,
        title: "Good, needs a moisturiser after",
        body: "Lovely serum. On its own it is not quite enough for my dry cheeks in winter.",
        helpful: 6,
      },
    ],
  },
  {
    id: "wellness",
    industry: "Health and wellness",
    store: "Rootwell",
    domain: "rootwell.example",
    nav: ["Rituals", "Home", "Gifts", "Learn"],
    product: {
      name: "Evening Calm Candle",
      price: "$32.00",
      blurb: "Soy wax with cedar and chamomile. 45 hour burn.",
      subject: "candle",
    },
    page: { background: "#f5f7f3", text: "#13251f", muted: "#51645b", rule: "#dbe3da", buttonBg: "#1f4d3d", buttonText: "#ffffff", radius: 8 },
    palette: { ground: "#cfe0d2", floor: "#e7efe7", body: "#7fa489", deep: "#1e3d35", light: "#faf8f3", accent: "#d7be6a" },
    wordmark: "lower",
    theme: "forest",
    rating: { average: "4.9", count: 96, verified: 84, histogram: [81, 10, 3, 1, 1] },
    aiSummary:
      "Reviewers call the scent calm and not overpowering, and several say it burns evenly to the end. One or two wanted a stronger throw in large rooms.",
    storeSummary:
      "Reviewers describe Rootwell scents as calm and natural, and say candles burn evenly. A few would like stronger scent throw in larger rooms.",
    catalog: [
      { name: "Evening Calm Candle", price: "$32.00", subject: "candle", rating: 5, count: 96 },
      { name: "Morning Ritual Set", price: "$58.00", subject: "mug", rating: 5, count: 44 },
      { name: "Desk Plant Kit", price: "$29.00", subject: "plant", rating: 4, count: 27 },
      { name: "Linen Spray", price: "$22.00", subject: "serum", rating: 5, count: 0 },
    ],
    reviews: [
      {
        name: "Noor A.",
        date: "Nov 9, 2026",
        rating: 5,
        verified: true,
        title: "Calm without being heavy",
        body: "Cedar first, then something soft underneath. Burns clean and even, with no tunnelling.",
        helpful: 11,
        media: ["candle", "plant"],
      },
      {
        name: "Tomas L.",
        date: "Oct 31, 2026",
        rating: 5,
        verified: true,
        title: "Part of the evening now",
        body: "Lit it every night for a month and there is still a third left. Lovely vessel too.",
        helpful: 7,
      },
      {
        name: "Ines M.",
        date: "Oct 19, 2026",
        rating: 4,
        verified: false,
        title: "Subtle in a big room",
        body: "Perfect for a bedroom. In our open living space it is a bit too gentle.",
        helpful: 3,
      },
    ],
  },
  {
    id: "electronics",
    industry: "Electronics and accessories",
    store: "Nocturne",
    domain: "nocturne.example",
    nav: ["Headphones", "Speakers", "Cables", "Support"],
    product: {
      name: "Arc Wireless Headphones",
      price: "$189.00",
      blurb: "40 hours of battery, adaptive noise cancelling.",
      subject: "headphones",
    },
    page: { background: "#0c0c10", text: "#f4f4f5", muted: "#a1a1aa", rule: "#26262e", buttonBg: "#f4f4f5", buttonText: "#0c0c10", radius: 12 },
    palette: { ground: "#1b1b22", floor: "#121217", body: "#d4d4d8", deep: "#3f3f46", light: "#f4f4f5", accent: "#f5b544" },
    wordmark: "caps",
    theme: "midnight",
    rating: { average: "4.6", count: 512, verified: 467, histogram: [352, 108, 31, 13, 8] },
    aiSummary:
      "Customers highlight battery life and comfort over long sessions. Noise cancelling is rated strong on flights; a few find the companion app slow to connect.",
    storeSummary:
      "Customers rate battery life and comfort highly across the range. Connection time in the companion app is the most frequent complaint.",
    catalog: [
      { name: "Arc Wireless Headphones", price: "$189.00", subject: "headphones", rating: 5, count: 512 },
      { name: "Arc Lite", price: "$129.00", subject: "headphones", rating: 4, count: 208 },
      { name: "Travel Case", price: "$34.00", subject: "tote", rating: 5, count: 76 },
      { name: "USB-C Cable", price: "$19.00", subject: "serum", rating: 5, count: 0 },
    ],
    reviews: [
      {
        name: "Kenji T.",
        date: "Nov 13, 2026",
        rating: 5,
        verified: true,
        title: "Battery just keeps going",
        body: "Charged once in two weeks of commuting. Comfortable for a full working day.",
        helpful: 42,
        media: ["headphones"],
      },
      {
        name: "Laura B.",
        date: "Nov 4, 2026",
        rating: 5,
        verified: true,
        title: "Quiet on a long-haul flight",
        body: "Engine noise all but disappears. Folding case is compact and solid.",
        helpful: 19,
      },
      {
        name: "Marc W.",
        date: "Oct 27, 2026",
        rating: 4,
        verified: true,
        title: "Great sound, app is slow",
        body: "Sound and fit are excellent. The app takes a few seconds to find them each time.",
        helpful: 15,
        reply: "Thanks, Marc. A firmware update addressing connection time is rolling out this month.",
      },
    ],
  },
];

export const getStorefront = (id: DemoStorefront["id"]): DemoStorefront =>
  STOREFRONTS.find((store) => store.id === id) ?? STOREFRONTS[0];
