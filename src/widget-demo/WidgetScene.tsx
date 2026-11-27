"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type { AppearanceTokens } from "./appearance";
import { StillLife } from "./StillLife";
import type { DemoStorefront } from "./storefronts";
import { AiSummary, RatingBadge, RatingSummary, ReviewCard, ReviewList, TrustBadge, WidgetStage } from "./widgets";
import { CollectionGrid, FloatingReviews, ReviewCarousel, StoreReviews, VideoCarousel } from "./widgets-extra";

// One widget, in the part of a storefront where it actually lives.
//
// The page around it is the sample store's own (its header, colours, buttons and product
// imagery); the widget is drawn from `tokens`, the way Brand Studio and a merchant's theme
// split the work on a real store. The widget being shown is marked with a small label so the
// reader can tell the subject from its surroundings.

export type WidgetSlug =
  | "product-reviews"
  | "rating-badge"
  | "collection-rating-badges"
  | "review-carousel"
  | "video-reviews-carousel"
  | "store-reviews"
  | "floating-reviews"
  | "product-ai-summary"
  | "store-ai-summary"
  | "trust-badge";

const WORDMARK: Record<DemoStorefront["wordmark"], CSSProperties> = {
  caps: { textTransform: "uppercase", letterSpacing: "0.22em", fontSize: 13, fontWeight: 600 },
  lower: { textTransform: "lowercase", letterSpacing: "-0.03em", fontSize: 19, fontWeight: 600 },
  title: { letterSpacing: "-0.02em", fontSize: 18, fontWeight: 500 },
};

/** Marks the widget the page is about. Belongs to this website, not to the store, so it is
 *  drawn in the site's own forest and mono regardless of the store's colours. */
function Focus({ label, children, block = false }: { label: string; children: ReactNode; block?: boolean }) {
  return (
    <div className={`wd-focus${block ? " wd-focus--block" : ""}`}>
      <span className="wd-focus-label">{label}</span>
      {children}
    </div>
  );
}

function StoreHeader({ store, compact }: { store: DemoStorefront; compact: boolean }) {
  const { page } = store;
  return (
    <div className="flex items-center justify-between gap-4" style={{ padding: `14px ${compact ? 16 : 28}px`, borderBottom: `1px solid ${page.rule}` }}>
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
  );
}

