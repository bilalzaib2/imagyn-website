import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ProLabel } from "@/components/home/parts";
import { Block, Checklist, CloseCta, PageHero, Questions, Rows } from "@/components/page/kit";
import { siteConfig } from "@/lib/constants";
import { FREE_FEATURES as FREE, PLAN_PRICE, PLAN_TRIAL_DAYS, PRO_FEATURES as PRO } from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description: `Imagyn Reviews is free for unlimited reviews and review requests. Pro is ${PLAN_PRICE} a month after a ${PLAN_TRIAL_DAYS}-day free trial, for AI summaries, automatic reminders and Brand Studio.`,
  path: "/pricing",
});

// Every row is checked against the app: app/services/billing/plans.ts for what each plan is
// sold as, and app/services/permissions.ts plus the enforcement point named beside each Pro row
// for what each plan can actually do. A capability with no enforcement point and no shipped UI
// is not listed. Nothing is marked "coming soon": unbuilt features are simply absent.



type Cell = boolean | string;
const TABLE: { name: string; rows: { label: string; free: Cell; pro: Cell }[] }[] = [
  {
    name: "Collect",
    rows: [
      { label: "Reviews and review requests", free: "Unlimited", pro: "Unlimited" },
      { label: "Automatic request after fulfilment", free: true, pro: true },
      { label: "Manual requests by order, customer or CSV", free: true, pro: true },
      { label: "One-tap star rating in the request email", free: true, pro: true },
      { label: "Automatic reminder emails (3 and 7 days by default)", free: false, pro: true },
      { label: "Photo and video reviews", free: true, pro: true },
    ],
  },
  {
    name: "Email",
    rows: [
      { label: "Email Studio: copy, colours, type, layout, logos", free: true, pro: true },
      { label: "Edit request and reminder templates", free: true, pro: true },
      { label: "Your brand name as the sender", free: false, pro: true },
      { label: "Remove “Powered by Imagyn Reviews”", free: false, pro: true },
    ],
  },
  {
    name: "Manage",
    rows: [
      { label: "Moderation by minimum rating and banned words", free: true, pro: true },
      { label: "Merchant replies", free: true, pro: true },
      { label: "AI reply drafts", free: false, pro: true },
      { label: "Helpful votes", free: true, pro: true },
      { label: "Analytics", free: true, pro: true },
      { label: "CSV export", free: true, pro: true },
    ],
  },
  {
    name: "Display",
    rows: [
      { label: "Product Reviews, Rating Badge, Collection Rating Badge", free: true, pro: true },
      { label: "Review Carousel, Store Reviews, Floating Reviews, Trust Badge", free: true, pro: true },
      { label: "Grid and carousel layouts for the reviews widget", free: "List", pro: true },
      { label: "Video Reviews Carousel", free: false, pro: true },
      { label: "Product and Store AI Summary blocks", free: false, pro: true },
      { label: "Brand Studio themes, styles and per-widget looks", free: false, pro: true },
      { label: "Public review site", free: true, pro: true },
    ],
  },
  {
    name: "Trust and search",
    rows: [
      { label: "Verified Buyer badge", free: true, pro: true },
      { label: "Trust certification", free: true, pro: true },
      { label: "SEO structured data", free: true, pro: true },
      { label: "Google Shopping review feed", free: true, pro: true },
    ],
  },
  {
    name: "Grow and switch",
    rows: [
      { label: "Rewards, coupons and referrals", free: true, pro: true },
      { label: "Imports from Judge.me, Loox, Stamped, Ali Reviews, CSV", free: "Unlimited", pro: "Unlimited" },
      { label: "Support", free: "Email", pro: "Priority" },
    ],
  },
];

