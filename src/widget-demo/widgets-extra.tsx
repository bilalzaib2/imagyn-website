"use client";

import type { CSSProperties } from "react";
import "./storefront-extra.generated.css";
import { StillLife, type StillLifePalette } from "./StillLife";
import type { DemoReview, DemoStorefront } from "./storefronts";
import { AiSummary, Histogram, RatingBadge, Stars } from "./widgets";

// The widgets that sit outside the product page: the two carousels, Store Reviews, the
// collection grid badges and the Floating Reviews tab and drawer.
//
// Same contract as widgets.tsx: the theme extension's real class names, its real stylesheets
// (storefront-extra.generated.css), markup mirrored from the storefront scripts
// (review-carousel.js renderSlide, video-reviews-carousel.js, store-reviews.js
// renderSummaryGrid, collection-rating-badges.js, floating-reviews.js). Sample data only. A
// control that does something on a real store and nothing here is drawn as an inert element,
// not a button, so nothing is offered that does not work.

const CHEVRON_LEFT = (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CHEVRON_RIGHT = (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M9 18l6-6-6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function VerifiedMark() {
  return (
    <span className="imagyn-review-card__verified">
      <svg className="imagyn-review-card__verified-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <circle cx="10" cy="10" r="10" fill="currentColor" />
        <path d="M6 10.4 8.7 13 14 7.5" stroke="var(--imagyn-color-surface, #fff)" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="imagyn-review-card__verified-label">Verified Buyer</span>
    </span>
  );
}

/* --------------------------------------------------------------------- Review Carousel */

export function ReviewCarousel({
  reviews,
  palette,
  average,
  count,
  perView,
  productName,
}: {
  reviews: DemoReview[];
  palette: StillLifePalette;
  average: string;
  count: number;
  /** How many cards fit across — the block's own "cards per row" setting. */
  perView: number;
  productName: string;
}) {
  return (
    <div
      className="imagyn-carousel"
      style={
        {
          "--imagyn-carousel-cards-desktop": perView,
          "--imagyn-carousel-cards-tablet": perView,
          "--imagyn-carousel-cards-mobile": perView,
        } as CSSProperties
      }
    >
      <div className="imagyn-carousel__summary">
        <span className="imagyn-carousel__summary-stars" aria-hidden="true">
          <Stars rating={Number(average)} />
        </span>
        <span className="imagyn-carousel__summary-score">{average}</span>
        <span className="imagyn-carousel__summary-count">({count})</span>
        <span className="imagyn-carousel__summary-badge">
          <span className="imagyn-carousel__summary-badge-label">Verified</span>
        </span>
      </div>
      <div className="imagyn-carousel__viewport">
        <ul className="imagyn-carousel__track">
          {reviews.map((review) => {
            const media = review.media?.[0];
            return (
              <li key={review.name + review.title} className="imagyn-carousel__slide">
                <div className={`imagyn-review-card${media ? " imagyn-review-card--media" : ""}`}>
                  {media ? (
                    <div className="imagyn-carousel__media-wrap">
                      <StillLife subject={media} palette={palette} className="imagyn-carousel__media" />
                    </div>
                  ) : null}
                  <div className="imagyn-carousel__content">
                    <div className="imagyn-carousel__text">
                      <p className="imagyn-review-card__title">{review.title}</p>
                      <p className="imagyn-review-card__body">{review.body}</p>
                      <span className="imagyn-review-card__stars" aria-hidden="true">
                        <Stars rating={review.rating} />
                      </span>
                      <span className="imagyn-visually-hidden">Rated {review.rating} out of 5 stars</span>
                      <div className="imagyn-review-card__header">
                        <span className="imagyn-review-card__identity">
                          <span className="imagyn-review-card__name">{review.name}</span>
                          {review.verified ? <VerifiedMark /> : null}
                        </span>
                        <span className="imagyn-review-card__date">{review.date}</span>
                      </div>
                    </div>
                    <p className="imagyn-carousel__product">
                      <span className="imagyn-carousel__product-name">{productName}</span>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="imagyn-carousel__controls" aria-hidden="true">
        <span className="imagyn-carousel__nav">{CHEVRON_LEFT}</span>
        <div className="imagyn-carousel__dots">
          {reviews.map((review, index) => (
            <span key={review.name} className={`imagyn-carousel__dot${index === 0 ? " imagyn-carousel__dot--active" : ""}`} />
          ))}
        </div>
        <span className="imagyn-carousel__nav">{CHEVRON_RIGHT}</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Video Reviews Carousel */

export function VideoCarousel({
  reviews,
  palette,
  productName,
  perView,
  scheme,
}: {
  reviews: DemoReview[];
  palette: StillLifePalette;
  productName: string;
  perView: number;
  scheme: "light" | "dark";
}) {
  return (
    <div
      className="imagyn-vcarousel"
      data-color-scheme={scheme}
      style={
        {
          "--imagyn-vcarousel-cards-desktop": perView,
          "--imagyn-vcarousel-cards-tablet": perView,
          "--imagyn-vcarousel-cards-mobile": perView,
          "--imagyn-vcarousel-gap": "12px",
        } as CSSProperties
      }
    >
      <div className="imagyn-vcarousel__header">
        <p className="imagyn-vcarousel__heading">Video reviews</p>
        <p className="imagyn-vcarousel__subheading">Real customers, in their own words</p>
      </div>
      <div className="imagyn-vcarousel__viewport">
        <ul className="imagyn-vcarousel__track">
          {reviews.map((review) => (
            <li key={review.name + review.title} className="imagyn-vcarousel__slide">
              <article className="imagyn-vcarousel__card">
                <div className="imagyn-vcarousel__media">
                  <StillLife subject={review.media?.[0] ?? "serum"} palette={palette} className="imagyn-vcarousel__video" />
                  {/* On a store this is the play button. There is no video here to play. */}
                  <span className="imagyn-vcarousel__play" aria-hidden="true">
                    <span className="imagyn-vcarousel__play-icon" />
                  </span>
                </div>
                <div className="imagyn-vcarousel__body">
                  <p className="imagyn-vcarousel__rating">
                    <span aria-hidden="true">
                      <Stars rating={review.rating} />
                    </span>
                    <span className="imagyn-visually-hidden">{review.rating} out of 5 stars</span>
                  </p>
                  <p className="imagyn-vcarousel__text">{review.body}</p>
                  <p className="imagyn-vcarousel__meta">
                    <span className="imagyn-vcarousel__name">{review.name}</span>
                    {review.verified ? <span className="imagyn-vcarousel__verified">Verified Buyer</span> : null}
                  </p>
                  <p className="imagyn-vcarousel__product">
                    <span className="imagyn-vcarousel__product-name">{productName}</span>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ Store Reviews */

export function StoreReviews({
  average,
  count,
  histogram,
  aiSummary,
  heading = "What our customers say",
}: {
  average: string;
  count: number;
  histogram: [number, number, number, number, number];
  /** Shown only where the store has generated one and the block's setting is on. */
  aiSummary?: string;
  heading?: string;
}) {
  return (
    <div className="imagyn-store-reviews" data-imagyn-size="standard">
      <p className="imagyn-store-reviews__heading">{heading}</p>
      <div className="imagyn-store-reviews__grid">
        <div className="imagyn-store-reviews__rating">
          <span className="imagyn-store-reviews__rating-number">{average}</span>
          <span className="imagyn-store-reviews__rating-stars" aria-hidden="true">
            <Stars rating={Number(average)} />
          </span>
          <span className="imagyn-store-reviews__rating-count">Based on {count} reviews</span>
        </div>
        <div className="imagyn-store-reviews__distribution">
          <Histogram counts={histogram} />
        </div>
        <div className="imagyn-store-reviews__cta">
          <span className="imagyn-store-reviews__write">Write a Review</span>
        </div>
      </div>
      {aiSummary ? (
        <div className="imagyn-store-reviews__ai-summary">
          <AiSummary text={aiSummary} basedOn={count} />
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------- Collection Rating Badge */

/** A collection grid as the store's own theme draws it, with the badge the embed adds under
 *  each product title. A product with no reviews gets no badge at all. */
export function CollectionGrid({ store, columns }: { store: DemoStorefront; columns: number }) {
  const { page } = store;
  return (
    <ul className="grid gap-x-4 gap-y-6" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {store.catalog.map((item) => (
        <li key={item.name} className="min-w-0">
          <StillLife subject={item.subject} palette={store.palette} title={item.name} className="block aspect-[4/5] w-full" />
          <p className="mt-2.5 truncate text-[13.5px] font-medium">{item.name}</p>
          {item.count > 0 ? (
            <div className="mt-1 text-[12.5px]">
              <RatingBadge rating={item.rating} count={item.count} />
            </div>
          ) : null}
          <p className="mt-1 text-[13px] tabular" style={{ color: page.muted }}>
            {item.price}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------------------------- Floating Reviews */

/** The tab and its drawer. Both are `position: fixed` on a store; the frame this renders in
 *  is transformed (see .wd-frame), which makes it their containing block, so the real CSS
 *  positions them against the demo instead of the visitor's window. */
export function FloatingReviews({
  open,
  onToggle,
  average,
  count,
  histogram,
  reviews,
}: {
  open: boolean;
  onToggle: () => void;
  average: string;
  count: number;
  histogram: [number, number, number, number, number];
  reviews: DemoReview[];
}) {
  return (
    <div className="imagyn-floating-reviews">
      <button
        type="button"
        className="imagyn-floating-reviews__tab imagyn-floating-reviews__tab--right"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="imagyn-floating-reviews__tab-star" aria-hidden="true">
          ★
        </span>
        <span className="imagyn-floating-reviews__tab-rating">{average}</span>
        <span className="imagyn-floating-reviews__tab-count">({count})</span>
      </button>
      <div className="imagyn-floating-reviews__overlay" data-open={open} onClick={onToggle} aria-hidden="true" />
      <div
        className="imagyn-floating-reviews__panel imagyn-floating-reviews__panel--right"
        data-open={open}
        role="dialog"
        aria-label="Customer reviews"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="imagyn-floating-reviews__header">
          <div className="imagyn-floating-reviews__header-top">
            <div>
              <p className="imagyn-floating-reviews__title">Customer reviews</p>
              <p className="imagyn-floating-reviews__scope">Across the whole store</p>
            </div>
            <button type="button" className="imagyn-floating-reviews__close" aria-label="Close reviews" onClick={onToggle}>
              ×
            </button>
          </div>
          <div className="imagyn-floating-reviews__summary">
            <span className="imagyn-floating-reviews__average">{average}</span>
            <span className="imagyn-floating-reviews__stars">
              <Stars rating={Number(average)} />
            </span>
            <span className="imagyn-floating-reviews__count">{count} reviews</span>
          </div>
          <div className="imagyn-floating-reviews__distribution">
            <Histogram counts={histogram} />
          </div>
        </div>
        {/* Focusable so a keyboard user can scroll the list, which a store gets from its own focus handling. */}
        <div className="imagyn-floating-reviews__body" tabIndex={open ? 0 : -1} aria-label="Recent reviews" role="region">
          <ul className="imagyn-floating-reviews__list">
            {reviews.map((review) => (
              <li key={review.name} className="imagyn-floating-reviews__review">
                <div className="imagyn-floating-reviews__review-head">
                  <span className="imagyn-floating-reviews__review-stars">
                    <Stars rating={review.rating} />
                  </span>
                  <span className="imagyn-floating-reviews__review-author">{review.name}</span>
                </div>
                <p className="imagyn-floating-reviews__review-title">{review.title}</p>
                <p className="imagyn-floating-reviews__review-body">{review.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="imagyn-floating-reviews__footer">
          <span className="imagyn-floating-reviews__cta">Write a review</span>
        </div>
      </div>
    </div>
  );
}
