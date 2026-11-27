import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/constants";
import { FREE_FEATURES, PRO_FEATURES } from "@/lib/plans";
import { ArrowLink, SectionIntro } from "./parts";

// Pricing on the homepage: the two plans, what each includes, and a link to the full
// comparison. The feature lists are shared with /pricing (lib/plans.ts) so the two pages can
// never describe the plans differently.

const FREE = FREE_FEATURES;
const PRO = PRO_FEATURES;

function Check({ forest = false }: { forest?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" className={`mt-[4px] shrink-0 ${forest ? "text-art-mint" : "text-brand"}`} aria-hidden="true">
      <path d="M2.5 7.4l2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pricing() {
  return (
    <section className="border-t border-border bg-surface py-[var(--section-y)]" aria-labelledby="pricing-title">
      <Container>
        <SectionIntro index="07" label="Pricing" id="pricing-title" title="Two plans. Neither one counts your orders.">
          The Free plan is the whole core product with no review limit and no time limit. Pro is one flat
          price for AI, automation and full brand control, billed through Shopify.
        </SectionIntro>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="flex flex-col rounded-[20px] border border-border bg-background p-8 md:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[22px] font-medium tracking-[-0.02em] text-foreground">Free</h3>
              <p className="font-mono text-[12px] text-muted-foreground">No card, no time limit</p>
            </div>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-[64px] font-medium leading-none tracking-[-0.05em] tabular text-foreground">$0</span>
            </p>
            <p className="mt-4 max-w-[26rem] text-[15.5px] leading-[1.55] text-muted-foreground">
              Everything you need to collect, moderate and show reviews.
            </p>
            <ul className="mt-8 grid gap-2.5 border-t border-border pt-7">
              {FREE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-foreground">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-9">
              <Button href={siteConfig.appStoreUrl} variant="secondary" size="lg" className="w-full">
                Install free on Shopify
              </Button>
            </div>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-[20px] bg-forest p-8 text-white md:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-art-teal opacity-60 blur-3xl" />
            <div className="relative flex items-baseline justify-between gap-4">
              <h3 className="text-[22px] font-medium tracking-[-0.02em]">Pro</h3>
              <p className="font-mono text-[12px] text-art-mint/85">7-day free trial</p>
            </div>
            <p className="relative mt-6 flex items-baseline gap-2">
              <span className="text-[64px] font-medium leading-none tracking-[-0.05em] tabular">$9.99</span>
              <span className="text-[15px] text-sage">a month</span>
            </p>
            <p className="relative mt-4 max-w-[26rem] text-[15.5px] leading-[1.55] text-sage">
              Everything in Free, plus AI, deeper automation and your own look on every widget.
            </p>
            <ul className="relative mt-8 grid gap-2.5 border-t border-forest-border pt-7">
              {PRO.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white">
                  <Check forest />
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-9">
              <Button href={siteConfig.appStoreUrl} variant="mint" size="lg" className="w-full">
                Start the 7-day trial
              </Button>
            </div>
          </article>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="max-w-[40rem] text-[14px] leading-relaxed text-muted-foreground">
            Downgrading never deletes a review, a photo or a video. Pro features switch off; everything you
            collected stays.
          </p>
          <ArrowLink href="/pricing">Compare every feature</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
