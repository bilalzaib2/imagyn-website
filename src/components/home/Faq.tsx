import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLink } from "./parts";

// Six questions, answered from how the product actually behaves. The same list is published
// as FAQPage structured data, so the two can never say different things.
const FAQS = [
  {
    q: "Is the Free plan really free?",
    a: "Yes. It has no review limit, no request limit and no time limit, and it does not ask for a card. It includes automatic review requests, photo and video reviews, moderation, CSV imports, and the review widgets and rating badges. The Video Reviews Carousel and the AI summary blocks are part of Pro.",
  },
  {
    q: "What does Pro add, and what does it cost?",
    a: "Pro is $9.99 a month with a 7-day free trial, billed through Shopify. It adds AI review summaries and reply drafts, automatic reminder emails, Brand Studio with multiple widget themes, the Video Reviews Carousel, a branded email sender name and priority support.",
  },
  {
    q: "Can I bring my reviews from Judge.me or Loox?",
    a: "Yes. Imagyn imports exports from Judge.me, Loox, Stamped and Ali Reviews, and any CSV. The Judge.me importer is verified against real export files. Reviews are matched to your products by ID, handle, SKU or title, and a dry run shows you the result before anything is written.",
  },
  {
    q: "Will the widgets match my theme?",
    a: "They inherit your theme's own font and text colour by default, and they are added from the Shopify Theme Editor without code. On Pro, Brand Studio sets star colour, corners, spacing, buttons and card style once for every widget, and each widget can be given its own look.",
  },
  {
    q: "What does the Verified Buyer mark mean?",
    a: "It marks a review that came from a review request tied to a real order in your store. Reviews imported from another app keep that app's own verification note, shown separately, so the two are never confused.",
  },
  {
    q: "What happens to my reviews if I downgrade or uninstall?",
    a: "Downgrading only switches off Pro features. No review, photo or video is deleted or hidden, and collection stays unlimited on Free. You can export your reviews as a CSV at any time.",
  },
];

export function Faq() {
  return (
    <section className="border-t border-border py-[var(--section-y)]" aria-labelledby="faq-title">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <Container className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-3 font-mono text-[12.5px] text-muted-foreground">
            <span className="tabular">08</span>
            <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
            Questions
          </p>
          <h2 id="faq-title" className="mt-5 text-section font-medium leading-[1.04] tracking-[-0.035em] text-foreground text-balance">
            Asked before installing.
          </h2>
          <p className="mt-5 max-w-[24rem] text-[16px] leading-[1.6] text-muted-foreground">
            Something else? Write to the people who build it.
          </p>
          <div className="mt-5 flex flex-col items-start gap-3">
            <ArrowLink href="/faq">All questions</ArrowLink>
            <ArrowLink href="/support">Contact support</ArrowLink>
          </div>
        </div>

        <div className="border-b border-border">
          {FAQS.map((item) => (
            <details key={item.q} className="faq group border-t border-border">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[19px] font-medium leading-snug tracking-[-0.015em] text-foreground [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="max-w-[44rem] pb-7 pr-10 text-[16px] leading-[1.65] text-muted-foreground text-pretty">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
