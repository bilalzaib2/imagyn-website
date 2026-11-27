import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { COMPARISONS } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Compare Shopify review apps",
  description: "Dated, side-by-side comparisons of Imagyn Reviews with Judge.me, Loox and Stamped, including where each competitor does more.",
  path: "/compare",
});

export default function CompareIndexPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Compare", href: "/compare" },
        ]}
        label="Compare"
        title="How Imagyn compares, including where it doesn't win."
        lede="Each comparison is read from the competitor's own public listing, dated, and lists the rows where they do more. Imagyn is newer; it is cheaper and does fewer things."
        secondary={{ label: "Migration guides", href: "/migrate" }}
      />

      <Block index="01" label="Comparisons" title="Pick the app you use now.">
        <LinkIndex links={COMPARISONS.map((item) => ({ label: `Imagyn and ${item.name}`, href: `/compare/${item.slug}`, note: item.whatItIs }))} />
      </Block>

      <Block index="02" label="What stays the same" title="Rules every comparison follows." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Their own source", body: "Competitor facts come from their public Shopify App Store listing or pricing page, never a third-party roundup." },
            { title: "Dated", body: "Every comparison says when it was read. Plans change; check theirs before deciding." },
            { title: "Both directions", body: "Rows where the competitor does more are shown, and each page says who should stay where they are." },
          ]}
        />
      </Block>

      <CloseCta title="Try it next to the app you have." lede="Install the Free plan and import a copy of your reviews. Nothing changes on your store until you add a widget." />
    </>
  );
}
