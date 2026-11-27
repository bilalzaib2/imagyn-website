import Link from "next/link";
import { Container } from "@/components/Container";
import { WIDGET_ARTWORK } from "@/components/artwork";
import { WIDGET_SURFACES } from "@/lib/widgetSurfaces";
import { ArrowLink, ProLabel, SectionIntro } from "./parts";

// The widget gallery: all ten theme blocks, each drawn with the app's own showcase artwork
// (components/artwork, copied from the app by scripts/sync-from-app.mjs). A merchant who
// installs the app sees these same ten cards in its Widgets screen, which is the point — the
// website is not showing a more flattering catalogue than the product has.

/** Website slug -> theme-extension block handle, the key the artwork is registered under. */
const BLOCK_HANDLE: Record<string, string> = {
  "product-reviews": "star_rating",
  "rating-badge": "rating_badge",
  "collection-rating-badges": "collection_rating_badges",
  "review-carousel": "review_carousel",
  "video-reviews-carousel": "video_reviews_carousel",
  "store-reviews": "store_reviews",
  "floating-reviews": "floating_reviews",
  "product-ai-summary": "ai_review_summary",
  "store-ai-summary": "store_ai_summary",
  "trust-badge": "trust_badge",
};

/** Where each block lives, in the order the gallery is read. */
const PLACEMENT: Record<string, string> = {
  "product-reviews": "Product page",
  "rating-badge": "Product page",
  "collection-rating-badges": "Every product grid",
  "review-carousel": "Homepage",
  "video-reviews-carousel": "Homepage",
  "store-reviews": "Homepage",
  "floating-reviews": "Every page",
  "product-ai-summary": "Product page",
  "store-ai-summary": "Any page",
  "trust-badge": "Near the buy box",
};

const SHORT: Record<string, string> = {
  "product-reviews": "Summary, histogram, the review list and the form to write one.",
  "rating-badge": "Stars and a count beside the price, linking down to the reviews.",
  "collection-rating-badges": "Stars on product cards in collections, search and featured sections.",
  "review-carousel": "Your best reviews from across the catalogue, scrolling.",
  "video-reviews-carousel": "Vertical customer video. Tap to play, one at a time.",
  "store-reviews": "One store-wide rating with its star distribution.",
  "floating-reviews": "A tab that opens your reviews in a drawer, on any page.",
  "product-ai-summary": "What reviewers of one product agree on, placed where you like.",
  "store-ai-summary": "Every approved review in the store, synthesised once.",
  "trust-badge": "Your verified-purchase rating, with a panel shoppers can open.",
};

export function WidgetGallery() {
  return (
    <section className="border-t border-border py-[var(--section-y)]" aria-labelledby="widgets-title">
      <Container>
        <SectionIntro index="02" label="Widgets" id="widgets-title" title="Ten widgets. One for every place a shopper hesitates.">
          Each is a Shopify theme block you add from the Theme Editor, with no code. They read your real
          reviews and render nothing at all until there is something true to show.
        </SectionIntro>

        <ul className="mt-14 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {WIDGET_SURFACES.map((widget, index) => {
            const Artwork = WIDGET_ARTWORK[BLOCK_HANDLE[widget.slug]];
            return (
              <li key={widget.slug} className="wg-card" style={{ transitionDelay: `${(index % 4) * 60}ms` }}>
                <Link href={`/widgets/${widget.slug}`} className="group block rounded-[14px] focus-visible:outline-offset-4">
                  <div className="wg-art">{Artwork ? <Artwork /> : null}</div>
                  <p className="mt-4 flex items-center justify-between gap-3 font-mono text-[11.5px] text-muted-foreground">
                    <span className="tabular">
                      {String(index + 1).padStart(2, "0")} · {PLACEMENT[widget.slug]}
                    </span>
                    {widget.plan === "pro" ? <ProLabel /> : null}
                  </p>
                  <h3 className="mt-1.5 text-[18px] font-medium leading-snug tracking-[-0.015em] text-foreground underline-offset-4 group-hover:underline">
                    {widget.name}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-[1.5] text-muted-foreground text-pretty">{SHORT[widget.slug]}</p>
                </Link>
              </li>
            );
          })}

          {/* The two cells the ten leave open hold the way in to everything else. */}
          <li className="sm:col-span-2">
            <div className="flex h-full min-h-[240px] flex-col justify-between rounded-[14px] border border-border bg-surface p-7">
              <p className="max-w-[26rem] text-[22px] font-medium leading-[1.2] tracking-[-0.025em] text-foreground text-balance">
                Each widget has its own page: where it goes, what it shows, and how it looks on a real store.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <ArrowLink href="/widgets">Browse the widget gallery</ArrowLink>
                <ArrowLink href="#playground">Restyle one in the playground</ArrowLink>
              </div>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
