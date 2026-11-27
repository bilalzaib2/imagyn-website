import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Review analytics",
  description:
    "See your rating distribution, reviews and requests over time, time to review, moderation outcomes and which requests convert, all from your store's own data.",
  path: "/analytics",
});

// The sections of the app's Analytics screen (app/components/analytics/AnalyticsScreen.tsx) and
// dashboard (app/routes/app._index.tsx). Every figure there is computed from the store's own
// rows; the screen shows "not enough data" rather than an invented comparison.

const SAMPLE = [
  { label: "Average rating", value: "4.6", note: "across 64 published" },
  { label: "Verified purchases", value: "80%", note: "51 of 64" },
  { label: "Request completion", value: "39%", note: "83 of 212 sent" },
];

const DISTRIBUTION = [
  { stars: 5, count: 38, pct: 59 },
  { stars: 4, count: 14, pct: 22 },
  { stars: 3, count: 7, pct: 11 },
  { stars: 2, count: 3, pct: 5 },
  { stars: 1, count: 2, pct: 3 },
];

function Sample() {
  return (
    <figure className="rounded-[22px] bg-art-fog p-[clamp(14px,3vw,28px)]">
      <div className="rounded-[16px] border border-border bg-surface p-5">
        <dl className="grid grid-cols-3 gap-4 border-b border-border pb-5">
          {SAMPLE.map((item, index) => (
            <div key={item.label} className={index === 0 ? "rounded-[10px] bg-brand-soft p-3" : "p-3"}>
              <dt className="text-[12.5px] text-muted-foreground">{item.label}</dt>
              <dd className="mt-1 text-[26px] font-medium leading-none tracking-[-0.03em] tabular text-foreground">{item.value}</dd>
              <dd className="mt-1.5 text-[12px] text-muted-foreground">{item.note}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[14px] font-medium text-foreground">Rating distribution</p>
        <ul className="mt-3 grid gap-2">
          {DISTRIBUTION.map((row) => (
            <li key={row.stars} className="grid grid-cols-[2.5rem_minmax(0,1fr)_2rem_2.5rem] items-center gap-3 text-[12.5px] tabular text-muted-foreground">
              <span>{row.stars} star</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
                <span className="block h-full rounded-full bg-brand" style={{ width: `${row.pct}%` }} />
              </span>
              <span className="text-right text-foreground">{row.count}</span>
              <span className="text-right">{row.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-[12px] text-muted-foreground">Sample figures, laid out as the app&rsquo;s dashboard shows them.</figcaption>
    </figure>
  );
}

export default function AnalyticsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Analytics", href: "/analytics" },
        ]}
        label="Analytics · Every plan"
        title="Your reviews, read as a trend, not a pile."
        lede="How customers rate you, how fast reviews arrive and which requests turn into reviews, computed from your own store. Where there is not enough data to compare, the app says so instead of guessing."
        secondary={{ label: "See pricing", href: "/pricing" }}
        aside={<Sample />}
      />

      <Block index="01" label="What you see" title="One screen, from your own data.">
        <Rows
          columns={2}
          items={[
            { title: "Rating distribution", body: "Published reviews, star by star, so a slipping product shows up early." },
            { title: "Reviews over time", body: "Volume across the period you pick." },
            { title: "Requests over time", body: "Sent and completed, so you can see whether your timing works." },
            { title: "Time to review", body: "How long customers take to answer a request." },
            { title: "What converts", body: "Completion broken out by how a request was sent and how long after fulfilment." },
            { title: "Moderation", body: "Published, pending and not shown, with the reasons reviews were held." },
          ]}
        />
      </Block>

      <Block index="02" label="On the dashboard" title="The figures that need you today." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Needs your attention", body: "Reviews awaiting moderation, reviews held by your rules, requests waiting to send." },
            { title: "Headline figures", body: "Average rating, total reviews, verified purchase share and request completion." },
            { title: "AI Spotlight", body: "What customers say about the store overall, from the store-wide AI summary.", pro: true },
          ]}
        />
      </Block>

      <Block index="03" label="Related" title="Where the numbers come from.">
        <LinkIndex
          links={[
            { label: "Review requests", href: "/review-requests", note: "The requests behind completion and conversion." },
            { label: "Moderation", href: "/features/review-moderation", note: "What was held, and why." },
            { label: "AI summaries", href: "/ai", note: "What the reviews say, not just how many.", pro: true },
            { label: "Trust and certification", href: "/trust", note: "Built on the same verified counts." },
          ]}
        />
      </Block>

      <CloseCta title="See what's actually working." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
