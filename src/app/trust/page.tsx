import type { Metadata } from "next";
import { TrustDemo } from "@/components/home/Lifecycle";
import { DemoNote } from "@/components/home/parts";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows, Stage } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";

export const metadata: Metadata = pageMetadata({
  title: "Verified reviews and trust certification",
  description:
    "Verified Buyer marks only on reviews tied to a real order, a Trust Badge built from verified purchases, and a certification earned from four checks against your own store. On every plan.",
  path: "/trust",
});

// The four pillars, their names and thresholds are the app's own
// (app/services/trustCertification.server.ts and trustCertification.presentation.ts):
// at least 95% of verified reviews published with 5 or more collected; a real order through a
// working gateway; refund and shipping policies stating real terms and a timeframe; a store at
// least 90 days old. Certification is recalculated on a schedule and can be lost.

const PILLARS = [
  { title: "Transparent review practices", body: "At least 95 percent of verified reviews are published, once at least five have been collected. A store cannot certify by hiding its critics." },
  { title: "Payment and checkout availability", body: "A real order has completed through a working payment method, not only Shopify's test gateway." },
  { title: "Transparent shipping and refund policy", body: "Both policies exist and state real terms with a timeframe. A placeholder line does not count." },
  { title: "Verified store history", body: "The store has been active for at least 90 days." },
];

const QUESTIONS = [
  { q: "What makes a review verified?", a: "A Verified Buyer mark appears only on a review tied to a real order in your store, such as one submitted from a review request. Reviews imported from another app keep that app's own verification note, shown separately, and never count as Imagyn-verified on their own." },
  { q: "Is this the same as Built for Shopify?", a: "No. Trust certification is Imagyn's own check against your store's data. It is not affiliated with, endorsed by, or a substitute for Shopify's Built for Shopify program." },
  { q: "Can I pay for certification, or switch it on by hand?", a: "No. It is never sold and never granted manually. Every pillar is calculated from your store's data each time it runs." },
  { q: "What happens if a pillar stops passing?", a: "Certification is withdrawn until it passes again. The badge always reflects the current result, and you can pause its display without stopping the checks." },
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
        label="Trust and certification · Every plan"
        title="A badge that has to keep earning it."
        lede="Verified means a real order. The Trust Badge shows your rating from verified purchases only, and certification comes from four checks against your own store that run on their own schedule."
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

      <Block index="01" label="Four pillars" title="Every one a check that runs, never a box someone ticks.">
        <Rows columns={2} items={PILLARS} />
      </Block>

      <Block index="02" label="On the storefront" title="A claim a shopper can open and read." tone="surface" lede="Selecting the Trust Badge opens a panel explaining what the rating is built from. The Certified mark appears only while all four pillars pass.">
        <WidgetLab slug="trust-badge" initialStore="electronics" label="Trust Badge on a sample store" />
      </Block>

      <Questions items={QUESTIONS} index="03" />

      <Block index="04" label="Related" title="Where verification shows up.">
        <LinkIndex
          links={[
            { label: "Trust Badge widget", href: "/widgets/trust-badge", note: "Settings and placement." },
            { label: "Moderation", href: "/features/review-moderation", note: "Publishing what you collect is a pillar." },
            { label: "Import and migration", href: "/import", note: "How imported verification is kept separate." },
            { label: "How verification works", href: "/guides/how-verification-works", note: "The full explanation." },
          ]}
        />
      </Block>

      <CloseCta title="Earn a badge that means what it says." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
