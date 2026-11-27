"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Container } from "@/components/Container";
import { getTheme } from "@/widget-demo/appearance";
import { StillLife } from "@/widget-demo/StillLife";
import { getStorefront } from "@/widget-demo/storefronts";
import { RatingBadge, RatingSummary, ReviewCard, ReviewList, TrustBadge, WidgetStage } from "@/widget-demo/widgets";
import { useInView, useMediaQuery, usePrefersReducedMotion } from "@/lib/motion";
import { AppStars, ArrowLink, DemoNote, ProLabel, SectionIntro } from "./parts";

// The review lifecycle, as four tabs: collect, manage, display, build trust.
//
// Each tab pairs a short explanation with a demonstration of the real thing it describes —
// the request email, the moderation queue, the storefront widgets, the trust badge. The tabs
// advance on their own while the section is on screen, and stop for good the moment the
// visitor picks one: an auto-advancing panel that keeps moving after someone has chosen where
// to look is a carousel, and nobody reads a carousel.

const STORE = getStorefront("fashion");
const TOKENS = { ...getTheme(STORE.theme).tokens, spacing: { density: "compact" as const } };

const STEPS = [
  {
    id: "collect",
    label: "Collect",
    title: "Ask once the order has arrived.",
    body: "A request goes out after fulfilment, on the delay you set. Customers rate with one tap in the email, then add words, photos or a video. Reminders follow on days three and seven if they have not answered.",
    points: ["Automatic requests on every plan", "One-tap star rating in the email", "Reminder sequence on Pro"],
    href: "/review-requests",
    cta: "Review requests",
  },
  {
    id: "manage",
    label: "Manage",
    title: "Publish the trustworthy. Look at the rest.",
    body: "Set a minimum rating and a list of words you never want published. Reviews that clear both go live on their own; everything else waits in a queue for you. Reply by hand, or have a reply drafted in one of three voices.",
    points: ["Rules for rating and banned words", "A reason recorded for every hidden review", "AI reply drafts on Pro"],
    href: "/features/review-moderation",
    cta: "Moderation",
  },
  {
    id: "display",
    label: "Display",
    title: "Put the proof where the decision happens.",
    body: "A badge beside the price, the full review list below the fold, stars on every product card, a carousel on the homepage. Ten theme blocks, added from the Shopify Theme Editor and styled from one place.",
    points: ["Ten widgets, no theme code", "Photos and video inside the review", "One look across every widget"],
    href: "/widgets",
    cta: "All ten widgets",
  },
  {
    id: "trust",
    label: "Build trust",
    title: "A badge shoppers can check.",
    body: "The Trust Badge shows your rating from verified purchases only, and opens to explain what it is built from. Certification is earned from four checks that run against your own store, and it is withdrawn if one stops passing.",
    points: ["Verified Buyer marks from real orders", "Certification that can be lost", "Structured data for search engines"],
    href: "/trust",
    cta: "Trust and certification",
  },
] as const;

const ADVANCE_MS = 7000;

