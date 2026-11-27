"use client";

import { useEffect, useState } from "react";
import { getTheme, type AppearanceTokens } from "@/widget-demo/appearance";
import { StillLife } from "@/widget-demo/StillLife";
import { getStorefront, type DemoReview } from "@/widget-demo/storefronts";
import { RatingBadge, RatingSummary, ReviewCard, ReviewList, WidgetStage } from "@/widget-demo/widgets";
import { usePrefersReducedMotion } from "@/lib/motion";

// The hero demonstration: one review's whole life, in about eight seconds.
//
//   1. a request arrives in a customer's inbox and they tap a rating;
//   2. the review lands on the product page, verified;
//   3. the counts move — the badge beside the price and the summary below it.
//
// It is built from the real storefront widgets (see widget-demo/widgets.tsx), not a drawing of
// them, set on the app's own artwork grammar: a pale-green stage, one soft glow, paper objects
// slightly tilted. The three captions under the stage name what is happening, so the motion
// explains the product instead of decorating it.
//
// With reduced motion the stage renders its finished state once and never moves.

const STORE = getStorefront("home");

// Compact spacing is one of Brand Studio's three real densities. The hero uses it because the
// stage is small; nothing else about the Amber theme is changed.
const TOKENS: AppearanceTokens = { ...getTheme("amber").tokens, spacing: { density: "compact" } };

// The reviews that take turns arriving. The first is the storefront's own top review.
const INCOMING: DemoReview[] = [
  STORE.reviews[0],
  {
    name: "Aiko T.",
    date: "Nov 18, 2026",
    rating: 5,
    verified: true,
    title: "Even better in person",
    body: "The glaze catches the light beautifully and it feels substantial in the hand.",
    helpful: 3,
    media: ["mug"],
  },
  {
    name: "Leon F.",
    date: "Nov 21, 2026",
    rating: 5,
    verified: true,
    title: "A proper mug",
    body: "Thick walls, generous size, and it came packed like it mattered. Ordering the set.",
    helpful: 2,
    media: ["plant", "mug"],
  },
];

const STEPS = ["Request sent", "Review received", "Live on your store"] as const;

// Milliseconds each phase holds before the next. Phase 0 is the request, 1 the tapped rating,
// 2 the review arriving, 3 the counts moving and the rest.
const PHASE_MS = [1500, 1500, 1700, 3400];

export function HeroStage() {
  const reducedMotion = usePrefersReducedMotion();
  const [cycle, setCycle] = useState(0);
  const [phase, setPhase] = useState(0);
  // Rendered identically on the server and on first paint, then started — so the stage never
  // flashes from one state to another as it hydrates.
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const start = setTimeout(() => setRunning(true), 600);
    return () => clearTimeout(start);
  }, [reducedMotion]);

  useEffect(() => {
    if (!running || reducedMotion) return;
    const timer = setTimeout(() => {
      if (phase === PHASE_MS.length - 1) {
        setCycle((value) => value + 1);
        setPhase(0);
      } else {
        setPhase(phase + 1);
      }
    }, PHASE_MS[phase]);
    return () => clearTimeout(timer);
  }, [phase, running, reducedMotion]);

  // Before the loop starts (and whenever motion is reduced) the stage shows its finished state.
  const settled = !running || reducedMotion;
  const shown = settled ? 3 : phase;

  const review = INCOMING[cycle % INCOMING.length];
  const arrived = shown >= 2;
  const counted = shown >= 3;
  const count = STORE.rating.count + cycle + (counted ? 1 : 0);
  const histogram: [number, number, number, number, number] = [
    STORE.rating.histogram[0] + cycle + (counted ? 1 : 0),
    STORE.rating.histogram[1],
    STORE.rating.histogram[2],
    STORE.rating.histogram[3],
    STORE.rating.histogram[4],
  ];
  const activeStep = shown <= 1 ? 0 : shown === 2 ? 1 : 2;

  return (
    <div className="hs" data-phase={shown} data-settled={settled ? "" : undefined}>
      <div
        className="hs-stage"
        role="img"
        aria-label="A review request is sent, the customer rates five stars, and the review appears on the product page with the rating count updated."
      >
        <span className="hs-glow" aria-hidden="true" />

        {/* The product page fragment: image, title, the Rating Badge, price, buy button. */}
        <div className="hs-paper hs-product" aria-hidden="true">
          <StillLife subject={STORE.product.subject} palette={STORE.palette} className="hs-product-image" />
          <div className="hs-product-body">
            <p className="hs-product-store">{STORE.store}</p>
            <p className="hs-product-name">{STORE.product.name}</p>
            <WidgetStage tokens={TOKENS} inheritColor={STORE.page.text} className="hs-product-badge">
              <RatingBadge
                rating={Number(STORE.rating.average)}
                count={
                  <span key={count} className="hs-tick tabular">
                    {count}
                  </span>
                }
              />
            </WidgetStage>
            <div className="hs-product-buy">
              <span className="hs-product-price tabular">{STORE.product.price}</span>
              <span className="hs-product-button">Add to cart</span>
            </div>
          </div>
        </div>

        {/* The review request, as it reads in an inbox: one question, five stars to tap. */}
        <div className="hs-paper hs-mail" aria-hidden="true">
          <div className="hs-mail-head">
            <span className="hs-mail-avatar">H</span>
            <span className="hs-mail-from">
              <span className="hs-mail-sender">{STORE.store}</span>
              <span className="hs-mail-subject">How was your {STORE.product.name}?</span>
            </span>
          </div>
          <div className="hs-mail-stars" key={`stars-${cycle}`}>
            {Array.from({ length: 5 }, (_, index) => (
              <svg key={index} viewBox="0 0 24 24" className="hs-mail-star" style={{ transitionDelay: `${index * 70}ms` }}>
                <path d="M12 2.75l2.84 5.75 6.36.92-4.6 4.48 1.09 6.34L12 17.46l-5.69 3.18 1.09-6.34-4.6-4.48 6.36-.92L12 2.75z" />
              </svg>
            ))}
          </div>
          <p className="hs-mail-note">
            <span className="hs-mail-note-idle">Tap a star to rate</span>
            <span className="hs-mail-note-done">Thanks, {review.name.split(" ")[0]}</span>
          </p>
        </div>

        {/* The Product Reviews widget: summary, distribution, and the newest review. */}
        <div className="hs-paper hs-widget" aria-hidden="true">
          <WidgetStage tokens={TOKENS} inheritColor={STORE.page.text}>
            <RatingSummary
              average={STORE.rating.average}
              count={
                <span key={count} className="hs-tick tabular">
                  {count}
                </span>
              }
              histogram={histogram}
            />
            <ReviewList>
              <ReviewCard
                key={`${cycle}-${review.name}`}
                review={review}
                palette={STORE.palette}
                showReply={false}
                showHelpful={false}
                className={`hs-arrival${arrived ? " is-in" : ""}`}
              />
            </ReviewList>
          </WidgetStage>
        </div>
      </div>

      <ol className="hs-steps" aria-hidden="true">
        {STEPS.map((step, index) => (
          <li key={step} className="hs-step" data-active={index === activeStep ? "" : undefined} data-done={index < activeStep ? "" : undefined}>
            <span className="hs-step-index">0{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
