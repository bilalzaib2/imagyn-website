import type { Metadata } from "next";
import { AiBand } from "@/components/home/AiBand";
import { ManageDemo } from "@/components/home/Lifecycle";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows, Stage } from "@/components/page/kit";
import { PLAN_PRICE, PLAN_TRIAL_DAYS } from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI review summaries and replies",
  description:
    "AI review summaries for each product and for the whole store, and reply drafts in three voices. Built only from your approved reviews, shown nothing until generated. Part of Imagyn Reviews Pro.",
  path: "/ai",
});

// What exists: ProductAiSummary and StoreAiSummary (app/services/aiSummary.server.ts, both
// gated on canUseAI, product summaries regenerate automatically past a review threshold), and
// AI reply drafts with three tones (aiReplyDraft.server.ts, ai/replyTone.shared.ts). No
// translation, no sentiment scores, no keyword extraction: none of those ship.

const QUESTIONS = [
  { q: "Which plan includes the AI features?", a: `Pro, at ${PLAN_PRICE} a month after a ${PLAN_TRIAL_DAYS}-day free trial. Summaries, reply drafts and the two AI summary widgets are all part of Pro.` },
  { q: "What does the AI read?", a: "Only your store's own approved reviews. A product summary reads that product's reviews; the store summary reads all of them. Hidden and pending reviews are left out." },
  { q: "Does a summary update by itself?", a: "A product summary regenerates on its own once enough new approved reviews have arrived. You can also regenerate a summary from the app at any time." },
  { q: "Will it reply to customers for me?", a: "No. It drafts a reply for you to read, edit and send. Nothing is ever posted automatically." },
  { q: "Will the summary replace individual reviews?", a: "No. It sits above or beside the reviews, says how many it read, and every review stays visible." },
];

export default function AiPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "AI", href: "/ai" },
        ]}
        label="AI · Pro"
        title="A hundred reviews, read for the shopper who will not."
        lede="Imagyn reads your approved reviews and writes down what they agree on, including the criticism. It drafts replies in your chosen voice. Nothing appears on your store until you have generated it."
        secondary={{ label: "See pricing", href: "/pricing" }}
        note={`Part of Pro: ${PLAN_PRICE} a month after a ${PLAN_TRIAL_DAYS}-day free trial.`}
      />

      <AiBand index="01" />

      <Block index="02" label="Summaries" title="One for each product, one for the store.">
        <LinkIndex
          links={[
            { label: "Product AI Summary", href: "/ai/product-summary", note: "What reviewers of one product agree on, with a recommendation.", pro: true },
            { label: "Store AI Summary", href: "/ai/store-summary", note: "Every approved review in the store, synthesised once.", pro: true },
          ]}
        />
      </Block>

      <Block index="03" label="Replies" title="A draft in your voice, never an automatic reply." tone="surface" lede="Choose friendly, direct or elegant. The draft responds to what the customer actually said, and waits for you to edit and send it.">
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center">
          <Rows
            items={[
              { title: "Friendly", body: "Warm and specific. Thanks them for what they actually said." },
              { title: "Direct", body: "Short and plain. Leads with the answer and skips the pleasantries." },
              { title: "Elegant", body: "Composed and measured, the way a long-established boutique writes." },
            ]}
          />
          <Stage>
            <ManageDemo />
          </Stage>
        </div>
      </Block>

      <Block index="04" label="Where it appears" title="In the app and on your storefront.">
        <Rows
          columns={3}
          items={[
            { title: "On the product page", body: "In the Product Reviews widget, or as its own Product AI Summary block." },
            { title: "Across the store", body: "The Store AI Summary block, and optionally inside Store Reviews and the Review Carousel." },
            { title: "In the app", body: "Beside each review in the queue, and as the dashboard's AI Spotlight." },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="05" />

      <CloseCta title="Let your reviews tell you what's working." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