export function Lifecycle() {
  const baseId = useId();
  const reducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Only where the panel has a fixed height. On small screens each demonstration is as tall
  // as its content, so advancing on a timer would move the page under the reader's thumb.
  const fixedPanel = useMediaQuery("(min-width: 1024px)");
  const advancing = auto && inView && !reducedMotion && fixedPanel;

  useEffect(() => {
    if (!advancing) return;
    const timer = setTimeout(() => setActive((value) => (value + 1) % STEPS.length), ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [advancing, active]);

  const choose = (index: number) => {
    setAuto(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + STEPS.length) % STEPS.length;
    choose(next);
    tabRefs.current[next]?.focus();
  };

  const step = STEPS[active];

  return (
    <section className="border-t border-border py-[var(--section-y)]" aria-labelledby={`${baseId}-title`}>
      <Container>
        <SectionIntro index="01" label="How it works" id={`${baseId}-title`} title="From the order to the proof, in four moves.">
          Collecting a review, deciding whether to publish it, showing it, and standing behind it are one
          job. Imagyn treats them as one system.
        </SectionIntro>

        <div ref={ref} className="mt-14 grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] lg:items-start">
          {/* Four buttons, each of which shows its demonstration in the panel beside them. They
              are disclosure buttons rather than ARIA tabs: on desktop the selected one also
              opens its own explanation in place, and a tablist may contain nothing but tabs. */}
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
            {STEPS.map((item, index) => {
              const selected = index === active;
              return (
                <div key={item.id} className="lc-tab shrink-0 lg:shrink" data-selected={selected ? "" : undefined}>
                  <button
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    id={`${baseId}-tab-${item.id}`}
                    aria-expanded={selected}
                    aria-controls={`${baseId}-panel`}
                    onClick={() => choose(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className="lc-tab-button"
                  >
                    <span className="font-mono text-[12px] tabular text-muted-foreground">0{index + 1}</span>
                    <span className="text-[19px] font-medium tracking-[-0.02em] lg:text-[22px]">{item.label}</span>
                  </button>
                  <div className="lc-tab-detail hidden lg:grid" inert={!selected}>
                    <div className="overflow-hidden">
                      <StepCopy step={item} />
                    </div>
                  </div>
                  <span className="lc-tab-progress" aria-hidden="true" data-running={selected && advancing ? "" : undefined} />
                </div>
              );
            })}
          </div>

          <div className="lg:hidden">
            <StepCopy step={step} />
          </div>

          <div
            id={`${baseId}-panel`}
            role="region"
            aria-label={`${step.label}: a demonstration`}
            className="lc-panel"
          >
            <div key={step.id} className="lc-panel-inner" data-static={reducedMotion ? "" : undefined}>
              {step.id === "collect" ? <CollectDemo /> : null}
              {step.id === "manage" ? <ManageDemo reducedMotion={reducedMotion} /> : null}
              {step.id === "display" ? <DisplayDemo /> : null}
              {step.id === "trust" ? <TrustDemo /> : null}
            </div>
          </div>
        </div>

        <div className="mt-4 lg:ml-[calc(43.8%+1.3rem)]">
          <DemoNote>Sample store, orders and reviews, for demonstration.</DemoNote>
        </div>
      </Container>
    </section>
  );
}

function StepCopy({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <div className="pb-6 pt-1 lg:pl-[2.35rem] lg:pr-6">
      <p className="text-[17px] font-medium leading-snug tracking-[-0.01em] text-foreground">{step.title}</p>
      <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground text-pretty">{step.body}</p>
      <ul className="mt-4 flex flex-col gap-1.5">
        {step.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[14px] text-foreground">
            <svg width="14" height="14" viewBox="0 0 14 14" className="mt-[3px] shrink-0 text-brand" aria-hidden="true">
              <path d="M2.5 7.4l2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {point}
          </li>
        ))}
      </ul>
      <ArrowLink href={step.href} className="mt-5">
        {step.cta}
      </ArrowLink>
    </div>
  );
}

/* ------------------------------------------------------------------------------ Collect */

const TIMELINE = [
  { label: "Order fulfilled", note: "Trigger" },
  { label: "Your delay", note: "You choose" },
  { label: "Request", note: "Email" },
  { label: "Reminder", note: "Day 3", pro: true },
  { label: "Final reminder", note: "Day 7", pro: true },
];

export function CollectDemo() {
  return (
    <div className="lc-collect">
      <ol className="lc-timeline" aria-label="When a review request is sent">
        {TIMELINE.map((node, index) => (
          <li key={node.label} className="lc-node" style={{ animationDelay: `${200 + index * 380}ms` }}>
            <span className="lc-node-dot" aria-hidden="true" />
            <span className="lc-node-label">{node.label}</span>
            <span className="lc-node-note">
              {node.note}
              {node.pro ? <ProLabel /> : null}
            </span>
          </li>
        ))}
      </ol>

      <div className="lc-email" aria-label="The review request email">
        <div className="lc-email-bar">
          <span className="lc-email-avatar">M</span>
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-medium text-foreground">{STORE.store}</span>
            <span className="block truncate text-[12px] text-muted-foreground">How was your {STORE.product.name}?</span>
          </span>
          <span className="ml-auto font-mono text-[11px] text-muted-foreground">now</span>
        </div>
        <div className="lc-email-body">
          <StillLife subject={STORE.product.subject} palette={STORE.palette} className="lc-email-thumb" />
          <p className="mt-4 text-[18px] font-medium leading-snug tracking-[-0.015em] text-foreground">
            Priya, how is the tote treating you?
          </p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
            Tap a star to rate it. It takes about a minute, and it helps the next customer choose.
          </p>
          <div className="lc-email-stars" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
              <svg key={index} viewBox="0 0 24 24" style={{ animationDelay: `${1500 + index * 90}ms` }}>
                <path d="M12 2.75l2.84 5.75 6.36.92-4.6 4.48 1.09 6.34L12 17.46l-5.69 3.18 1.09-6.34-4.6-4.48 6.36-.92L12 2.75z" />
              </svg>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="1.75" y="3.75" width="12.5" height="9.5" rx="2" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="8" cy="8.5" r="2.4" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            Add a photo or a short video on the next step
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------- Manage */

const QUEUE = [
  { rating: 5, title: "Sturdy and roomy", meta: "Priya N. · Field Canvas Tote", status: "approved", reason: "Auto-published: meets your 4-star minimum" },
  { rating: 5, title: "Great everyday bag", meta: "Daniel O. · Field Canvas Tote", status: "arriving", reason: "Auto-published: meets your 4-star minimum" },
  { rating: 2, title: "Strap stitching came loose", meta: "R. Okafor · Field Canvas Tote", status: "held", reason: "Below your minimum: waiting for you" },
] as const;

const TONES = ["Friendly", "Direct", "Elegant"] as const;
const REPLY =
  "Thank you, Priya. Good to hear the wax finish is holding up in the rain, and that the laptop fits with room to spare.";

export function ManageDemo({ reducedMotion: forced }: { reducedMotion?: boolean } = {}) {
  const prefersReduced = usePrefersReducedMotion();
  const reducedMotion = forced ?? prefersReduced;
  const [typed, setTyped] = useState(reducedMotion ? REPLY.length : 0);

  useEffect(() => {
    if (reducedMotion) return;
    let index = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        index += 2;
        setTyped(Math.min(index, REPLY.length));
        if (index >= REPLY.length && interval) clearInterval(interval);
      }, 24);
    }, 2300);
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [reducedMotion]);

  return (
    <div className="lc-manage">
      <div className="lc-queue" role="table" aria-label="Moderation queue">
        <div className="lc-queue-head" role="row">
          <span role="columnheader">Review</span>
          <span role="columnheader" className="text-right">
            Status
          </span>
        </div>
        {QUEUE.map((row, index) => (
          <div key={row.title} className="lc-queue-row" role="row" data-status={row.status} style={{ animationDelay: `${120 + index * 140}ms` }}>
            <span role="cell" className="min-w-0">
              <span className="flex items-center gap-2.5">
                <AppStars rating={row.rating} size={13} />
                <span className="truncate text-[14px] font-medium text-foreground">{row.title}</span>
              </span>
              <span className="mt-0.5 block truncate text-[12.5px] text-muted-foreground">{row.meta}</span>
              <span className="mt-1 block truncate text-[12px] text-muted-foreground">{row.reason}</span>
            </span>
            <span role="cell" className="flex justify-end">
              {row.status === "held" ? (
                <span className="lc-badge lc-badge-held">Pending</span>
              ) : row.status === "approved" ? (
                <span className="lc-badge lc-badge-approved">Approved</span>
              ) : (
                <span className="lc-badge-swap">
                  <span className="lc-badge lc-badge-held">Pending</span>
                  <span className="lc-badge lc-badge-approved">Approved</span>
                </span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="lc-reply">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[13px] font-medium text-foreground">
            Reply to Priya N.
            <ProLabel />
          </p>
          <div className="lc-tones" role="group" aria-label="Reply voice">
            {TONES.map((tone, index) => (
              <span key={tone} className="lc-tone" data-selected={index === 0 ? "" : undefined}>
                {tone}
              </span>
            ))}
          </div>
        </div>
        <p className="lc-reply-text">
          <span className="sr-only">{REPLY}</span>
          <span aria-hidden="true">{REPLY.slice(0, typed)}</span>
          {typed < REPLY.length ? <span className="lc-caret" aria-hidden="true" /> : null}
        </p>
        <p className="mt-2 text-[12px] text-muted-foreground">A draft for you to edit. Nothing is sent until you send it.</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------ Display */

export function DisplayDemo() {
  return (
    <div className="lc-display" style={{ background: STORE.page.background, color: STORE.page.text }}>
      <div className="lc-browser-bar">
        <span className="lc-browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lc-browser-url">{STORE.domain}/products/field-canvas-tote</span>
      </div>

      <div className="lc-pdp">
        <StillLife subject={STORE.product.subject} palette={STORE.palette} className="lc-pdp-image" title={STORE.product.name} />
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em]" style={{ color: STORE.page.muted }}>
            {STORE.store}
          </p>
          <p className="mt-1.5 text-[22px] font-medium leading-tight tracking-[-0.02em]">{STORE.product.name}</p>
          <div className="lc-place" style={{ animationDelay: "350ms" }}>
            <WidgetStage tokens={TOKENS} inheritColor={STORE.page.text} className="text-[14px]">
              <RatingBadge rating={Number(STORE.rating.average)} count={STORE.rating.count} />
            </WidgetStage>
            <span className="lc-callout">Rating Badge</span>
          </div>
          <p className="mt-2 text-[16px] tabular">{STORE.product.price}</p>
          <span
            className="mt-3 inline-flex h-10 items-center px-5 text-[13px] font-medium"
            style={{ background: STORE.page.buttonBg, color: STORE.page.buttonText, borderRadius: STORE.page.radius }}
          >
            Add to bag
          </span>
        </div>
      </div>

      <div className="lc-place lc-place-block" style={{ animationDelay: "900ms", borderColor: STORE.page.rule }}>
        <span className="lc-callout lc-callout-top">Product Reviews</span>
        <WidgetStage tokens={TOKENS} inheritColor={STORE.page.text}>
          <RatingSummary average={STORE.rating.average} count={STORE.rating.count} histogram={STORE.rating.histogram} />
          <ReviewList>
            <ReviewCard review={STORE.reviews[0]} palette={STORE.palette} showHelpful={false} />
          </ReviewList>
        </WidgetStage>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------------- Trust */

// The four pillars, by the names the app gives them (trustCertification.presentation.ts) and
// the thresholds it actually enforces (trustCertification.server.ts).
const PILLARS = [
  { title: "Transparent review practices", detail: "At least 95% of verified reviews are published" },
  { title: "Payment and checkout availability", detail: "A real order has completed through a working gateway" },
  { title: "Transparent shipping and refund policy", detail: "Both policies state real terms and a timeframe" },
  { title: "Verified store history", detail: "The store has been active for 90 days or more" },
];

export function TrustDemo() {
  return (
    <div className="lc-trust">
      <div className="lc-trust-badge">
        <WidgetStage tokens={getTheme("amber").tokens} inheritColor="#1e1f1c" className="text-[15px]">
          <TrustBadge rating="4.8" verified={STORE.rating.verified} />
        </WidgetStage>
        <svg width="18" height="26" viewBox="0 0 18 26" fill="none" aria-hidden="true" className="lc-trust-arrow">
          <path d="M9 1v22m0 0l-6-6m6 6l6-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="lc-trust-panel">
        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
          <p className="text-[15px] font-medium text-foreground">Verified reviews</p>
          <p className="font-mono text-[12px] text-muted-foreground">What shoppers see when they open the badge</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 border-b border-border py-4">
          <div>
            <dt className="text-[12.5px] text-muted-foreground">Verified reviews</dt>
            <dd className="mt-0.5 text-[26px] font-medium tracking-[-0.03em] tabular text-foreground">{STORE.rating.verified}</dd>
          </div>
          <div>
            <dt className="text-[12.5px] text-muted-foreground">Verified average</dt>
            <dd className="mt-0.5 text-[26px] font-medium tracking-[-0.03em] tabular text-foreground">4.8</dd>
          </div>
        </dl>
        <ul className="flex flex-col pt-2">
          {PILLARS.map((pillar, index) => (
            <li key={pillar.title} className="lc-pillar" style={{ animationDelay: `${500 + index * 260}ms` }}>
              <span className="lc-pillar-check" aria-hidden="true">
                <svg viewBox="0 0 14 14" width="12" height="12">
                  <path d="M3 7.3l2.6 2.6L11 4.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-[14px] font-medium text-foreground">{pillar.title}</span>
                <span className="block text-[12.5px] text-muted-foreground">{pillar.detail}</span>
              </span>
              <span className="ml-auto font-mono text-[11.5px] text-brand">Met</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
