import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WIDGET_ARTWORK } from "@/components/artwork";
import { Block, Checklist, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { WIDGET_SURFACES, getWidgetSurface } from "@/lib/widgetSurfaces";
import { WIDGET_SETTINGS } from "@/lib/widgetSettings";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";
import type { WidgetSlug } from "@/widget-demo/WidgetScene";
import type { DemoStorefront } from "@/widget-demo/storefronts";

// One page per storefront widget. The demonstration at the top is the real widget, painted
// by the theme extension's stylesheets, in the part of a sample store where it lives.

/** Website slug -> theme-extension block handle, the key the app's artwork is registered under. */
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

/** The sample store each widget opens in — chosen so the ten pages do not all look alike. */
const OPENING_STORE: Record<string, DemoStorefront["id"]> = {
  "product-reviews": "home",
  "rating-badge": "fashion",
  "collection-rating-badges": "fashion",
  "review-carousel": "beauty",
  "video-reviews-carousel": "electronics",
  "store-reviews": "wellness",
  "floating-reviews": "home",
  "product-ai-summary": "beauty",
  "store-ai-summary": "wellness",
  "trust-badge": "electronics",
};

export function generateStaticParams() {
  return WIDGET_SURFACES.map((widget) => ({ widget: widget.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ widget: string }> }): Promise<Metadata> {
  const { widget: slug } = await params;
  const widget = getWidgetSurface(slug);
  if (!widget) return pageMetadata({ title: "Widget", description: "", path: `/widgets/${slug}` });
  return pageMetadata({
    title: `${widget.name} for Shopify`,
    description: `${widget.summary} A Shopify theme block from Imagyn Reviews.`,
    path: `/widgets/${widget.slug}`,
  });
}

export default async function WidgetPage({ params }: { params: Promise<{ widget: string }> }) {
  const { widget: slug } = await params;
  const widget = getWidgetSurface(slug);
  if (!widget) notFound();

  const settings = WIDGET_SETTINGS[widget.slug];
  const Artwork = WIDGET_ARTWORK[BLOCK_HANDLE[widget.slug]];
  const others = WIDGET_SURFACES.filter((item) => item.slug !== widget.slug);
  const pro = widget.plan === "pro";
  const embed = settings?.where.startsWith("An app embed") ?? false;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Widgets", href: "/widgets" },
          { name: widget.name, href: `/widgets/${widget.slug}` },
        ]}
        label={pro ? "Widget · Included in Pro" : "Widget · Every plan"}
        title={widget.name}
        lede={widget.summary}
        secondary={{ label: "All ten widgets", href: "/widgets" }}
        note={pro ? "Part of Pro: $9.99 a month after a 7-day free trial." : "Included on the Free plan."}
        aside={
          Artwork ? (
            <div className="overflow-hidden rounded-[22px]">
              <Artwork />
            </div>
          ) : undefined
        }
      />

      <section className="border-t border-border py-[var(--section-y-tight)]" aria-label={`${widget.name}, live`}>
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
          <WidgetLab slug={widget.slug as WidgetSlug} initialStore={OPENING_STORE[widget.slug]} label={`${widget.name} on a sample store`} />
        </div>
      </section>

      <Block index="01" label="What it does" title={widget.placement} lede={widget.description}>
        <Rows items={widget.capabilities.map((item) => ({ title: item, body: null }))} columns={2} />
      </Block>

      {settings ? (
        <Block
          index="02"
          label="Settings"
          title="What you can change in the Theme Editor."
          lede={`${settings.where}. Colours, type scale, corners, spacing and card style come from Brand Studio and apply to every widget at once.`}
          tone="surface"
        >
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {settings.groups.map((group) => (
              <div key={group.label} className="border-t border-border pt-5">
                <h3 className="font-mono text-[12.5px] text-muted-foreground">{group.label}</h3>
                <div className="mt-4">
                  <Checklist items={group.items} />
                </div>
              </div>
            ))}
          </div>
        </Block>
      ) : null}

      <Block index="03" label="Adding it" title="Three steps, no theme code.">
        <Rows
          columns={3}
          items={[
            { title: "Install Imagyn Reviews", body: "From the Shopify App Store. The Free plan needs no card." },
            {
              title: embed ? "Switch on the embed" : "Add the block",
              body: embed
                ? "The Widgets screen in the app opens the Theme Editor with the embed selected. Switch it on once."
                : "The Widgets screen in the app opens the Theme Editor with the block ready to place.",
            },
            { title: "Set your look", body: "Choose this widget's settings in the Theme Editor, and your colours and type once in Brand Studio." },
          ]}
        />
      </Block>

      <Block index="04" label="More widgets" title="Nine more places reviews can work.">
        <LinkIndex links={others.map((item) => ({ label: item.name, href: `/widgets/${item.slug}`, note: item.summary, pro: item.plan === "pro" }))} />
      </Block>

      <CloseCta
        title={`Add the ${widget.name} to your store.`}
        lede="Install Imagyn Reviews, then add it from the Theme Editor. It shows nothing until there is a real review to show."
        secondary={{ label: "Try the playground", href: "/#playground" }}
      />
    </>
  );
}
