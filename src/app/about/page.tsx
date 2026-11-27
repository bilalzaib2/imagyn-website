import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Imagyn Reviews is a Shopify review app built by Imagyn Studios, on Shopify's own extension points, with a rule against advertising anything that is not built.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        label="About"
        title="One product, made carefully."
        lede="Imagyn Reviews is built by Imagyn Studios for Shopify merchants who want their reviews to look like part of their store, and who would rather be told the truth about what an app does."
        primary={null}
        secondary={{ label: "Contact us", href: "/contact" }}
      />

      <Block index="01" label="How we work" title="Three rules we hold ourselves to.">
        <Rows
          columns={3}
          items={[
            { title: "Built on Shopify", body: "Theme app blocks, admin extensions, Shopify Flow and Shopify billing. No separate account to create and no data export required." },
            { title: "Nothing advertised that is not built", body: "If it is on this site, it works today. Features that are planned are not listed, and comparisons say where others do more." },
            { title: "No invented numbers", body: "Ratings, counts and summaries come from a store's real, approved reviews. This site prints no merchant counts or testimonials until there are real ones." },
          ]}
        />
      </Block>

      <Block index="02" label="More" title="Where to go next." tone="surface">
        <LinkIndex
          links={[
            { label: "Why Imagyn", href: "/why-imagyn", note: "The case, and where it is behind." },
            { label: "Support", href: "/support", note: "Talk to the people who build it." },
          ]}
        />
      </Block>

      <CloseCta title="See it on your own store." />
    </>
  );
}
