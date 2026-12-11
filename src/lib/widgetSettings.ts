// What a merchant can actually change on each widget, taken from the `{% schema %}` of each
// block in the app's theme extension (extensions/imagyn-review-widgets/blocks/*.liquid) on
// 2026-11-27. Grouped and worded for a reader, but every line corresponds to a real setting.
// Add a line here only after the setting ships in the block.
//
// Brand Studio (colours, type scale, corners, spacing, card style) applies to every widget on
// top of these, which is why most lists do not repeat colour controls.

export interface SettingGroup {
  label: string;
  items: string[];
}

export const WIDGET_SETTINGS: Record<string, { where: string; groups: SettingGroup[] }> = {
  "product-reviews": {
    where: "A section block on the product template",
    groups: [
      { label: "Display", items: ["Section heading", "Average rating and review count", "Write a review button", "AI summary above the list", "Reviews per page, 1 to 50", "Load more button"] },
      { label: "Layout", items: ["List on every plan", "Grid or carousel on Pro"] },
      { label: "Appearance", items: ["Star, button, background and border colour", "Corner radius, 0 to 40px", "Heading and body size"] },
      { label: "Search", items: ["Reviews in the page's structured data (JSON-LD)"] },
    ],
  },
  "rating-badge": {
    where: "A section block on the product template, styled from Widgets in the app",
    groups: [
      { label: "Display", items: ["Review count on or off", "Write a review on or off", "Compact, standard or large", "Left, centre or right"] },
      { label: "Behaviour", items: ["Hide the badge, or show “No reviews yet”, when a product has no reviews"] },
      { label: "Appearance", items: ["Star colour", "Text colour"] },
    ],
  },
  "collection-rating-badges": {
    where: "An app embed, switched on once for the whole theme, styled from Widgets in the app",
    groups: [
      { label: "Coverage", items: ["Collection pages", "Search results", "Featured collection sections", "Most related-product sections"] },
      { label: "Display", items: ["Automatic alignment that follows the product card, or left, centre, right", "Compact, standard or large", "Review count on or off"] },
      { label: "Appearance", items: ["Star colour", "Text colour"] },
    ],
  },
  "review-carousel": {
    where: "A section block on any template",
    groups: [
      { label: "Content", items: ["Heading", "Up to 24 reviews", "Overall rating summary", "AI summary"] },
      { label: "Layout", items: ["2 to 5 cards on desktop, 1 to 3 on tablet, 1 or 2 on mobile", "Spacing between and inside cards", "Image ratio 4:3, 1:1 or 3:4", "Text alignment"] },
      { label: "Card", items: ["Star rating, date, customer name", "Review photos and videos", "Product info", "Review length and text size"] },
      { label: "Navigation", items: ["Arrows and dots", "Autoplay, 3 to 10 seconds"] },
    ],
  },
  "video-reviews-carousel": {
    where: "A section block on any template; colours and card content set from Widgets in the app",
    groups: [
      { label: "Content", items: ["Heading and subheading", "Up to 24 videos", "Empty state: hide the section or show a message"] },
      { label: "Layout", items: ["2 to 5 cards on desktop, 1 to 4 on tablet, mobile with a peek of the next", "Full, wide or narrow width", "Corner radius, 0 to 28px"] },
      { label: "Appearance", items: ["Light, dark, or inherit from Brand Studio", "Video shape 9:16, 3:4, 1:1 or 16:9", "Solid, outline or minimal play button, 40 to 88px"] },
      { label: "Card", items: ["Star rating, reviewer name, Verified Buyer badge", "Review text, 60 to 240 characters", "Product name, link and thumbnail"] },
    ],
  },
  "store-reviews": {
    where: "A section block on any template, styled from Widgets in the app",
    groups: [
      { label: "Content", items: ["Heading", "Overall rating", "Rating distribution", "Write a review button and its label", "AI summary"] },
      { label: "Layout", items: ["Compact, standard or large", "Maximum width, 480 to 1200px"] },
    ],
  },
  "floating-reviews": {
    where: "An app embed, switched on once for the whole theme, styled from Widgets in the app",
    groups: [
      { label: "Tab", items: ["Right or left edge", "Vertical position, 10 to 90%", "Tab label"] },
      { label: "Drawer", items: ["Drawer heading", "Overall rating, review count, rating breakdown", "Verified Buyer badges, customer photos", "Write a review label", "Close when clicking outside"] },
    ],
  },
  "product-ai-summary": {
    where: "A section block on the product template, styled from Widgets in the app",
    groups: [
      { label: "Content", items: ["The summary generated for that product in the app", "“Loved” and “Could improve” lists from the same reviews, on or off", "Shows nothing until one has been generated"] },
      { label: "Display", items: ["Heading on or off", "Centred or left-aligned"] },
    ],
  },
  "store-ai-summary": {
    where: "A section block on any template, styled from Widgets in the app",
    groups: [
      { label: "Content", items: ["The store-wide summary generated in Settings", "“Loved” and “Could improve” lists from the same reviews, on or off", "No product to choose", "Shows nothing until one has been generated"] },
      { label: "Display", items: ["Heading on or off", "Centred or left-aligned"] },
    ],
  },
  "trust-badge": {
    where: "A section block on any template, styled from Widgets in the app",
    groups: [
      { label: "Design", items: ["Compact pill, or the Imagyn Certified seal", "The seal appears only while the store is certified; otherwise shoppers see the pill", "Seal colour, black by default"] },
      { label: "Badge", items: ["Outline or filled", "Compact, standard or large", "Filled or outline stars, and star colour", "Certified indicator on or off"] },
      { label: "Placement", items: ["Left, centre or right", "Spacing around the badge, 0 to 48px"] },
    ],
  },
};
