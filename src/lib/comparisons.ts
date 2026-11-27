// Source of truth for /compare and /compare/[competitor].
//
// Imagyn's side mirrors the app (billing/plans.ts, permissions.ts, the widget catalog) and
// lib/plans.ts. Every competitor fact was read from that competitor's own public listing on the
// Shopify App Store on 2026-11-27 (apps.shopify.com/judgeme, /loox, /product-reviews-addon),
// paraphrased rather than copied, and dated on the page. Where Imagyn does less, the row says so:
// a comparison that only lists wins is not one a merchant can trust.

export type Edge = "imagyn" | "competitor" | "even";
export type ComparisonRow = { label: string; imagyn: string; competitor: string; edge: Edge };

export interface Comparison {
  slug: string;
  name: string;
  whatItIs: string;
  source: string;
  researchedOn: string;
  rows: ComparisonRow[];
  /** One sentence on who might reasonably stay where they are. */
  whoShouldStay: string;
  migrationHref: string;
  importHref: string;
}

const IMAGYN_PRICE = "Free, or Pro at $9.99 a month after a 7-day free trial. Neither plan counts orders.";

export const COMPARISONS: Comparison[] = [
  {
    slug: "judge-me",
    name: "Judge.me",
    whatItIs:
      "Judge.me is one of the longest-running Shopify review apps, with a generous free plan and one flat-rate paid plan.",
    source: "Judge.me's Shopify App Store listing and judge.me/pricing",
    researchedOn: "2026-11-27",
    rows: [
      { label: "Price", imagyn: IMAGYN_PRICE, competitor: "Free, or Awesome at $15 a month after a 15-day free trial. Flat, not tied to orders.", edge: "imagyn" },
      { label: "Reviews and photos", imagyn: "Unlimited reviews, photo and video on Free.", competitor: "Unlimited product and store reviews, photo and video on Free.", edge: "even" },
      { label: "Reminders", imagyn: "Two automatic reminders on Pro.", competitor: "Automatic reminders on Awesome.", edge: "even" },
      { label: "Widgets", imagyn: "Seven on Free, ten on Pro.", competitor: "Review widget, badge, carousels and trust badge on Free; 16 widgets including Q&A and a reviews page on Awesome.", edge: "competitor" },
      { label: "AI", imagyn: "Product and store summaries, and reply drafts, on Pro.", competitor: "Replies, summaries and translation on Awesome.", edge: "competitor" },
      { label: "Rewards", imagyn: "Review rewards, coupons and referrals on Free.", competitor: "Coupons and referrals on Awesome.", edge: "imagyn" },
      { label: "Design control", imagyn: "Email Studio on Free; Brand Studio themes and styles on Pro.", competitor: "Widget and email design, including CSS, on Awesome.", edge: "even" },
      { label: "Channels", imagyn: "Google Shopping feed, structured data, JSON feed, public review site.", competitor: "Google, Shop app, Etsy and Amazon sync on Free; Meta and TikTok Shop on Awesome; 130+ integrations.", edge: "competitor" },
      { label: "Switching", imagyn: "Importer tested against real Judge.me export files, with a dry run and undo.", competitor: "Exports reviews to CSV.", edge: "imagyn" },
    ],
    whoShouldStay:
      "If you rely on Q&A, review translation, or syncing reviews to Meta, TikTok Shop or Etsy, Judge.me does things Imagyn does not yet.",
    migrationHref: "/migrate/judge-me",
    importHref: "/import/judge-me",
  },
  {
    slug: "loox",
    name: "Loox",
    whatItIs: "Loox is a Shopify review app built around photo and video social proof, priced by order volume above its free plan.",
    source: "Loox's Shopify App Store listing",
    researchedOn: "2026-11-27",
    rows: [
      {
        label: "Price",
        imagyn: IMAGYN_PRICE,
        competitor: "Free up to 500 orders; Convert at $49.99 a month for 300 orders plus $50 per additional 300; Unlimited at $299.99. 14-day trial.",
        edge: "imagyn",
      },
      { label: "Video reviews", imagyn: "Collected and shown on Free; the Video Reviews Carousel on Pro.", competitor: "Video reviews on Convert.", edge: "imagyn" },
      { label: "Reminders", imagyn: "Two automatic reminders on Pro.", competitor: "Request emails and reminders on the free plan.", edge: "competitor" },
      { label: "Widgets", imagyn: "Seven on Free, ten on Pro.", competitor: "17 or more widgets on the free plan.", edge: "competitor" },
      { label: "AI", imagyn: "Product and store summaries, and reply drafts, on Pro.", competitor: "Summaries, review stories, highlights, translation and replies on Convert.", edge: "competitor" },
      { label: "Referrals", imagyn: "On Free, with review rewards and coupons.", competitor: "On Convert.", edge: "imagyn" },
      { label: "Channels", imagyn: "Google Shopping feed, structured data, JSON feed, public review site.", competitor: "Shop app on Free; Google, Meta and TikTok on Convert.", edge: "competitor" },
      { label: "Switching", imagyn: "Importer built against Loox's documented export, with a dry run and undo.", competitor: "Exports reviews to CSV.", edge: "even" },
    ],
    whoShouldStay:
      "If you need review translation, Meta or TikTok syndication, or more widget formats than Imagyn's ten, Loox covers them on its paid plans.",
    migrationHref: "/migrate/loox",
    importHref: "/import/loox",
  },
  {
    slug: "stamped",
    name: "Stamped",
    whatItIs: "Stamped sells reviews alongside loyalty and marketing products, with its reviews plans priced by monthly order volume.",
    source: "Stamped's Shopify App Store listing",
    researchedOn: "2026-11-27",
    rows: [
      {
        label: "Price",
        imagyn: IMAGYN_PRICE,
        competitor: "No free plan listed. From $23 a month up to 200 orders, rising to $399 a month up to 20,000 orders.",
        edge: "imagyn",
      },
      { label: "Photo and video", imagyn: "Collected on Free.", competitor: "Photo and video collection on every plan.", edge: "even" },
      { label: "Review requests", imagyn: "Automatic after fulfilment on Free.", competitor: "In-email review collection on every plan.", edge: "even" },
      { label: "Integrations", imagyn: "Native Shopify, Shopify Flow, Google Shopping feed.", competitor: "Google, Klaviyo and more.", edge: "competitor" },
      { label: "Switching", imagyn: "Importer built against Stamped's documented export, with a dry run and undo.", competitor: "Exports reviews to CSV.", edge: "even" },
    ],
    whoShouldStay: "If your reviews feed Klaviyo flows or Stamped's own loyalty program, moving them is a larger change than reviews alone.",
    migrationHref: "/migrate/stamped",
    importHref: "/import/stamped",
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
