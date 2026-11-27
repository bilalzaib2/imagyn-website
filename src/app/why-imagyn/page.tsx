import type { Metadata } from "next";
import { Ledger } from "@/components/home/Ledger";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Why Imagyn Reviews",
  description:
    "Why Shopify merchants choose Imagyn Reviews: a flat price that never counts orders, widgets that look like your store, verification that means something, and imports from the app you use now.",
  path: "/why-imagyn",
});

export default function WhyPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Why Imagyn", href: "/why-imagyn" },
        ]}
        label="Why Imagyn"
        title="Built to be trusted, not just installed."
        lede="Imagyn Reviews is newer than the apps it competes with. It is also cheaper, and stricter about what it claims. Here is the case, without statistics we cannot back."
        secondary={{ label: "Compare apps", href: "/compare" }}
      />

      <Ledger />

      <Block index="01" label="The case" title="Five reasons, each one checkable.">
        <Rows
          items={[
            { title: "A price that never counts orders", body: "Free covers unlimited reviews and requests. Pro is one flat monthly price for AI, reminders and Brand Studio, however much you sell.", href: "/pricing" },
            { title: "Widgets that look like your store", body: "Ten theme blocks that follow your theme's type by default, and one look you set in Brand Studio on Pro.", href: "/widgets" },
            { title: "Verification that means something", body: "Verified Buyer only on reviews tied to a real order, and a certification that is recalculated and can be lost.", href: "/trust" },
            { title: "AI that stays practical", body: "Summaries built only from your approved reviews, that say how many they read, and reply drafts you send yourself.", href: "/ai" },
            { title: "Your history comes with you", body: "Imports from Judge.me, Loox, Stamped, Ali Reviews and CSV, with a dry run and undo, unlimited on every plan.", href: "/import" },
          ]}
        />
      </Block>

      <Block index="02" label="Where it is behind" title="What Imagyn does not do yet." tone="surface" lede="If any of these matter to you, the app you use now may be the better fit for today.">
        <Rows
          columns={2}
          items={[
            { title: "Questions and answers", body: "There is no storefront Q&A widget." },
            { title: "Review translation", body: "Reviews are shown in the language they were written in." },
            { title: "Social and marketplace sync", body: "No Meta, TikTok Shop, Etsy, Amazon or Shop app syndication." },
            { title: "An integrations marketplace", body: "A few native connections, not a directory of third-party apps." },
          ]}
        />
      </Block>

      <Block index="03" label="Compare" title="Against the app you use now.">
        <LinkIndex
          links={[
            { label: "Imagyn and Judge.me", href: "/compare/judge-me" },
            { label: "Imagyn and Loox", href: "/compare/loox" },
            { label: "Imagyn and Stamped", href: "/compare/stamped" },
            { label: "About Imagyn", href: "/about" },
          ]}
        />
      </Block>

      <CloseCta title="See it running on your own store." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
