---
name: imagyn-reviews-web-design
description: The approved design system for the IMAGYN Reviews public websites (reviews.imagyn.co marketing site and the app.imagyn.co sign-in page). Use for any page, section, component, copy or visual change on either public site. Not for the embedded Shopify admin (use imagyn-apple-inspired-design and DESIGN.md in imagyn-reviews) and not for the imagyn.co agency site (imagyn-web-design).
metadata:
  version: 1.0.0
  source: approved homepage, header, footer and playground on branch redesign/public-websites, 2026-11-27
---

# IMAGYN Reviews web design

Extracted from the approved implementation. The code is the source of truth; when this file
and `src/app/globals.css` or `src/components/home/*` disagree, the code wins and this file is
wrong.

## The rules

1. **Paper and forest.** Warm paper ground, white objects, ink text, one forest green. Values
   mirror the app's `app/styles/design-system.css`. Never invent a colour.
2. **Green is rare.** Forest fills whole sections (AI band, Pro plan, footer) and small marks.
   The primary button is ink. Mint appears only in artwork and on forest. No gradients except
   one soft glow per stage.
3. **Type does the work.** Geist Sans, display weight 500, tracking -0.035em to -0.045em,
   `text-balance`. Never bold display type. Labels are Geist Mono, sentence case, never
   uppercase or letter-spaced.
4. **Every section opens the same way:** `SectionIntro` — index numeral, hairline, label;
   heading left, lede right (`src/components/home/parts.tsx`).
5. **Hairlines before boxes.** Rows divided by 1px rules. A card only when the thing is an
   object (a plan, a widget, a demonstration).
6. **Show the real product.** Widget demonstrations render the storefront's real markup,
   painted by the theme extension's own CSS (`src/widget-demo/`). Product and customer media
   are drawn still-lifes (`StillLife`), never stock photos, never grey boxes.
7. **Honest by construction.** No merchant counts, logos, testimonials, ratings, awards or
   certifications. The only figures are product facts and prices. Every demonstration carries
   a `DemoNote` saying it is sample data. A feature is shown only if it ships; Pro-only
   capabilities carry `ProLabel`.
8. **Motion explains.** It shows a process (a review arriving, a highlight drawing, a timer
   on an auto-advancing tab) or confirms an action. One easing, `--ease-out-expo`. Everything
   holds still under `prefers-reduced-motion`. Auto-advance stops for good once the visitor
   chooses.
9. **Accessible by default.** AA contrast with no faded text (`text-muted-foreground`, never
   `/80`), visible focus, real buttons and links, disclosure pattern for menus, axe clean.
10. **Nothing that isn't built.** Never link to a placeholder page or offer a control the
    product lacks.

## Workflow

1. Read `references/tokens-and-components.md` before writing any UI.
2. Verify every product claim against the app (`app/services/billing/plans.ts`,
   `app/services/permissions.ts`, `app/components/widgets/widgetCatalog.shared.ts`).
3. Build from existing parts before writing new ones: the page kit, `WidgetLab`, the
   lifecycle demos. A new page should need no new component.
4. After changing storefront CSS or widget artwork in the app, run
   `node scripts/sync-from-app.mjs <path to imagyn-reviews>`.
5. Check the rendered page at 1440, 820 and 390, with reduced motion, and with axe. Check
   for horizontal overflow at 390 and that the page has exactly one h1.

## Anti-patterns

Pill labels above headings; uppercase tracked eyebrows; bento grids; gradient panels;
purple or blue glows; glassmorphism; stock photography; fabricated proof; "coming soon"
items in navigation; a second accent colour; serif type; carousels that keep moving.
