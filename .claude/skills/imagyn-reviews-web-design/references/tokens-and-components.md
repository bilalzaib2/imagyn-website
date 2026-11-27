# Tokens and components

## Colour (`src/app/globals.css`, mirrored from the app's design-system.css)

| Role | Value | Utility |
|---|---|---|
| Paper (page) | #f6f5f2 | `bg-background` |
| White (objects) | #ffffff | `bg-surface` |
| Subtle | #f1f0ec | `bg-surface-muted` |
| Hairline / strong | #e4e1da / #cfcbc1 | `border-border` / `border-border-strong` |
| Ink | #1e1f1c | `text-foreground` |
| Secondary | #666b63 (5.0:1 on paper) | `text-muted-foreground` |
| Forest | #1f3a34 / strong #173029 | `text-brand`, `bg-forest` |
| Forest tint | #e6f0ec, border #c5dacf | `bg-brand-soft`, `border-brand-border` |
| Artwork | mint #bfe6cb, sage #7fa489, pale #e6f3ec, fog #eef1ee, ivory #faf8f3, gold #d7be6a, teal #245247 | `art-*` |
| Stars | #9a7620 on light, #d7be6a on forest | `text-star` |

Legacy names `lime`, `sage`, `forest`, `accent` are re-pointed aliases kept for older pages.

## Type

Geist Sans / Geist Mono via `next/font` (`geist` package). Display scale tokens:
`text-display`, `text-hero`, `text-section`, `text-subsection`, `text-panel`. Body 15-19px,
leading 1.55-1.65. Numbers in columns use `tabular`.

## Layout

`Container` max 1200px, gutter 24/40px. Section padding `py-[var(--section-y)]` (80-144px) or
`--section-y-tight`. Intro grid `lg:grid-cols-[1.15fr_0.85fr]`. Breakpoints: 640, 1024.
Radii: controls 10px, cards 14-20px, stages 22-28px.

## Building a page

Every secondary page is composed from `src/components/page/kit.tsx`, in this order:

1. `PageHero` — crumbs (they also emit BreadcrumbList JSON-LD), mono label, title, lede,
   primary install CTA (or `primary={null}` on support/legal pages), optional `aside` demo.
2. One or more `Block`s — indexed `SectionIntro` plus content. Alternate `tone="surface"`.
   Use `tone="forest"` at most once per page.
3. Inside blocks: `Rows` (numbered hairline rows, the default list), `Checklist`, `Stage`
   (fog panel around a demo), `LinkIndex` (related pages as rows, never a card grid).
4. `Questions` — disclosures plus FAQPage JSON-LD from the same list.
5. `CloseCta` — pale-green close before the forest footer; always names the 7-day trial.

Reusable demonstrations: `WidgetLab` (any of the ten widgets in a sample store, with
store/theme/device switches), `Playground` (all Brand Studio controls), and the lifecycle demos
exported from `home/Lifecycle.tsx` (`CollectDemo`, `ManageDemo`, `DisplayDemo`, `TrustDemo`),
plus `AiBand`, `Migration`, `Media` sections (each takes an `index`).

## Single sources of truth

| Fact | File | Never |
|---|---|---|
| Price, trial length, Free/Pro feature lists | `src/lib/plans.ts` | type "$9.99" or "7-day" into a page by hand |
| Competitor facts | `src/lib/comparisons.ts` (dated, sourced, both directions) | cite a third-party roundup |
| Widget list and copy | `src/lib/widgetSurfaces.ts` | list a widget that is not in the app's catalog |
| Widget settings | `src/lib/widgetSettings.ts` (from each block's Liquid schema) | invent a setting |
| Navigation and footer | `src/lib/constants.ts` `NAV_MENUS`, `FOOTER_COLUMNS` | link to a page that does not exist |

When the app's `plans.ts`/`permissions.ts` change, update `src/lib/plans.ts` and re-check the
pricing table rows in `src/app/pricing/page.tsx` against the enforcement points named there.

## Components

| Need | Use |
|---|---|
| Section opening | `home/parts.tsx` `SectionIntro` |
| Text link with arrow | `ArrowLink` |
| Pro gate | `ProLabel` |
| Sample-data note | `DemoNote` |
| Buttons | `Button` variants primary (ink), secondary, ghost, mint (on forest only) |
| Live widget | `widget-demo/widgets.tsx` inside `WidgetStage` with tokens from `appearance.ts` |
| Product page with widgets | `widget-demo/StorefrontPreview.tsx` with a store from `storefronts.ts` |
| Widget artwork | `components/artwork` (copied from the app; do not edit) |
| Scroll-triggered CSS | `home/InView.tsx`, then key styles off `[data-inview]` |
| Navigation data | `lib/constants.ts` `NAV_MENUS`, `FOOTER_COLUMNS` |

## Layout gotchas

- Any responsive grid needs a base column template (`grid grid-cols-1 lg:grid-cols-…`). A grid
  with only `lg:` columns sizes its single mobile column to min-content and overflows at 390px.
- Fixed-position storefront widgets (Floating Reviews) work in demos because `.wl-frame` is
  transformed, which makes it their containing block. Do not override the widget's CSS.
- Do not use `text-lime`/`bg-lime` for text or bars on light grounds: lime is the mint fill
  (1.7:1 on white). Use `text-brand` / `bg-brand`.

## Motion

`--ease-out-expo` for entrances, 500-900ms. Hover lift 3-4px. Every keyframe or transition
has a `prefers-reduced-motion` rule beside it in `home.css`.

## app.imagyn.co

CSS module `app/routes/_index/styles.module.css` using the app's own tokens. Twelve class
names are shared with `auth.login/route.tsx` and must keep existing.
