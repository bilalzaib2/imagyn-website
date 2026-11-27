import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Review rewards, coupons and referrals",
  description:
    "Issue real Shopify discount codes for a review, a standalone coupon campaign, or a friend's first order. Rewards never depend on the star rating. On every plan.",
  path: "/rewards",
});

// Reward conditions are the app's RewardSettings (app/services/rewards.server.ts):
// requireVerified, requirePhoto, requireVideo. There is deliberately no minimum rating: rewarding
// only positive reviews is review gating, removed 2026-11-06 for compliance. Referrals support
// percentage or fixed-amount values and a minimum order (referrals.server.ts). Codes are created
// with Shopify's discount APIs (shopifyDiscount.server.ts).

const QUESTIONS = [
  {
    q: "Can I reward only five-star reviews?",
    a: "No, and that is deliberate. Rewarding only positive reviews is review gating, which consumer protection rules and Shopify's own guidance treat as misleading. You can require a verified purchase, a photo or a video, never a rating.",
  },
  { q: "Are these real Shopify discounts?", a: "Yes. Every code is created through Shopify's discount APIs, appears in your Shopify admin, and is redeemed at your normal checkout." },
  { q: "Can I see and revoke codes?", a: "Yes. Every issued code is listed in the app, with real redemption counts read from Shopify, and revoking one deactivates the Shopify discount." },
  { q: "Is this on the Free plan?", a: "Yes. Review rewards, coupons and referrals are available on every plan." },
];

export default function RewardsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Rewards", href: "/rewards" },
        ]}
        label="Rewards, coupons and referrals · Every plan"
        title="Give customers a reason to come back."
        lede="Three ways to issue a real Shopify discount code: for a review, for a campaign, or for bringing a friend. Each is created automatically, and only once its condition is actually met."
        secondary={{ label: "See pricing", href: "/pricing" }}
      />

      <Block index="01" label="Three mechanisms" title="Independent, automatic, honest about when a reward is earned.">
        <Rows
          columns={3}
          items={[
            { title: "Review rewards", body: "A code for a review that meets the conditions you set: a verified purchase, a photo, or a video. Never a star rating." },
            { title: "Coupons", body: "A standalone campaign with one shared code, separate from any review, with an end date and a minimum order if you want one." },
            { title: "Referrals", body: "A code customers share. The friend gets a discount, and the referrer is rewarded when the friend's real order uses it." },
          ]}
        />
      </Block>

      <Block index="02" label="The codes" title="Real Shopify discounts, managed in one place." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Created for you", body: "Issued through Shopify's discount system, never typed by hand. Review rewards get a unique code each." },
            { title: "Percentage or fixed amount", body: "With an optional minimum order." },
            { title: "Visible and revocable", body: "See every issued code and its real redemption count, and deactivate one at any time." },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="03" />

      <Block index="04" label="Related" title="What a reward connects to.">
        <LinkIndex
          links={[
            { label: "Review requests", href: "/review-requests", note: "The email that brings the review in." },
            { label: "Photo and video reviews", href: "/features/photo-video-reviews", note: "Reward media, not ratings." },
            { label: "Trust and certification", href: "/trust", note: "Why gating reviews is never offered." },
            { label: "Pricing", href: "/pricing", note: "Rewards are on every plan." },
          ]}
        />
      </Block>

      <CloseCta title="Turn one review into the next order." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
