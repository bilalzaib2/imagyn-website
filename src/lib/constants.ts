export const siteConfig = {
  name: "Imagyn Reviews",
  tagline: "Build trust with every customer review.",
  description:
    "Imagyn Reviews is a premium Shopify review app: collect authentic customer reviews, moderate with confidence, and showcase them with beautifully crafted, on-brand widgets.",
  // The live production domain for this marketing site. Every canonical/OG/sitemap URL
  // below derives from this single constant — do not point it at imagyn.co (a separate,
  // unrelated Imagyn Studios property) or any other domain.
  url: "https://reviews.imagyn.co",
  appUrl: "https://app.imagyn.co",
  supportEmail: "support@reviews.imagyn.co",
  // The real Shopify App Store listing — this is where a new visitor actually installs
  // the app. app.imagyn.co is the merchant dashboard/login for people who already have it.
  appStoreUrl: "https://apps.shopify.com/imagyn-reviews",
  // No verified @imagynreviews account exists on X (checked directly: x.com/imagynreviews
  // returns "User Profile Not Found"). Leave unset rather than reference a handle that
  // doesn't exist — add it back only once a real account is live.
  twitter: undefined as string | undefined,
};

// Legal links, shown in the footer's bottom row.
export const FOOTER_LINKS = {
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

// ------------------------------------------------------------------------------------------
// Site navigation — the 2026 information architecture.
//
// Five top-level entries, in the order a merchant evaluates a review app: what it does
// (Product), what it looks like on a store (Widgets), whether it fits their situation
// (Solutions), what it costs (Pricing) and where to get help (Resources).
//
// Every href below resolves to a real, built page. A menu entry is added when its page
// ships, never before it — a mega menu that links to placeholders is worse than a short one.
// ------------------------------------------------------------------------------------------
export interface NavItem {
  label: string;
  href: string;
  description?: string;
  /** Rendered as a quiet plan label beside the item. Set only where the app gates the
   *  capability server-side, so the menu can never promise more than the entitlement. */
  badge?: "Pro";
}

export interface NavColumn {
  label: string;
  items: NavItem[];
}

export interface NavMenu {
  id: string;
  label: string;
  /** Where the trigger's own "see everything" link goes. */
  href: string;
  columns: NavColumn[];
  /** The promoted destination drawn as a panel on the menu's right edge. */
  feature?: { eyebrow: string; title: string; description: string; href: string; cta: string };
}

export const NAV_MENUS: NavMenu[] = [
  {
    id: "product",
    label: "Product",
    href: "/features",
    columns: [
      {
        label: "Collect",
        items: [
          { label: "Review collection", href: "/features", description: "Ratings, text, photos and video, from a form customers finish." },
          { label: "Review requests", href: "/review-requests", description: "Sent after fulfilment, with reminders on your schedule." },
          { label: "Photo and video reviews", href: "/features/photo-video-reviews", description: "Customer media on every plan, shown where it sells." },
          { label: "Import and migration", href: "/import", description: "Judge.me, Loox, Stamped, Ali Reviews or a plain CSV." },
        ],
      },
      {
        label: "Manage",
        items: [
          { label: "Moderation", href: "/features/review-moderation", description: "Rules that publish the trustworthy and hold the rest." },
          { label: "AI summaries and replies", href: "/ai", description: "What customers praise and flag, and a reply drafted in your voice.", badge: "Pro" },
          { label: "Analytics", href: "/analytics", description: "Rating distribution, volume and request completion." },
          { label: "Rewards and referrals", href: "/rewards", description: "Real Shopify discount codes for a review or a friend." },
        ],
      },
      {
        label: "Display and share",
        items: [
          { label: "Brand Studio", href: "/brand-studio", description: "Set your look once. Every widget follows it.", badge: "Pro" },
          { label: "Trust and certification", href: "/trust", description: "A badge earned from checks that actually run." },
          { label: "Public review site", href: "/public-review-site", description: "A shareable page of your approved reviews." },
          { label: "Integrations", href: "/integrations", description: "Shopify Flow, Google Shopping feeds and structured data." },
        ],
      },
    ],
    feature: {
      eyebrow: "Product overview",
      title: "One system, from the first request to the last widget.",
      description: "See how collection, moderation and display fit together.",
      href: "/features",
      cta: "Explore features",
    },
  },
  {
    id: "widgets",
    label: "Widgets",
    href: "/widgets",
    columns: [
      {
        label: "On the product page",
        items: [
          { label: "Product Reviews", href: "/widgets/product-reviews", description: "Summary, histogram, review list and the review form." },
          { label: "Product Rating Badge", href: "/widgets/rating-badge", description: "Stars and a count, beside the buy button." },
          { label: "Product AI Summary", href: "/widgets/product-ai-summary", description: "What reviewers agree on, in two sentences.", badge: "Pro" },
        ],
      },
      {
        label: "Across the store",
        items: [
          { label: "Review Carousel", href: "/widgets/review-carousel", description: "Your best reviews, scrolling on the homepage." },
          { label: "Video Reviews Carousel", href: "/widgets/video-reviews-carousel", description: "Vertical customer video, tap to play.", badge: "Pro" },
          { label: "Store Reviews", href: "/widgets/store-reviews", description: "One store-wide rating and its distribution." },
          { label: "Store AI Summary", href: "/widgets/store-ai-summary", description: "Every approved review, synthesised once.", badge: "Pro" },
        ],
      },
      {
        label: "On every page",
        items: [
          { label: "Collection Rating Badge", href: "/widgets/collection-rating-badges", description: "Stars on product cards, in every grid." },
          { label: "Floating Reviews", href: "/widgets/floating-reviews", description: "A tab that opens your reviews in a drawer." },
          { label: "Trust Badge", href: "/widgets/trust-badge", description: "Your verified-purchase rating, inspectable." },
        ],
      },
    ],
    feature: {
      eyebrow: "Widget playground",
      title: "Restyle a real widget before you install anything.",
      description: "Themes, star colour, corners and card style, live.",
      href: "/#playground",
      cta: "Open the playground",
    },
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "/solutions",
    columns: [
      {
        label: "By stage",
        items: [
          { label: "New stores", href: "/solutions/new-stores", description: "Free, with no limits on the core." },
          { label: "Growing stores", href: "/solutions/growing-stores", description: "Automation and brand control as volume builds." },
          { label: "Switching platforms", href: "/solutions/switching-platforms", description: "Bring every review with you." },
        ],
      },
      {
        label: "Switch from",
        items: [
          { label: "Judge.me", href: "/migrate/judge-me", description: "Verified against real Judge.me exports." },
          { label: "Loox", href: "/migrate/loox", description: "Built against Loox's documented export." },
          { label: "Stamped", href: "/migrate/stamped" },
          { label: "Ali Reviews", href: "/migrate/ali-reviews" },
        ],
      },
      {
        label: "Compare",
        items: [
          { label: "Imagyn and Judge.me", href: "/compare/judge-me" },
          { label: "Imagyn and Loox", href: "/compare/loox" },
          { label: "Imagyn and Stamped", href: "/compare/stamped" },
          { label: "Why Imagyn", href: "/why-imagyn" },
        ],
      },
    ],
    feature: {
      eyebrow: "Switching",
      title: "Bring every review with you, and see a dry run first.",
      description: "Product matching by ID, handle, SKU or title.",
      href: "/import",
      cta: "How importing works",
    },
  },
  {
    id: "resources",
    label: "Resources",
    href: "/resources",
    columns: [
      {
        label: "Learn",
        items: [
          { label: "Documentation", href: "/docs", description: "Set up, widgets and settings, step by step." },
          { label: "Guides", href: "/guides", description: "Migration, verification and your first reviews." },
          { label: "FAQ", href: "/faq", description: "Short answers to the common questions." },
        ],
      },
      {
        label: "Company",
        items: [
          { label: "Support", href: "/support", description: "Talk to the people who build it." },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        label: "For shoppers",
        items: [
          { label: "Discover reviews", href: "/discover", description: "Browse real reviews by product and store." },
          { label: "Products", href: "/products" },
          { label: "Stores", href: "/stores" },
        ],
      },
    ],
    feature: {
      eyebrow: "Support",
      title: "Stuck on setup? Write to the people who build it.",
      description: "Every plan, including Free.",
      href: "/support",
      cta: "Contact support",
    },
  },
];

export const PRICING_LINK: NavItem = { label: "Pricing", href: "/pricing" };

// The footer is the site's complete index: every public section, in six columns. Unlike the
// header it can afford to be exhaustive.
export const FOOTER_COLUMNS: { title: string; links: NavItem[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Review requests", href: "/review-requests" },
      { label: "Photo and video reviews", href: "/features/photo-video-reviews" },
      { label: "Moderation", href: "/features/review-moderation" },
      { label: "AI", href: "/ai" },
      { label: "Analytics", href: "/analytics" },
      { label: "Rewards and referrals", href: "/rewards" },
      { label: "Brand Studio", href: "/brand-studio" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Widgets",
    links: [
      { label: "All widgets", href: "/widgets" },
      { label: "Product Reviews", href: "/widgets/product-reviews" },
      { label: "Rating Badge", href: "/widgets/rating-badge" },
      { label: "Collection Rating Badge", href: "/widgets/collection-rating-badges" },
      { label: "Review Carousel", href: "/widgets/review-carousel" },
      { label: "Video Reviews Carousel", href: "/widgets/video-reviews-carousel" },
      { label: "Store Reviews", href: "/widgets/store-reviews" },
      { label: "Floating Reviews", href: "/widgets/floating-reviews" },
      { label: "AI Summaries", href: "/widgets/product-ai-summary" },
      { label: "Trust Badge", href: "/widgets/trust-badge" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "New stores", href: "/solutions/new-stores" },
      { label: "Growing stores", href: "/solutions/growing-stores" },
      { label: "Switching platforms", href: "/solutions/switching-platforms" },
      { label: "Trust and certification", href: "/trust" },
      { label: "Public review site", href: "/public-review-site" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    title: "Switch and compare",
    links: [
      { label: "Import your reviews", href: "/import" },
      { label: "Migration guides", href: "/migrate" },
      { label: "From Judge.me", href: "/migrate/judge-me" },
      { label: "From Loox", href: "/migrate/loox" },
      { label: "Imagyn and Judge.me", href: "/compare/judge-me" },
      { label: "Imagyn and Loox", href: "/compare/loox" },
      { label: "Imagyn and Stamped", href: "/compare/stamped" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Guides", href: "/guides" },
      { label: "FAQ", href: "/faq" },
      { label: "Support", href: "/support" },
      { label: "Why Imagyn", href: "/why-imagyn" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "For shoppers",
    links: [
      { label: "Discover", href: "/discover" },
      { label: "Reviews", href: "/reviews" },
      { label: "Products", href: "/products" },
      { label: "Stores", href: "/stores" },
    ],
  },
];
