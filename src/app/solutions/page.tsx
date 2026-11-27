import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { MERCHANT_SEGMENTS } from "@/lib/merchantSegments";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description: "Imagyn Reviews for new Shopify stores, growing stores and stores switching review apps, and how its widgets look on fashion, beauty, home, wellness and electronics stores.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions" },
        ]}
        label="Solutions"
        title="The same product, a different first priority."
        lede="A new store needs its first review, a growing store needs time back, and a store that is switching needs its history. Start from where you are."
        secondary={{ label: "See pricing", href: "/pricing" }}
      />

      <Block index="01" label="By stage" title="Where is your store today?">
        <LinkIndex links={MERCHANT_SEGMENTS.map((segment) => ({ label: segment.name, href: `/solutions/${segment.slug}`, note: segment.headline }))} />
      </Block>

      <Block
        index="02"
        label="By kind of store"
        title="See it on a store like yours."
        tone="surface"
        lede="Five sample stores, each starting from the Brand Studio theme that suits it. Switch store, theme and screen size."
      >
        <WidgetLab slug="product-reviews" initialStore="fashion" label="Product Reviews widget on sample stores from five industries" />
      </Block>

      <CloseCta title="Start from where your store is." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