/** The top of a product page: image, title, the badge slot, price, buy button. */
function ProductTop({
  store,
  tokens,
  compact,
  badge,
  trust,
}: {
  store: DemoStorefront;
  tokens: AppearanceTokens;
  compact: boolean;
  badge: "plain" | "focus" | "none";
  trust: "focus" | "none";
}) {
  const { page } = store;
  const badgeNode = (
    <WidgetStage tokens={tokens} inheritColor={page.text} className="text-[14px]">
      <RatingBadge rating={Number(store.rating.average)} count={store.rating.count} />
    </WidgetStage>
  );
  return (
    <div
      className={compact ? "grid gap-4" : "grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-7"}
      style={{ padding: `${compact ? 16 : 24}px ${compact ? 16 : 28}px ${compact ? 18 : 26}px` }}
    >
      <StillLife subject={store.product.subject} palette={store.palette} title={store.product.name} className={`block w-full ${compact ? "aspect-[4/3]" : "aspect-[5/4]"}`} />
      <div className="min-w-0">
        <p className={`font-medium leading-[1.12] tracking-[-0.025em] ${compact ? "text-[22px]" : "text-[26px]"}`}>{store.product.name}</p>
        {badge === "focus" ? (
          <div className="mt-3">
            <Focus label="Rating Badge">{badgeNode}</Focus>
          </div>
        ) : badge === "plain" ? (
          <div className="mt-2">{badgeNode}</div>
        ) : null}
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
        {trust === "focus" ? (
          <div className="mt-4">
            <Focus label="Trust Badge">
              <WidgetStage tokens={tokens} inheritColor={page.text} className="text-[14px]">
                <TrustBadge rating={store.rating.average} verified={store.rating.verified} />
              </WidgetStage>
            </Focus>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** The top of a homepage, kept slim so the widget below it is the subject of the frame. */
function HomeBand({ store, compact }: { store: DemoStorefront; compact: boolean }) {
  const { page } = store;
  return (
    <div className="flex items-center justify-between gap-6" style={{ padding: `${compact ? 18 : 22}px ${compact ? 16 : 28}px` }}>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em]" style={{ color: page.muted }}>
          New season
        </p>
        <p className={`mt-1.5 font-medium leading-[1.1] tracking-[-0.03em] ${compact ? "text-[20px]" : "text-[24px]"}`}>Made to be used every day.</p>
        <span
          className="mt-3 inline-flex h-9 items-center px-4 text-[12.5px] font-medium"
          style={{ background: page.buttonBg, color: page.buttonText, borderRadius: page.radius }}
        >
          Shop the collection
        </span>
      </div>
      {compact ? null : <StillLife subject={store.product.subject} palette={store.palette} className="block h-[120px] w-[220px] shrink-0" />}
    </div>
  );
}

export function WidgetScene({
  slug,
  store,
  tokens,
  compact,
}: {
  slug: WidgetSlug;
  store: DemoStorefront;
  tokens: AppearanceTokens;
  compact: boolean;
}) {
  const [drawerOpen, setDrawerOpen] = useState(slug === "floating-reviews");
  const { page } = store;
  const gutter = compact ? 16 : 28;
  const section = { padding: `${compact ? 22 : 30}px ${gutter}px ${compact ? 26 : 34}px`, borderTop: `1px solid ${page.rule}` };
  const wide = !compact;

  let body: ReactNode;
  switch (slug) {
    case "product-reviews":
      body = (
        <>
          <ProductTop store={store} tokens={tokens} compact={compact} badge="plain" trust="none" />
          <div style={section}>
            <Focus label="Product Reviews" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <RatingSummary average={store.rating.average} count={store.rating.count} histogram={store.rating.histogram} />
                <ReviewList>
                  {store.reviews.map((review) => (
                    <ReviewCard key={review.name} review={review} palette={store.palette} />
                  ))}
                </ReviewList>
              </WidgetStage>
            </Focus>
          </div>
        </>
      );
      break;
    case "rating-badge":
      body = <ProductTop store={store} tokens={tokens} compact={compact} badge="focus" trust="none" />;
      break;
    case "trust-badge":
      body = <ProductTop store={store} tokens={tokens} compact={compact} badge="plain" trust="focus" />;
      break;
    case "product-ai-summary":
      body = (
        <>
          <ProductTop store={store} tokens={tokens} compact={compact} badge="plain" trust="none" />
          <div style={section}>
            <Focus label="Product AI Summary" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <AiSummary text={store.aiSummary} basedOn={store.rating.count} />
              </WidgetStage>
            </Focus>
          </div>
        </>
      );
      break;
    case "collection-rating-badges":
      body = (
        <div style={{ padding: `${compact ? 20 : 28}px ${gutter}px ${compact ? 24 : 32}px` }}>
          <p className={`font-medium tracking-[-0.025em] ${compact ? "text-[22px]" : "text-[26px]"}`}>All products</p>
          <p className="mt-1 text-[13px]" style={{ color: page.muted }}>
            {store.catalog.length} products
          </p>
          <div className="mt-5">
            <Focus label="Collection Rating Badge, on every card with reviews" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <CollectionGrid store={store} columns={compact ? 2 : 4} />
              </WidgetStage>
            </Focus>
          </div>
        </div>
      );
      break;
    case "review-carousel":
      body = (
        <>
          <HomeBand store={store} compact={compact} />
          <div style={section}>
            <Focus label="Review Carousel" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <ReviewCarousel
                  reviews={store.reviews}
                  palette={store.palette}
                  average={store.rating.average}
                  count={store.rating.count}
                  perView={wide ? 3 : 1}
                  productName={store.product.name}
                />
              </WidgetStage>
            </Focus>
          </div>
        </>
      );
      break;
    case "video-reviews-carousel": {
      const dark = tokens.colors.surfaceColor.toLowerCase() !== "#ffffff" && tokens.colors.surfaceColor.toLowerCase() !== "#fffafb";
      body = (
        <>
          <HomeBand store={store} compact={compact} />
          <div style={section}>
            <Focus label="Video Reviews Carousel" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <VideoCarousel
                  reviews={store.reviews.map((review, index) => ({ ...review, media: [store.catalog[index % store.catalog.length].subject] }))}
                  palette={store.palette}
                  productName={store.product.name}
                  perView={wide ? 3 : 2}
                  scheme={dark ? "dark" : "light"}
                />
              </WidgetStage>
            </Focus>
          </div>
        </>
      );
      break;
    }
    case "store-reviews":
      body = (
        <>
          <HomeBand store={store} compact={compact} />
          <div style={section}>
            <Focus label="Store Reviews" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <StoreReviews average={store.rating.average} count={store.rating.count} histogram={store.rating.histogram} />
              </WidgetStage>
            </Focus>
          </div>
        </>
      );
      break;
    case "store-ai-summary":
      body = (
        <>
          <HomeBand store={store} compact={compact} />
          <div style={section}>
            <Focus label="Store AI Summary" block>
              <WidgetStage tokens={tokens} inheritColor={page.text}>
                <AiSummary text={store.storeSummary} basedOn={store.catalog.reduce((sum, item) => sum + item.count, 0)} />
              </WidgetStage>
            </Focus>
          </div>
        </>
      );
      break;
    case "floating-reviews":
      body = (
        <>
          <HomeBand store={store} compact={compact} />
          <div style={{ ...section, minHeight: compact ? 220 : 160 }}>
            <p className="text-[13px]" style={{ color: page.muted }}>
              The tab sits on the right edge of every page. Select it to open the drawer.
            </p>
          </div>
          <WidgetStage tokens={tokens} inheritColor={page.text}>
            <FloatingReviews
              open={drawerOpen}
              onToggle={() => setDrawerOpen((value) => !value)}
              average={store.rating.average}
              count={store.rating.count}
              histogram={store.rating.histogram}
              reviews={store.reviews.slice(0, 2)}
            />
          </WidgetStage>
        </>
      );
      break;
  }

  return (
    <div className="sf" style={{ background: page.background, color: page.text }}>
      <StoreHeader store={store} compact={compact} />
      {body}
    </div>
  );
}
