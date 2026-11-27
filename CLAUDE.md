# Imagyn Reviews — marketing site (reviews.imagyn.co)

Next.js App Router, Tailwind v4, deployed by Vercel from `main` (project `imagyn-website`).
Not to be confused with imagyn.co, the Imagyn Studios agency site (a different repository and
Vercel project), or the Shopify app itself (`bilalzaib2/imagyn-reviews`).

## Design

All UI work follows the project skill `imagyn-reviews-web-design`
(`.claude/skills/imagyn-reviews-web-design/`). Load it before changing any page or component.
Build pages from `src/components/page/kit.tsx`; show widgets with `src/widget-demo/`.

## Accuracy

The site advertises only what the app ships. Plan facts come from `src/lib/plans.ts`, which
mirrors the app's `app/services/billing/plans.ts` and `permissions.ts`. Competitor facts live in
`src/lib/comparisons.ts`, dated and sourced. No invented merchant counts, ratings, testimonials
or statistics.

## Shared code with the app

`src/widget-demo/storefront*.generated.css` and `src/components/artwork/` are copied from the
app. Never edit them here; change the app and run
`node scripts/sync-from-app.mjs <path to imagyn-reviews>`.

## Checks before shipping

`npx tsc --noEmit`, `npm run lint`, `npm run build`, then look at the changed pages at 1440, 820
and 390 with reduced motion on.
