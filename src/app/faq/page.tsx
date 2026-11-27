import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Questions } from "@/components/page/kit";
import { FAQ_ENTRIES } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description: "Answers to the questions Shopify merchants ask before installing Imagyn Reviews: price, photos and video, imports, themes, AI and SEO.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
        label="FAQ"
        title="Questions, answered plainly."
        lede="The questions merchants ask most before installing. Plan, trust and migration questions are answered on their own pages too."
        primary={null}
        secondary={{ label: "Contact support", href: "/support" }}
      />

      <Questions items={FAQ_ENTRIES} title="General" heading="Before you install." />

      <Block index="" label="By topic" title="More specific questions." tone="surface">
        <LinkIndex
          links={[
            { label: "Pricing questions", href: "/pricing", note: "Plans, trial, billing and downgrading." },
            { label: "Trust and verification", href: "/trust", note: "Verified Buyer, certification, imports." },
            { label: "Importing reviews", href: "/import", note: "Sources, verification and undo." },
            { label: "Widgets", href: "/widgets", note: "Which plan, theme compatibility, empty states." },
          ]}
        />
      </Block>

      <CloseCta title="Still deciding? Try it on your store." secondary={{ label: "Contact support", href: "/support" }} />
    </>
  );
}
