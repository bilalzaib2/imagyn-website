import type { Metadata } from "next";
import { Playground } from "@/components/home/Playground";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows } from "@/components/page/kit";
import { PLAN_PRICE, PLAN_TRIAL_DAYS } from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Brand Studio",
  description:
    "Set one look for every review widget: five themes, four widget styles, star colour, type scale, corners, spacing, buttons and card style, with a separate look for any widget. Part of Imagyn Reviews Pro.",
  path: "/brand-studio",
});

// The controls are the app's Appearance tokens (app/services/appearance.shared.ts), its five
// themes (appearance.themes.ts) and four styles (appearance.presets.ts), with per-surface
// overrides (surfaceBrandOverride.server.ts). Brand Studio is gated on canUseBrandStudio.

const QUESTIONS = [
  { q: "Is Brand Studio on the Free plan?", a: `No, it is part of Pro (${PLAN_PRICE} a month after a ${PLAN_TRIAL_DAYS}-day free trial). On Free, widgets follow your theme's own font and text colour, and each widget's Theme Editor settings still apply.` },
  { q: "Does it change my theme?", a: "No. It changes only Imagyn's widgets, through their own style variables. Your theme's files and settings are never touched." },
  { q: "Can one widget look different from the rest?", a: "Yes. Set the store-wide look once, then give any widget, the public review site or the review request page its own look." },
  { q: "Will a colour I pick make stars hard to see?", a: "Brand Studio checks it. A star colour that would not stand out from the card behind it is flagged before you save, so a rating stays readable." },
];

export default function BrandStudioPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Brand Studio", href: "/brand-studio" },
        ]}
        label="Brand Studio · Pro"
        title="Your look, on every widget, without touching a theme file."
        lede="Pick a theme or a widget style, then adjust colour, type, corners and card style. Every widget, badge and carousel follows, and nothing changes on your store until you apply it."
        primary={{ label: "Try it below", href: "#playground" }}
        secondary={{ label: "See pricing", href: "/pricing" }}
        note={`Part of Pro: ${PLAN_PRICE} a month after a ${PLAN_TRIAL_DAYS}-day free trial.`}
      />

      <Playground index="01" />

      <Block index="02" label="What you control" title="Real style tokens, not a colour picker on a template.">
        <Rows
          columns={2}
          items={[
            { title: "Five themes", body: "Amber, Ink, Midnight, Forest and Rose. Complete looks, palette included. Your logo is kept." },
            { title: "Four widget styles", body: "Minimal, Modern, Editorial and Luxury. Shape and spacing only; your colours stay." },
            { title: "Colour and type", body: "Star colour, empty stars, text colour, a type scale from 90 to 115 percent, and letter spacing." },
            { title: "Shape and space", body: "Corner radius from 0 to 24 pixels, compact, balanced or spacious density, filled, outline or ghost buttons." },
            { title: "Review cards", body: "A thin line, space only, or boxed cards with a choice of shadow." },
            { title: "Per-widget looks", body: "Override the store-wide look for any widget, the public review site or the review request page." },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="03" />

      <Block index="04" label="Related" title="What Brand Studio styles." tone="surface">
        <LinkIndex
          links={[
            { label: "All ten widgets", href: "/widgets", note: "Every one reads its look from Brand Studio." },
            { label: "Public review site", href: "/public-review-site", note: "Can take its own look." },
            { label: "Review requests", href: "/review-requests", note: "Emails are styled separately, in Email Studio." },
            { label: "Pricing", href: "/pricing", note: "What else is in Pro." },
          ]}
        />
      </Block>

      <CloseCta title="Make it look like it was always part of your store." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
