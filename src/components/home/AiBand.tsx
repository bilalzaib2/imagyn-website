import { Container } from "@/components/Container";
import { InView } from "./InView";
import { ArrowLink, DemoNote, ProLabel, SectionIntro } from "./parts";

// The AI section, on forest.
//
// What it shows is what the feature does: several reviews go in, the phrases they share are
// found, and a short summary comes out that says how many reviews it is based on. There is no
// sparkle icon, no wand and no invented "sentiment score" — the app's own artwork rule for AI
// widgets, kept here.

const REVIEWS = [
  { name: "Maya K.", before: "Heavier than it looks, and ", mark: "the glaze is even prettier in person", after: ".", theme: "a" },
  { name: "Jonas P.", before: "Three weeks of daily use. ", mark: "Keeps coffee warm", after: " far longer than my old one.", theme: "b" },
  { name: "Aiko T.", before: "", mark: "The glaze catches the light", after: " beautifully, and it feels substantial.", theme: "a" },
  { name: "Sofia R.", before: "Beautiful mug. ", mark: "The handle is a little small", after: " for my partner.", theme: "c" },
] as const;

const CAPABILITIES = [
  { title: "Product AI Summary", body: "A two-sentence read of one product's reviews, as its own block on the product page." },
  { title: "Store AI Summary", body: "The same, across every approved review in the store, for a homepage or an about page." },
  { title: "Reply drafts in three voices", body: "Friendly, Direct or Elegant. A draft you edit and send, never an automatic reply." },
];

export function AiBand({ index = "05" }: { index?: string }) {
  return (
    <section className="bg-forest py-[var(--section-y)] text-white" aria-labelledby="ai-title">
      <Container>
        <SectionIntro index={index} label="AI" tone="forest" id="ai-title" title="A hundred reviews, read for the shopper who will not.">
          Imagyn reads a product&rsquo;s approved reviews and writes down what they agree on, including the
          criticism. It says how many reviews it read, and it shows nothing until you have generated it.
        </SectionIntro>

        <InView className="ai mt-14 grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center" threshold={0.35}>
          <ul className="ai-reviews" aria-label="Sample reviews">
            {REVIEWS.map((review, index) => (
              <li key={review.name} className="ai-review" style={{ transitionDelay: `${index * 110}ms` }}>
                <span className="ai-review-name">{review.name}</span>
                <span>
                  {review.before}
                  <mark className="ai-mark" data-theme={review.theme} style={{ transitionDelay: `${700 + index * 260}ms` }}>
                    {review.mark}
                  </mark>
                  {review.after}
                </span>
              </li>
            ))}
          </ul>

          <svg className="ai-flow" viewBox="0 0 60 200" fill="none" aria-hidden="true">
            <path d="M2 24 C 34 24, 26 100, 58 100" />
            <path d="M2 76 C 30 76, 30 100, 58 100" />
            <path d="M2 124 C 30 124, 30 100, 58 100" />
            <path d="M2 176 C 34 176, 26 100, 58 100" />
          </svg>

          <div className="ai-summary">
            <p className="flex items-center justify-between gap-3 font-mono text-[12px] text-brand">
              AI Review Summary
              <ProLabel />
            </p>
            <p className="ai-summary-text">
              Customers consistently praise <b data-theme="a">the glaze</b> and say it{" "}
              <b data-theme="b">keeps coffee warm</b> longer than expected. A few mention{" "}
              <b data-theme="c">the handle is on the small side</b>.
            </p>
            <p className="mt-5 border-t border-border pt-4 text-[13px] text-muted-foreground">Based on 128 approved reviews</p>
          </div>
        </InView>

        <dl className="mt-16 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-forest-border pt-10 md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <div key={item.title}>
              <dt className="text-[17px] font-medium tracking-[-0.01em] text-white">{item.title}</dt>
              <dd className="mt-2 text-[15px] leading-[1.6] text-sage text-pretty">{item.body}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <DemoNote tone="forest">Sample reviews and a sample summary. AI features are part of Pro.</DemoNote>
          <ArrowLink href="/ai" tone="forest">
            How the AI features work
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}
