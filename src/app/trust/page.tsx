import type { Metadata } from "next";
import { TrustDemo } from "@/components/home/Lifecycle";
import { DemoNote } from "@/components/home/parts";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows, Stage } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";

export const metadata: Metadata = pageMetadata({
  title: "Verified reviews and Imagyn Certified",
  description:
    "Verified Buyer marks only on reviews submitted from an order's review request, a Trust Badge built from published verified reviews, and Imagyn Certified: four requirements checked every day. On every plan.",
  path: "/trust",
});

// The four pillars, their names and thresholds are the app's own
// (app/services/trustCertification.server.ts and trustCertification.presentation.ts):
// at least 95% of verified reviews published with 5 or more collected; a real order through a
// working gateway; refund and shipping policies stating real terms and a timeframe; a store at
// least 90 days old. Imagyn Certified is rechecked daily and comes off the storefront when a
// requirement fails or the store can no longer be checked.

const PILLARS = [
  { title: "Transparent review practices", body: "At least 95 percent of verified reviews are published, once at least five have been collected. A store cannot certify by hiding its critics." },
  { title: "Real completed orders", body: "Real orders complete through the store's checkout, Cash on Delivery included, not only Shopify's test gateway." },
  { title: "Clear shipping and refund policies", body: "Both policies exist and state real terms with a timeframe. A placeholder line does not count." },
  { title: "Established store", body: "The store has been trading for at least 90 days." },
];

const QUESTIONS = [
  { q: "What makes a review verified?", a: "A Verified Buyer mark appears only on a review the customer submitted from a review request sent for their Shopify order. A store cannot add the mark by hand. Reviews imported from another app keep that app's own verification note, shown separately, and never count as Imagyn-verified on their own." },
  { q: "Who certifies the store?", a: "Imagyn Reviews, the store's reviews software, checks the four requirements automatically. Imagyn Certified is not a certification by Shopify, a government or an independent consumer body, and the badge says so to shoppers." },
  { q: "Is this the same as Built for Shopify?", a: "No. Imagyn Certified is Imagyn's own check against your store's data. It is not affiliated with, endorsed by, or a substitute for Shopify's Built for Shopify program." },
  { q: "Can I pay for certification, or switch it on by hand?", a: "No. It is never sold and never granted manually. Every requirement is checked from your store's data, every day." },
  { q: "What happens if a requirement stops passing?", a: "The Imagyn Certified mark comes off your storefront until it passes again, and shoppers see your verified rating without it. A store that can no longer be checked at all loses the mark within three days. You can hide the badge without stopping the checks." },
  { q: "Do Cash on Delivery stores qualify?", a: "Yes. A Cash on Delivery order is a real order, and it counts toward the completed-orders requirement like any other payment method." },
  { q: "Is it on the Free plan?", a: "Yes. Verified Buyer marks, the Trust Badge and certification are on every plan." },
];

export default function TrustPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Trust", href: "/trust" },
        ]}
        label="Imagyn Certified · Every plan"
        title="A badge that has to keep earning it."
        lede="Verified means a review request sent for a real order. The Trust Badge shows your rating from published verified reviews only, and Imagyn Certified comes from four requirements checked against your own store every day."
        secondary={{ label: "See the Trust Badge", href: "/widgets/trust-badge" }}
        aside={
          <div>
            <Stage>
              <TrustDemo />
            </Stage>
            <div className="mt-3">
              <DemoNote>A sample store&rsquo;s badge and checks.</DemoNote>
            </div>
          </div>
        }
      />

      <Block index="01" label="Four requirements" title="Every one a check that runs, never a box someone ticks.">
        <Rows columns={2} items={PILLARS} />
      </Block>

      <Block index="02" label="On the storefront" title="A claim a shopper can open and read." tone="surface" lede="Selecting the Trust Badge opens a panel explaining what the rating is built from. The Imagyn Certified mark appears only while all four requirements pass.">
        <WidgetLab slug="trust-badge" initialStore="electronics" label="Trust Badge on a sample store" />
      </Block>

      <Questions items={QUESTIONS} index="03" />

      <Block index="04" label="Related" title="Where verification shows up.">
        <LinkIndex
          links={[
            { label: "Trust Badge widget", href: "/widgets/trust-badge", note: "Settings and placement." },
            { label: "Moderation", href: "/features/review-moderation", note: "Publishing what you collect is a requirement." },
            { label: "Import and migration", href: "/import", note: "How imported verification is kept separate." },
            { label: "How verification works", href: "/guides/how-verification-works", note: "The full explanation." },
          ]}
        />
      </Block>

      <CloseCta title="Earn a badge that means what it says." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
