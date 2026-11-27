import type { Metadata } from "next";
import Link from "next/link";
import { WIDGET_ARTWORK } from "@/components/artwork";
import { ProLabel } from "@/components/home/parts";
import { Block, CloseCta, PageHero, Questions, Rows, Stage } from "@/components/page/kit";
import { WIDGET_SURFACES, type WidgetSurface } from "@/lib/widgetSurfaces";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";

export const metadata: Metadata = pageMetadata({
  title: "Review widgets for Shopify",
  description:
    "Ten Shopify review widgets, from product reviews and rating badges to carousels, a floating reviews tab, AI summaries and a trust badge. No theme code.",
  path: "/widgets",
});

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

// Grouped by where a shopper meets them, which is how a merchant decides what to add.
const GROUPS: { label: string; title: string; slugs: string[] }[] = [
  { label: "On the product page", title: "Where the decision is made.", slugs: ["product-reviews", "rating-badge", "product-ai-summary", "trust-badge"] },
  { label: "Across the store", title: "Before a shopper has picked a product.", slugs: ["review-carousel", "video-reviews-carousel", "store-reviews", "store-ai-summary"] },
  { label: "On every page", title: "Switched on once, everywhere.", slugs: ["collection-rating-badges", "floating-reviews"] },
];

function Card({ widget, index }: { widget: WidgetSurface; index: number }) {
  const Artwork = WIDGET_ARTWORK[BLOCK_HANDLE[widget.slug]];
  return (
    <li>
      <Link href={`/widgets/${widget.slug}`} className="group block rounded-[14px] focus-visible:outline-offset-4">
        <div className="wg-art">{Artwork ? <Artwork /> : null}</div>
        <p className="mt-4 flex items-center justify-between gap-3 font-mono text-[11.5px] text-muted-foreground">
          <span className="tabular">{String(index).padStart(2, "0")}</span>
          {widget.plan === "pro" ? <ProLabel /> : <span>Every plan</span>}
        </p>
        <h3 className="mt-1.5 text-[19px] font-medium leading-snug tracking-[-0.015em] text-foreground underline-offset-4 group-hover:underline">
          {widget.name}
        </h3>
        <p className="mt-1 text-[14.5px] leading-[1.5] text-muted-foreground text-pretty">{widget.summary}</p>
      </Link>
    </li>
  );
}

const QUESTIONS = [
  {
    q: "Which widgets are on the Free plan?",
    a: "Seven of the ten: Product Reviews, Product Rating Badge, Collection Rating Badge, Review Carousel, Store Reviews, Floating Reviews and the Trust Badge. The Video Reviews Carousel and the two AI summary blocks are part of Pro. Collecting photo and video reviews is free on every plan.",
  },
  {
    q: "Do I need to edit theme code?",
    a: "No. Each widget is a Shopify theme app block or app embed. The Widgets screen in the app opens the Theme Editor with it ready to add, and you place it like any other section.",
  },
  {
    q: "Will the widgets match my theme?",
    a: "They inherit your theme's body font and text colour by default. Brand Studio, on Pro, sets star colour, corners, spacing, buttons and card style once for every widget, and each widget also has its own settings in the Theme Editor.",
  },
  {
    q: "What does a widget show before I have reviews?",
    a: "Nothing, in most cases. A widget renders only when there is a real review to show, so a new store never displays an empty box or placeholder text. The Product Rating Badge can optionally show “No reviews yet” instead.",
  },
];

export default function WidgetsPage() {
  const bySlug = Object.fromEntries(WIDGET_SURFACES.map((widget) => [widget.slug, widget]));
  const order = GROUPS.flatMap((group) => group.slugs);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Widgets", href: "/widgets" },
        ]}
        label="Widgets"
        title="Ten widgets. One for every place a shopper hesitates."
        lede="Theme blocks you add from the Shopify Theme Editor, with no code. They read your real reviews, follow one look you set in Brand Studio, and show nothing until there is something true to show."
        secondary={{ label: "Open the playground", href: "/#playground" }}
        note="Seven of ten on the Free plan. Pro is $9.99 a month after a 7-day free trial."
      />

      {GROUPS.map((group, groupIndex) => (
        <Block
          key={group.label}
          index={String(groupIndex + 1).padStart(2, "0")}
          label={group.label}
          title={group.title}
          tone={groupIndex === 1 ? "surface" : "light"}
        >
          <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {group.slugs.map((slug) => (
              <Card key={slug} widget={bySlug[slug]} index={order.indexOf(slug) + 1} />
            ))}
          </ul>
        </Block>
      ))}

      <Block
        index="04"
        label="See one live"
        title="The real widget, in a real-looking store."
        lede="Change the kind of store, the theme and the screen size. Every widget page has one of these; this is the Product Reviews widget."
      >
        <WidgetLab slug="product-reviews" initialStore="beauty" label="Product Reviews widget on a sample store" />
      </Block>

      <Block index="05" label="Adding them" title="From the app to your storefront in three steps." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Choose in the app", body: "The Widgets screen lists all ten, shows which are already on your storefront, and opens the Theme Editor for any of them." },
            {
              title: "Place it in the Theme Editor",
              body: "Blocks go in a section like any other. The two embeds, Collection Rating Badge and Floating Reviews, are switched on once for the whole theme.",
            },
            { title: "Set one look in Brand Studio", body: "Colours, corners, spacing and card style apply to every widget at once, previewed before you save.", pro: true },
          ]}
        />
      </Block>

      <section className="py-[var(--section-y-tight)]">
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
          <Stage className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-foreground">Restyle every widget at once.</p>
              <p className="mt-1.5 max-w-[34rem] text-[15px] leading-relaxed text-muted-foreground">
                The playground on the homepage has every Brand Studio control: themes, widget styles, star colour, corners, text size and card style.
              </p>
            </div>
            <Link
              href="/#playground"
              className="inline-flex h-11 shrink-0 items-center rounded-[10px] bg-foreground px-5 text-[14.5px] font-medium text-white transition-colors hover:bg-button-primary-hover"
            >
              Open the playground
            </Link>
          </Stage>
        </div>
      </section>

      <Questions items={QUESTIONS} index="06" />

      <CloseCta title="Put your reviews where shoppers decide." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
