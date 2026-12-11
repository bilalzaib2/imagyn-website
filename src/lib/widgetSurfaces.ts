// Source of truth for the widget ecosystem hub at /widgets and each detail page at
// /widgets/[slug]. Every entry here is a real Shopify theme app block that ships in the
// imagyn-review-widgets extension (a separate codebase), kept in sync by hand with the app's
// own catalog (app/components/widgets/widgetCatalog.shared.ts) — ten blocks, the same ten the
// merchant sees in the app.
export interface WidgetSurface {
  slug: string;
  name: string;
  summary: string;
  description: string;
  placement: string;
  capabilities: string[];
  /** Omitted for the widgets included on every plan. "pro" renders the plan label on the
   *  hub, the detail page and the pricing table — set it only when the app genuinely gates
   *  the widget server-side, so the marketing claim and the entitlement can't drift apart. */
  plan?: "pro";
}

export const WIDGET_SURFACES: WidgetSurface[] = [
  {
    slug: "product-reviews",
    name: "Product Reviews Widget",
    summary: "The full review experience on a product page: summary, histogram, review list and a write a review form.",
    description:
      "The complete review experience for a single product: an average rating summary, a star by star histogram, the full list of approved reviews with photos and videos, and a write a review form for the next customer. This is the block most stores add first, and the one every other widget's data ultimately comes from.",
    placement: "A product page, usually just below the buy box or in its own tab.",
    capabilities: [
      "Rating summary and star by star histogram",
      "Full review list with photos, video and merchant replies",
      "A write a review form, right on the page",
      "Every color, radius and type choice comes from Brand Studio",
    ],
  },
  {
    slug: "rating-badge",
    name: "Product Rating Badge",
    summary: "A compact star and count signal placed near the buy box, for shoppers who never scroll to the review list.",
    description:
      "A small, compact signal, star rating and review count, placed wherever a shopper decides whether to keep looking: right near the price and buy button. It links straight down to the full Product Reviews Widget for anyone who wants to read more.",
    placement: "A product page, directly above or below the price and buy button.",
    capabilities: [
      "Star rating and review count in one compact line",
      "Links straight to the full review list on the same page",
      "Renders nothing on a product with zero reviews, never a fabricated placeholder",
    ],
  },
  {
    slug: "collection-rating-badges",
    name: "Collection Rating Badge",
    summary: "Star ratings on every product card across your collection and search grids.",
    description:
      "The same rating signal as the Product Rating Badge, placed on every product card in a collection grid, featured section or search results page, so a shopper sees social proof before they even click into a product.",
    placement: "Collection pages, featured collection sections, and search result grids.",
    capabilities: [
      "Star rating and count on every product card in a grid",
      "Works across collection, featured collection and search result templates",
      "Skips a product card entirely if it has no reviews yet",
    ],
  },
  {
    slug: "review-carousel",
    name: "Review Carousel",
    summary: "A store wide, scrollable showcase of your best real reviews, typically placed on the homepage.",
    description:
      "A scrollable, store wide showcase of your best approved reviews, pulled from across your whole catalog rather than one product. Most stores place it on the homepage as a trust moment before a shopper has picked a product yet.",
    placement: "Typically the homepage, or any page section that accepts an app block.",
    capabilities: [
      "Pulls approved reviews from across your entire catalog",
      "Scrollable card layout, styled through Brand Studio",
      "Choose which fields show: rating, photo, reviewer name and more",
    ],
  },
  {
    slug: "video-reviews-carousel",
    name: "Video Reviews Carousel",
    summary: "A swipeable row of real customer video reviews, vertical first and tap to play.",
    description:
      "Customer video, shown the way people already watch it: a horizontal row of vertical clips a shopper can swipe through and tap to play. Each card pairs the video with that customer's rating, their words and the product they actually bought, so a shopper sees the product in use and the context around it in one place. Nothing autoplays, and only one clip plays at a time.",
    placement: "Typically the homepage, or any page section that accepts an app block.",
    plan: "pro",
    capabilities: [
      "Only approved reviews that genuinely have a video",
      "Vertical first cards, tap to play, one at a time",
      "Rating, review text, verified badge and product link on every card",
      "Light or dark, with every other style choice from Brand Studio",
    ],
  },
  {
    slug: "store-reviews",
    name: "Store Reviews",
    summary: "A store wide rollup of your real product review ratings, not a separate review type.",
    description:
      "A store wide summary: your overall rating and histogram, rolled up from every real, approved product review in your store. Imagyn has no separate store level review submission, every review is still tied to a specific product, so this block is an honest rollup of that real data, never a fabricated store rating. It links a shopper to your full product catalog to write a review for the product they actually bought.",
    placement: "Typically the homepage or an about page, as a store wide trust summary.",
    capabilities: [
      "Overall rating and histogram, rolled up from real product reviews",
      "Links to your product catalog. There is no separate store level review form",
    ],
  },
  {
    slug: "floating-reviews",
    name: "Floating Reviews",
    summary: "A reviews tab on every page that opens your rating, distribution and recent reviews in a drawer.",
    description:
      "A small tab fixed to the edge of every storefront page. Opening it slides in a drawer with your rating, the star distribution and recent reviews, so a shopper can check what customers think without leaving the page they are on. On a product page the drawer shows that product's reviews; everywhere else it shows your store's. It is an app embed, enabled once in the Shopify Theme Editor.",
    placement: "Every page of the storefront, as an app embed rather than a section block.",
    capabilities: [
      "A fixed tab showing your rating and review count",
      "A drawer with the rating summary, star distribution and recent reviews",
      "Product reviews on a product page, store-wide reviews everywhere else",
      "One embed, switched on once, styled through Brand Studio",
    ],
  },
  {
    slug: "product-ai-summary",
    name: "Product AI Summary",
    summary: "The AI summary and recommendation for one product, placeable anywhere on its page.",
    description:
      "A short, plain-language summary of what reviewers of one product consistently say, with a recommendation line, as its own block. It can sit anywhere on the product page, with or without the full Product Reviews Widget. A summary is generated from that product's approved reviews inside the app first; the block shows nothing until one exists.",
    placement: "Anywhere on a product page, often directly under the description.",
    plan: "pro",
    capabilities: [
      "Generated only from the product's own approved reviews",
      "Shows the number of reviews the summary is based on",
      "Renders nothing until a summary has been generated, never placeholder text",
      "Independent of the full reviews widget, so it can sit higher on the page",
    ],
  },
  {
    slug: "store-ai-summary",
    name: "Store AI Summary",
    summary: "One store-wide AI summary, synthesised across every approved review.",
    description:
      "A single summary of what customers say about the store as a whole, drawn from every approved review rather than one product. It needs no product selection, so it can be placed on the homepage, an about page or a landing page. The summary is generated in the app from Settings, and the block shows nothing until one exists.",
    placement: "Any page: typically the homepage or an about page.",
    plan: "pro",
    capabilities: [
      "Synthesised across every approved review in the store",
      "No product to select, so it works on any template",
      "Renders nothing until a summary has been generated",
      "Styled through Brand Studio like every other block",
    ],
  },
  {
    slug: "trust-badge",
    name: "Trust Badge",
    summary: "Your rating across verified purchases only, with a details panel shoppers can open.",
    description:
      "A compact badge showing your rating calculated from verified purchases alone, with a Certified mark when the store currently meets Imagyn's certification criteria. Selecting it opens a panel that explains what the numbers are built from, so the badge is a claim a shopper can check rather than a decoration.",
    placement: "Near the buy box, in the header or footer, or on a trust-focused page section.",
    capabilities: [
      "A rating built from verified-purchase reviews only",
      "A Certified mark that appears only while the criteria are met",
      "An optional Imagyn Certified seal, shown only while the store is certified",
      "A details panel shoppers can open and inspect",
      "Styled through Brand Studio, with its own per-surface override",
    ],
  },
];

export function getWidgetSurface(slug: string): WidgetSurface | undefined {
  return WIDGET_SURFACES.find((widget) => widget.slug === slug);
}
