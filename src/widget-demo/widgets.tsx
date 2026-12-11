import type { CSSProperties, ReactNode } from "react";
import "./storefront.generated.css";
import { StillLife, type StillLifePalette, type StillLifeSubject } from "./StillLife";
import { resolveAppearanceVars, type AppearanceTokens, type CssVars } from "./appearance";
import type { DemoReview } from "./storefronts";

// The storefront widgets, rendered for the website.
//
// Every element below carries the theme extension's REAL class names and is styled by its REAL
// stylesheets (storefront.generated.css, copied from the app by scripts/sync-from-app.mjs).
// The markup mirrors what the storefront scripts emit — reviews-widget.js's renderList,
// ImagynShared.renderStars and renderHistogram, and the fixtures the app's own Brand Studio
// preview uses (app/routes/appearance-preview.tsx). Only the data is invented.
//
// What this is not: the storefront JavaScript. Nothing here fetches a review, submits a form or
// opens a lightbox. It is the same paint, driven by sample data, which is the honest scope for
// a demonstration and is stated beside each one.

/** Scopes a look to one demonstration. The storefront writes these variables to :root; here
 *  they sit on a wrapper so several looks can share a page. */
export function WidgetStage({
  tokens,
  fontFamily,
  inheritColor,
  className = "",
  style,
  children,
}: {
  tokens: AppearanceTokens;
  /** The host theme's body font — what `--font-body-family` is on a real Shopify theme. */
  fontFamily?: string;
  /** The host page's text colour, used when the look leaves textColor unset. */
  inheritColor?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const vars: CssVars = resolveAppearanceVars(tokens);
  if (fontFamily) vars["--font-body-family"] = fontFamily;

  return (
    <div
      className={`imagyn-text ${className}`}
      style={{ ...(vars as CSSProperties), color: tokens.colors.textColor ?? inheritColor, ...style }}
    >
      {children}
    </div>
  );
}

/** ImagynShared.renderStars — one element per star so filled and empty take different colours. */
export function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <>
      {Array.from({ length: 5 }, (_, index) =>
        index < full ? (
          <span key={index} className="imagyn-star">
            ★
          </span>
        ) : (
          <span key={index} className="imagyn-star imagyn-star--empty">
            ☆
          </span>
        ),
      )}
    </>
  );
}

function VerifiedBadge() {
  return (
    <span className="imagyn-review-card__verified">
      <svg className="imagyn-review-card__verified-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <circle cx="10" cy="10" r="10" fill="currentColor" />
        <path
          d="M6 10.4 8.7 13 14 7.5"
          stroke="var(--imagyn-color-surface, #fff)"
          strokeWidth="1.7"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="imagyn-review-card__verified-label">Verified Buyer</span>
    </span>
  );
}

/** The compact stars-and-count line that sits near a product title. */
export function RatingBadge({ rating, count }: { rating: number; count: ReactNode }) {
  return (
    <span className="imagyn-card-badge">
      <span className="imagyn-card-badge__stars" aria-hidden="true">
        <Stars rating={rating} />
      </span>
      <span className="imagyn-card-badge__count">({count})</span>
      <span className="imagyn-visually-hidden">Rated {rating} out of 5</span>
    </span>
  );
}

export function TrustBadge({ rating, verified }: { rating: string; verified: number }) {
  return (
    <span className="imagyn-trust-badge-wrap imagyn-trust-badge-wrap--left">
      {/* A real <button> on the storefront, where it opens the details panel. Here it is
          inert, so it is drawn as a span: a control that does nothing is not offered. */}
      <span className="imagyn-trust-badge">
        <span className="imagyn-trust-badge__stars" aria-hidden="true">
          <Stars rating={Number(rating)} />
        </span>
        <span className="imagyn-trust-badge__rating">{rating}</span>
        <span className="imagyn-trust-badge__count">({verified} verified reviews)</span>
        <span className="imagyn-trust-badge__certified">
          <svg className="imagyn-trust-badge__certified-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.5 12.2 6l5 .7-3.6 3.5.85 5-4.45-2.35L5.55 15.2l.85-5L2.8 6.7 7.8 6z" />
          </svg>
          <span>Imagyn Certified</span>
        </span>
      </span>
    </span>
  );
}

/** ImagynShared.renderHistogram. `filled` false holds every bar at zero, which is how the
 *  storefront draws it for one frame before animating to the real widths. */
