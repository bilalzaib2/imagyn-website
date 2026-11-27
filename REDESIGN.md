# Public website redesign

reviews.imagyn.co was redesigned on the IMAGYN Reviews product design system in November 2026.

- Design rules: `.claude/skills/imagyn-reviews-web-design/` (see `CLAUDE.md`).
- Handover, research and release notes: `docs/website-redesign/HANDOVER.md` and
  `COMPETITOR_RESEARCH.md` in the app repository, `bilalzaib2/imagyn-reviews`.

Run it locally:

    npm install
    npm run dev

Refresh the storefront stylesheets and widget artwork copied from the app:

    node scripts/sync-from-app.mjs <path to an imagyn-reviews checkout>
