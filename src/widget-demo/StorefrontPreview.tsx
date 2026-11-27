import type { CSSProperties } from "react";
import type { AppearanceTokens } from "./appearance";
import { StillLife } from "./StillLife";
import type { DemoStorefront } from "./storefronts";
import { AiSummary, RatingBadge, RatingSummary, ReviewCard, ReviewList, TrustBadge, WidgetStage } from "./widgets";

// A product page from one of the demonstration storefronts, with the review widgets placed
// where a merchant would place them: the Rating Badge under the title, the Trust Badge by the
// buy button, and the Product Reviews widget (summary, AI summary, review list) below.
//
// The store's own chrome — header, product block, buy button — is drawn from the storefront's
// `page` colours. The widgets are drawn from `tokens`, exactly as on a real store where the
// theme owns the page and Brand Studio owns the widgets. Keeping the two apart is what lets a
// visitor change the widget look and see that the store around it does not move.

const WORDMARK: Record<DemoStorefront["wordmark"], CSSProperties> = {
  caps: { textTransform: "uppercase", letterSpacing: "0.22em", fontSize: 13, fontWeight: 600 },
  lower: { textTransform: "lowercase", letterSpacing: "-0.03em", fontSize: 19, fontWeight: 600 },
  title: { letterSpacing: "-0.02em", fontSize: 18, fontWeight: 500 },
};

export function StorefrontPreview({
  store,
  tokens,
  compact = false,
  reviewCount = 2,
}: {
  store: DemoStorefront;
  tokens: AppearanceTokens;
  /** The phone layout: one column, tighter gutters. */
  compact?: boolean;
  reviewCount?: number;
}) {
  const { page } = store;
  const gutter = compact ? 16 : 28;

  return (
    <div style={{ background: page.background, color: page.text }} className="sf">
      <div
        className="flex items-center justify-between gap-4"
        style={{ padding: `14px ${gutter}px`, borderBottom: `1px solid ${page.rule}` }}
      >
        <span style={WORDMARK[store.wordmark]}>{store.store}</span>
        {compact ? (
          <span aria-hidden="true" className="flex flex-col gap-[4px]">
            <i className="block h-px w-4" style={{ background: page.text }} />
            <i className="block h-px w-4" style={{ background: page.text }} />
          </span>
        ) : (
          <span className="flex gap-5 text-[12.5px]" style={{ color: page.muted }}>
            {store.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        )}
      </div>

      <div
        className={compact ? "grid gap-4" : "grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-7"}
        style={{ padding: `${compact ? 16 : 24}px ${gutter}px ${compact ? 18 : 26}px` }}
      >
        <StillLife
          subject={store.product.subject}
          palette={store.palette}
          title={store.product.name}
          className={`block w-full ${compact ? "aspect-[4/3]" : "aspect-[5/4]"}`}
        />
        <div className="min-w-0">
          <p className={`font-medium leading-[1.12] tracking-[-0.025em] ${compact ? "text-[22px]" : "text-[26px]"}`}>
            {store.product.name}
          </p>
          <WidgetStage tokens={tokens} inheritColor={page.text} className="mt-2 text-[14px]">
            <RatingBadge rating={Number(store.rating.average)} count={store.rating.count} />
          </WidgetStage>
          <p className="mt-2.5 text-[13.5px] leading-relaxed" style={{ color: page.muted }}>
            {store.product.blurb}
          </p>
          <p className="mt-3 text-[17px] font-medium tabular">{store.product.price}</p>
          <span
            className="mt-3.5 flex h-11 items-center justify-center text-[13.5px] font-medium"
            style={{ background: page.buttonBg, color: page.buttonText, borderRadius: page.radius }}
          >
            Add to cart
          </span>
          <WidgetStage tokens={tokens} inheritColor={page.text} className="mt-3.5 text-[14px]">
            <TrustBadge rating={store.rating.average} verified={store.rating.verified} />
          </WidgetStage>
        </div>
      </div>

      <div style={{ padding: `${compact ? 4 : 8}px ${gutter}px ${compact ? 22 : 30}px`, borderTop: `1px solid ${page.rule}` }}>
        <WidgetStage tokens={tokens} inheritColor={page.text} className="pt-6">
          <RatingSummary average={store.rating.average} count={store.rating.count} histogram={store.rating.histogram} />
          <AiSummary text={store.aiSummary} basedOn={store.rating.count} />
          <ReviewList className="mt-6">
            {store.reviews.slice(0, reviewCount).map((review) => (
              <ReviewCard key={review.name} review={review} palette={store.palette} />
            ))}
          </ReviewList>
        </WidgetStage>
      </div>
    </div>
  );
}
