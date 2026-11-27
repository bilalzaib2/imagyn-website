import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Integrations",
  description:
    "Native on Shopify: theme blocks, an admin customer block, a Shopify Flow trigger and Shopify discounts, plus a Google Shopping feed, JSON feed and structured data.",
  path: "/integrations",
});

// Every row is a shipped piece of the app: the theme extension (extensions/imagyn-review-widgets),
// the admin block (extensions/customer-reviews-admin-block, admin.customer-details.block.render),
// the Flow trigger (extensions/review-created-flow-trigger, "Review Created"), discounts
// (services/shopifyDiscount.server.ts), feeds (routes/feeds.google-reviews.$token and
// feeds.reviews-json.$token), structured data (services/structuredData) and the public review
// site (routes/reviews-site.$slug). This page deliberately lists a handful of real connections
// rather than a directory: there is no third-party integration marketplace.

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Integrations", href: "/integrations" },
        ]}
        label="Integrations"
        title="Native on Shopify. Published where shoppers look."
        lede="Imagyn is built on Shopify's own extension points, so there is no separate account, no script tag and no data export. The same approved reviews then reach Google and anything that reads a feed."
        secondary={{ label: "See all features", href: "/features" }}
      />

      <Block index="01" label="Inside Shopify" title="Built on the platform, not bolted onto it.">
        <Rows
          columns={2}
          items={[
            { title: "Theme app blocks and embeds", body: "All ten widgets are added from the Theme Editor, with no theme code and nothing left behind if you uninstall." },
            { title: "Customer reviews in Shopify admin", body: "A block on each customer's page in Shopify admin shows the reviews they have left." },
            { title: "Shopify Flow", body: "A “Review Created” trigger fires when a customer submits a review, so you can notify a team, tag a customer or start any Flow." },
            { title: "Shopify discounts", body: "Review rewards, coupons and referral codes are real Shopify discounts, redeemed at your normal checkout." },
            { title: "Orders and fulfilment", body: "Requests are sent after Shopify marks an order fulfilled, and Verified Buyer marks come from real orders." },
            { title: "Shopify billing", body: "Pro is billed on your regular Shopify invoice. There is no separate payment method." },
          ]}
        />
      </Block>

      <Block index="02" label="Beyond the storefront" title="The same reviews, everywhere else." tone="surface" lede="Kept in sync as reviews are approved, edited or removed.">
        <Rows
          columns={2}
          items={[
            { title: "Google Shopping review feed", body: "A product review feed in the format Google Merchant Center accepts, from a private URL." },
            { title: "Structured data", body: "Product, rating and review markup on your product pages, which search engines use for star ratings in results." },
            { title: "JSON feed", body: "The same approved reviews as JSON, for an ad platform, an affiliate network or your own script." },
            { title: "Public review site", body: "A shareable page of your approved reviews for each product, for an email signature, a social profile or an ad." },
          ]}
        />
      </Block>

      <Block index="03" label="Related" title="Where to go next.">
        <LinkIndex
          links={[
            { label: "Public review site", href: "/public-review-site", note: "Your reviews, off your storefront." },
            { label: "Rewards, coupons and referrals", href: "/rewards", note: "Built on Shopify discounts." },
            { label: "Review requests", href: "/review-requests", note: "Triggered by Shopify fulfilment." },
            { label: "Import and migration", href: "/import", note: "Bring reviews from another app." },
          ]}
        />
      </Block>

      <CloseCta title="Reviews that work as hard as your storefront." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