function CellMark({ value, forest = false }: { value: Cell; forest?: boolean }) {
  if (typeof value === "string") return <span className="text-[12.5px] text-foreground sm:text-[13.5px]">{value}</span>;
  if (!value) return <span className="text-muted-foreground" aria-label="Not included">&mdash;</span>;
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" className={forest ? "text-brand" : "text-brand"} role="img" aria-label="Included">
      <path d="M2.5 7.4l2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const QUESTIONS = [
  { q: "Do I need a card to start?", a: `No. The Free plan has no time limit and asks for no card. Pro starts with a ${PLAN_TRIAL_DAYS}-day free trial, and Shopify only charges after it ends.` },
  {
    q: "Is anything on Free limited by volume?",
    a: "No. Reviews, review requests and imports are unlimited on both plans. The price does not change with your order count or your review count.",
  },
  { q: "How am I billed?", a: "Through Shopify, on your store's regular Shopify invoice. You upgrade, downgrade or cancel from the Billing screen inside the app." },
  {
    q: "What happens to my reviews if I downgrade?",
    a: "Nothing is deleted or hidden. Pro features switch off: AI summaries stop showing, reminders stop sending, the reviews widget returns to the list layout, and the Video Reviews Carousel stops rendering. Every review, photo and video you collected stays.",
  },
  { q: "Is there a setup fee or a contract?", a: "No setup fee, no contract. Pro is billed monthly and can be cancelled at any time." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Pricing", href: "/pricing" },
        ]}
        label="Pricing"
        title="Two plans. Neither one counts your orders."
        lede="The Free plan is the whole core product with no review limit and no time limit. Pro is one flat price for AI, automation and full brand control, billed through Shopify."
        primary={null}
      />

      <section className="pb-[var(--section-y-tight)]">
        <Container>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <article className="flex flex-col rounded-[20px] border border-border bg-surface p-8 md:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-[22px] font-medium tracking-[-0.02em] text-foreground">Free</h2>
                <p className="font-mono text-[12px] text-muted-foreground">No card, no time limit</p>
              </div>
              <p className="mt-6 text-[64px] font-medium leading-none tracking-[-0.05em] tabular text-foreground">$0</p>
              <p className="mt-4 max-w-[26rem] text-[15.5px] leading-[1.55] text-muted-foreground">Everything you need to collect, moderate and show reviews.</p>
              <div className="mt-8 border-t border-border pt-7">
                <Checklist items={FREE} />
              </div>
              <div className="mt-auto pt-9">
                <Button href={siteConfig.appStoreUrl} variant="secondary" size="lg" className="w-full">
                  Install free on Shopify
                </Button>
              </div>
            </article>

            <article className="relative flex flex-col overflow-hidden rounded-[20px] bg-forest p-8 text-white md:p-10">
              <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-art-teal opacity-60 blur-3xl" />
              <div className="relative flex items-baseline justify-between gap-4">
                <h2 className="text-[22px] font-medium tracking-[-0.02em]">Pro</h2>
                <p className="font-mono text-[12px] text-art-mint">{PLAN_TRIAL_DAYS}-day free trial</p>
              </div>
              <p className="relative mt-6 flex items-baseline gap-2">
                <span className="text-[64px] font-medium leading-none tracking-[-0.05em] tabular">{PLAN_PRICE}</span>
                <span className="text-[15px] text-sage">a month</span>
              </p>
              <p className="relative mt-4 max-w-[26rem] text-[15.5px] leading-[1.55] text-sage">Everything in Free, plus:</p>
              <div className="relative mt-8 border-t border-forest-border pt-7">
                <Checklist items={PRO} tone="forest" />
              </div>
              <div className="relative mt-auto pt-9">
                <Button href={siteConfig.appStoreUrl} variant="mint" size="lg" className="w-full">
                  Start the {PLAN_TRIAL_DAYS}-day trial
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <Block index="01" label="Compare" title="Every feature, by plan." lede="Checked against what the app enforces today. Anything not built yet is not on this list.">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Features included in the Free and Pro plans</caption>
            <thead className="sticky top-[68px] z-10 bg-background">
              <tr className="border-b border-border-strong">
                <th scope="col" className="py-4 pr-4 font-mono text-[12px] font-normal text-muted-foreground">
                  Feature
                </th>
                <th scope="col" className="w-16 py-4 text-center text-[15px] font-medium text-foreground sm:w-28">
                  Free
                </th>
                <th scope="col" className="w-16 py-4 text-center text-[15px] font-medium text-foreground sm:w-28">
                  <span className="inline-flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
                    Pro <ProLabel />
                  </span>
                </th>
              </tr>
            </thead>
            {TABLE.map((group) => (
              <tbody key={group.name}>
                <tr>
                  <th scope="rowgroup" colSpan={3} className="pt-9 pb-2 text-left text-[17px] font-medium tracking-[-0.01em] text-foreground">
                    {group.name}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <th scope="row" className="py-3.5 pr-3 text-[14.5px] font-normal leading-snug text-foreground sm:pr-4 sm:text-[15px]">
                      {row.label}
                    </th>
                    <td className="py-3.5 text-center">
                      <span className="inline-flex justify-center">
                        <CellMark value={row.free} />
                      </span>
                    </td>
                    <td className="py-3.5 text-center">
                      <span className="inline-flex justify-center">
                        <CellMark value={row.pro} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </Block>

      <Block index="02" label="How we price" title="One flat price, so growing never costs more." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "No order bands", body: "Many review apps raise the price as order volume grows. Neither Imagyn plan counts orders." },
            { title: "The core is free", body: "Collecting, moderating and showing reviews is the whole Free plan, with no limit on reviews, requests or imports." },
            { title: "Pro is the extras", body: "AI, automatic reminders and full brand control. Downgrade and every review stays." },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="03" />

      <CloseCta title="Start free. Add Pro when you want it." />
    </>
  );
}
