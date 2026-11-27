import type { Metadata } from "next";
import { AiBand } from "@/components/home/AiBand";
import { CollectDemo, DisplayDemo, ManageDemo, TrustDemo } from "@/components/home/Lifecycle";
import { Migration } from "@/components/home/Migration";
import { ArrowLink, DemoNote } from "@/components/home/parts";
import { Block, CloseCta, LinkIndex, PageHero, Rows, Stage } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Features",
  description:
    "Every Imagyn Reviews feature: review requests, photo and video reviews, moderation, ten widgets, Brand Studio, AI summaries, trust certification and imports.",
  path: "/features",
});

// The product overview: the four stages of a review's life, each with its real demonstration,
// then every feature on one index. Judge.me's "all features" page is the structural reference;
// the difference is that every line here links to something that ships.

const INDEX: { label: string; links: { label: string; href: string; note: string; pro?: boolean }[] }[] = [
  {
    label: "Collect",
    links: [
      { label: "Review requests", href: "/review-requests", note: "Automatic after fulfilment, or by order, customer or CSV." },
      { label: "Photo and video reviews", href: "/features/photo-video-reviews", note: "Customer media on every plan." },
      { label: "Import and migration", href: "/import", note: "Judge.me, Loox, Stamped, Ali Reviews or any CSV." },
      { label: "Rewards, coupons and referrals", href: "/rewards", note: "Real Shopify discount codes." },
    ],
  },
  {
    label: "Manage",
    links: [
      { label: "Moderation", href: "/features/review-moderation", note: "Rules that publish the trustworthy and hold the rest." },
      { label: "AI summaries and replies", href: "/ai", note: "What reviewers agree on, and a reply in your voice.", pro: true },
      { label: "Analytics", href: "/analytics", note: "Ratings, volume and request completion." },
    ],
  },
  {
    label: "Display",
    links: [
      { label: "Ten storefront widgets", href: "/widgets", note: "From the product page to every page." },
      { label: "Brand Studio", href: "/brand-studio", note: "One look for every widget.", pro: true },
      { label: "Public review site", href: "/public-review-site", note: "A shareable page of your approved reviews." },
    ],
  },
  {
    label: "Trust and reach",
    links: [
      { label: "Trust and certification", href: "/trust", note: "Verified Buyer marks and a badge that can be lost." },
      { label: "Integrations", href: "/integrations", note: "Google Shopping feed, Shopify Flow, structured data." },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
        ]}
        label="Product"
        title="One system, from the order to the proof."
        lede="Imagyn Reviews asks for a review after every order, decides what to publish by your rules, shows it in your own look, and stands behind it with checks a shopper can inspect."
        secondary={{ label: "See pricing", href: "/pricing" }}
      />

      <Block index="01" label="Collect" title="Ask once the order has arrived." lede="A request goes out after fulfilment, on the delay you choose. Customers rate with one tap in the email, then add words, photos or a video.">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center">
          <Stage>
            <CollectDemo />
          </Stage>
          <div>
            <Rows
              items={[
                { title: "Automatic or by hand", body: "After every fulfilled order, or for chosen orders, customers or a CSV list." },
                { title: "Reminders that stop", body: "Two reminders on Pro, three and seven days later by default, ending the moment a review arrives.", pro: true },
                { title: "A real unsubscribe", body: "Every email carries one, and an opted-out customer is never emailed again by that store." },
              ]}
            />
            <ArrowLink href="/review-requests" className="mt-4 pl-9">
              Review requests
            </ArrowLink>
          </div>
        </div>
      </Block>

      <Block index="02" label="Manage" title="Publish the trustworthy. Look at the rest." tone="surface" lede="Set a minimum rating, require a verified purchase if you like, and hold anything with a link, profanity or a word you choose. Everything else publishes on its own.">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center">
          <div className="order-2 lg:order-1">
            <Rows
              items={[
                { title: "Rules you set once", body: "Minimum rating, verified buyers only, links, profanity and banned words." },
                { title: "A reason for every hide", body: "Hiding a review records why, from a fixed list, so the history stays honest." },
                { title: "Replies, drafted or written", body: "Reply publicly by hand, or start from an AI draft in one of three voices.", pro: true },
              ]}
            />
            <ArrowLink href="/features/review-moderation" className="mt-4 pl-9">
              Moderation
            </ArrowLink>
          </div>
          <Stage className="order-1 lg:order-2">
            <ManageDemo />
          </Stage>
        </div>
      </Block>

      <Block index="03" label="Display" title="Put the proof where the decision happens." lede="Ten theme blocks, from a badge beside the price to a tab on every page. Added from the Theme Editor, styled once in Brand Studio.">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center">
          <Stage>
            <DisplayDemo />
          </Stage>
          <div>
            <Rows
              items={[
                { title: "Ten widgets", body: "Product page, homepage, collection grids and every page in between." },
                { title: "One look", body: "Five themes and four widget styles in Brand Studio, applied to every widget.", pro: true },
                { title: "Nothing until it's true", body: "A widget shows nothing until there is a real review to show." },
              ]}
            />
            <ArrowLink href="/widgets" className="mt-4 pl-9">
              All ten widgets
            </ArrowLink>
          </div>
        </div>
      </Block>

      <Block index="04" label="Build trust" title="A badge shoppers can check." tone="surface" lede="The Trust Badge shows your rating from verified purchases only, and opens to explain what it is built from. Certification comes from four checks against your own store.">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center">
          <div className="order-2 lg:order-1">
            <Rows
              items={[
                { title: "Verified Buyer", body: "Marked only on reviews tied to a real order in your store." },
                { title: "Certification that can be lost", body: "Recalculated on its own schedule, and withdrawn if a check stops passing." },
                { title: "Structured data", body: "Ratings published as schema.org markup on product pages." },
              ]}
            />
            <ArrowLink href="/trust" className="mt-4 pl-9">
              Trust and certification
            </ArrowLink>
          </div>
          <Stage className="order-1 lg:order-2">
            <TrustDemo />
          </Stage>
        </div>
        <div className="mt-5">
          <DemoNote>Sample store, orders and reviews, for demonstration.</DemoNote>
        </div>
      </Block>

      <AiBand index="05" />
      <Migration index="06" />

      <Block index="07" label="Everything" title="Every feature, by what it is for.">
        <div className="grid gap-y-12">
          {INDEX.map((group) => (
            <div key={group.label}>
              <h3 className="mb-2 font-mono text-[12.5px] text-muted-foreground">{group.label}</h3>
              <LinkIndex links={group.links} />
            </div>
          ))}
        </div>
      </Block>

      <CloseCta title="See it on your own store." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