export function Histogram({
  counts,
  filled = true,
  starLabels = true,
}: {
  /** Five to one star, in that order. */
  counts: [number, number, number, number, number];
  filled?: boolean;
  starLabels?: boolean;
}) {
  const max = Math.max(...counts, 1);
  return (
    <div className={`imagyn-histogram${starLabels ? " imagyn-histogram--star-labels" : ""}`}>
      {counts.map((count, index) => {
        const value = 5 - index;
        const percent = filled ? Math.round((count / max) * 100) : 0;
        return (
          <div key={value} className="imagyn-histogram__row">
            <span
              className={`imagyn-histogram__label${starLabels ? " imagyn-histogram__label--stars" : ""}`}
              aria-hidden="true"
            >
              {starLabels ? <Stars rating={value} /> : value}
            </span>
            <span className="imagyn-histogram__track">
              <span
                className="imagyn-histogram__fill"
                aria-hidden="true"
                style={{ "--imagyn-histogram-fill": `${percent}%` } as CSSProperties}
              />
            </span>
            <span className="imagyn-histogram__count" aria-hidden="true">
              {count}
            </span>
            <span className="imagyn-visually-hidden">
              {value} {value === 1 ? "star" : "stars"}: {count} {count === 1 ? "review" : "reviews"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function RatingSummary({
  average,
  count,
  histogram,
  filled = true,
}: {
  average: string;
  count: ReactNode;
  histogram: [number, number, number, number, number];
  filled?: boolean;
}) {
  // reviews-widget.js's renderSummary: the Write a review trigger, the recommendation line,
  // the rating headline and the star-labelled histogram. No "Verified" tag: the storefront
  // never draws one here, and nothing it could verify would be true of the whole summary.
  const counts = histogram;
  const total = counts.reduce((sum, value) => sum + value, 0);
  const recommend = total > 0 ? Math.round(((counts[0] + counts[1]) / total) * 100) : 0;
  return (
    <div className="imagyn-summary">
      <div className="imagyn-summary__quickbar">
        <span className="imagyn-summary__quickbar-write">Write a review</span>
      </div>
      <p className="imagyn-summary__recommend">{recommend}% of customers recommend this product</p>
      <div className="imagyn-summary__hero">
        <div className="imagyn-summary__headline">
          <span className="imagyn-summary__rating">{average}</span>
          <span className="imagyn-summary__count">{count} reviews</span>
        </div>
        <Histogram counts={histogram} filled={filled} />
      </div>
    </div>
  );
}

export function AiSummary({ text, basedOn }: { text: ReactNode; basedOn: number }) {
  return (
    <div className="imagyn-ai-summary">
      <p className="imagyn-ratings-section__label imagyn-ai-summary__heading">AI Review Summary</p>
      <p className="imagyn-ai-summary__text">{text}</p>
      <p className="imagyn-ai-summary__recommendation">Based on {basedOn} approved reviews</p>
    </div>
  );
}

function ThumbsUp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14">
      <path
        d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** One review, as reviews-widget.js's renderList emits it. */
export function ReviewCard({
  review,
  palette,
  showMedia = true,
  showReply = true,
  showHelpful = true,
  className = "",
  style,
}: {
  review: DemoReview;
  palette?: StillLifePalette;
  showMedia?: boolean;
  showReply?: boolean;
  showHelpful?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <li className={`imagyn-review-card ${className}`} style={style}>
      <div className="imagyn-review-card__header">
        <span className="imagyn-review-card__identity">
          <span className="imagyn-review-card__name">{review.name}</span>
          {review.verified ? <VerifiedBadge /> : null}
        </span>
        <span className="imagyn-review-card__date">{review.date}</span>
      </div>
      <span className="imagyn-review-card__stars" aria-hidden="true">
        <Stars rating={review.rating} />
      </span>
      <span className="imagyn-visually-hidden">Rated {review.rating} out of 5 stars</span>
      <p className="imagyn-review-card__title">{review.title}</p>
      <p className="imagyn-review-card__body">{review.body}</p>
      {showMedia && review.media?.length ? <ReviewMedia subjects={review.media} palette={palette} /> : null}
      {showReply && review.reply ? (
        <div className="imagyn-review-card__reply">
          <p className="imagyn-review-card__reply-label">Store reply</p>
          <p className="imagyn-review-card__reply-body">{review.reply}</p>
        </div>
      ) : null}
      {showHelpful ? (
        <div className="imagyn-review-card__footer">
          <div className="imagyn-review-card__helpful">
            <span className="imagyn-review-card__helpful-label">Was this helpful?</span>
            <span className="imagyn-review-card__helpful-btn imagyn-review-card__helpful-btn--active">
              <ThumbsUp />
              <span>{review.helpful}</span>
            </span>
          </div>
        </div>
      ) : null}
    </li>
  );
}

/** The per-review thumbnail row. On the storefront each item is a button that opens the
 *  lightbox; here the photos are drawings and there is nothing to open, so they are not
 *  focusable. */
export function ReviewMedia({ subjects, palette }: { subjects: StillLifeSubject[]; palette?: StillLifePalette }) {
  return (
    <div className="imagyn-review-media">
      <div className="imagyn-review-media__track">
        {subjects.map((subject, index) => (
          <span key={`${subject}-${index}`} className="imagyn-review-media__item">
            <StillLife subject={subject} palette={palette} className="imagyn-review-media__image" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function ReviewList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`imagyn-reviews--layout-list ${className}`}>
      <ul className="imagyn-reviews__list">{children}</ul>
    </div>
  );
}
