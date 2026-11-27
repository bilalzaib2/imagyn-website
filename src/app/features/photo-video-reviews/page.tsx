import type { Metadata } from "next";
import { Media } from "@/components/home/Media";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";

export const metadata: Metadata = pageMetadata({
  title: "Photo and video reviews for Shopify",
  description:
    "Collect customer photos and video with every review on the Free plan. Up to ten photos and one video per review, moderated like any review, shown inside the review and in a gallery on each product.",
  path: "/features/photo-video-reviews",
});

// Limits from the app's app/services/reviewMedia.server.ts: MAX_IMAGES_PER_REVIEW 10 at 5 MB,
// MAX_VIDEOS_PER_REVIEW 1 at 100 MB and 60 seconds. Collecting video is free on every plan
// (permissions.ts canUseVideoReviews); only the dedicated carousel is Pro.

const QUESTIONS = [
  {
    q: "Are photo and video reviews on the Free plan?",
    a: "Yes. Collecting photos and video, and showing them inside the Product Reviews widget, is included on every plan. Pro adds the Video Reviews Carousel, a dedicated row of customer video for the homepage or a product page.",
  },
  {
    q: "How much can a customer upload?",
    a: "Up to ten photos of up to 5 MB each, and one video of up to 100 MB and 60 seconds, with each review.",
  },
  {
    q: "Are photos and videos moderated?",
    a: "Yes. They belong to the review they were submitted with, so they publish only when that review clears your moderation rules, and you can approve, hide or archive the review as a whole.",
  },
  {
    q: "What happens to photos when I import from another app?",
    a: "Photo links in your export are validated and kept with the imported review. Nothing is invented: a row without a photo imports without one.",
  },
];

export default function PhotoVideoPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Photo and video reviews", href: "/features/photo-video-reviews" },
        ]}
        label="Photo and video reviews · Every plan"
        title="Let customers show it, not just say it."
        lede="Customers attach photos or a short video on the same form they write the review on. The media sits under the words it belongs to, and every customer photo gathers in a gallery on the product."
        secondary={{ label: "See the Video Reviews Carousel", href: "/widgets/video-reviews-carousel" }}
      />

      <Media index="01" />

      <Block index="02" label="How it works" title="Part of the review, not a separate system." tone="surface">
        <Rows
          columns={2}
          items={[
            { title: "Collected with the review", body: "On your storefront or from a review request. Up to ten photos and one video, up to 60 seconds." },
            { title: "Moderated with the review", body: "Media publishes only when its review clears your rules. Hide or archive the review and its media goes with it." },
            { title: "Shown in two places", body: "Under the review it belongs to, and in a customer photo gallery above the review list. Both open in a lightbox." },
            { title: "Video in its own row", body: "On Pro, the Video Reviews Carousel shows vertical customer video, tap to play, one at a time, never autoplaying.", pro: true },
          ]}
        />
      </Block>

      <Block index="03" label="See it" title="Photos inside the review, on a real-looking store.">
        <WidgetLab slug="product-reviews" initialStore="home" label="Product Reviews widget with customer photos on a sample store" />
      </Block>

      <Questions items={QUESTIONS} index="04" />

      <Block index="05" label="Related" title="Where customer media shows up next.">
        <LinkIndex
          links={[
            { label: "Product Reviews widget", href: "/widgets/product-reviews", note: "The review list, with photos and video." },
            { label: "Video Reviews Carousel", href: "/widgets/video-reviews-carousel", note: "Customer video in its own row.", pro: true },
            { label: "Review Carousel", href: "/widgets/review-carousel", note: "Photo-led review cards for the homepage." },
            { label: "Moderation", href: "/features/review-moderation", note: "The rules media passes through." },
          ]}
        />
      </Block>

      <CloseCta title="Turn customers into visual proof." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
