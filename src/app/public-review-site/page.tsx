import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Public review site",
  description:
    "A shareable, public page of your approved reviews for every product, always in sync with your storefront, for an email signature, a social profile or an ad landing page.",
  path: "/public-review-site",
});

// The app route reviews-site.$slug (services/reviewSite.server.ts), styled by Brand Studio's
// public_review_site surface. Approved reviews also appear on this website's shopper-facing
// Discover pages, which read the same public API.

export default function PublicReviewSitePage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Public review site", href: "/public-review-site" },
        ]}
        label="Public review site · Every plan"
        title="Your reviews, off your storefront too."
        lede="Every product with approved reviews gets a public page of its own, generated from the same reviews your widgets show. Share it anywhere a theme cannot reach."
        secondary={{ label: "Browse reviews on Discover", href: "/discover" }}
      />

      <Block index="01" label="How it works" title="Generated from your reviews, always current.">
        <Rows
          columns={3}
          items={[
            { title: "A page for every product", body: "Created automatically for each product with approved reviews. Nothing to build or maintain." },
            { title: "Always in sync", body: "Approve, edit or remove a review and the public page reflects it, just as your widgets do." },
            { title: "In your look", body: "Styled by Brand Studio, with its own look if you want one.", pro: true },
          ]}
        />
      </Block>

      <Block index="02" label="Where to share it" title="Anywhere a storefront theme cannot go." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Email signatures", body: "A link to proof in every message your team sends." },
            { title: "Social profiles", body: "One link in a bio that shows what customers actually said." },
            { title: "Ad landing pages", body: "A clean page of real reviews for a campaign that needs one." },
          ]}
        />
      </Block>

      <Block index="03" label="Related" title="The other places your reviews reach.">
        <LinkIndex
          links={[
            { label: "Integrations", href: "/integrations", note: "Google Shopping feed, JSON feed, structured data." },
            { label: "Discover", href: "/discover", note: "Approved reviews, browsable by shoppers." },
            { label: "Brand Studio", href: "/brand-studio", note: "Give the public site its own look.", pro: true },
            { label: "Trust and certification", href: "/trust", note: "The same verified counts." },
          ]}
        />
      </Block>

      <CloseCta title="Give your reviews somewhere else to live." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
