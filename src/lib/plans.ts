// The two plans' price and trial length, in one place. They mirror the app's
// app/services/billing/plans.ts (Pro: price 9.99 USD, trialDays 7), which in turn must equal
// the Managed Pricing configuration in the Shopify Partner Dashboard. Change all three
// together; nothing on this site should spell out a price or trial length by hand.
export const PLAN_PRICE = "$9.99";
export const PLAN_TRIAL_DAYS = 7;

/** What the Free plan is sold as. Checked against permissions.ts; see pricing/page.tsx. */
export const FREE_FEATURES = [
  "Unlimited reviews and review requests",
  "Automatic request after each fulfilled order",
  "Photo and video reviews",
  "Seven storefront widgets",
  "Email Studio for every customer email",
  "Moderation rules and merchant replies",
  "Imports from Judge.me, Loox, Stamped, Ali Reviews or CSV",
  "Verified Buyer badge and trust certification",
  "Rewards, coupons and referrals",
  "Analytics and SEO structured data",
];

/** What Pro adds on top of Free. Each line has an enforcement point in the app. */
export const PRO_FEATURES = [
  "AI review summaries for products and the store",
  "AI reply drafts in three voices",
  "Two automatic reminder emails",
  "Brand Studio: themes, styles and per-widget looks",
  "Grid and carousel layouts for the reviews widget",
  "Video Reviews Carousel",
  "Your brand name as the email sender",
  "No “Powered by Imagyn Reviews” in emails",
  "Priority support",
];
