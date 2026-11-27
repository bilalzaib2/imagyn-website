import type { Metadata } from "next";
import { ManageDemo } from "@/components/home/Lifecycle";
import { DemoNote } from "@/components/home/parts";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows, Stage } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Review moderation for Shopify",
  description:
    "Auto-publish reviews that meet your minimum rating, require verified buyers, and hold anything with a link, profanity or a banned word. Every hide records a reason. Included on the Free plan.",
  path: "/features/review-moderation",
});

// Each rule is a field of ModerationSettings in the app's app/services/moderationRules.server.ts:
// minRating, requireVerified, holdLinks, holdProfanity, bannedWords, notifyOnHold. Hide reasons
// and archive are documented in docs/JUDGEME_GAP_MATRIX.md §6. AI reply drafts are Pro
// (aiReplyDraft.server.ts asserts canUseAI).

const QUESTIONS = [
  { q: "Is moderation on the Free plan?", a: "Yes. Moderation rules, the review queue, replies, hiding and archiving are on every plan. AI reply drafts are part of Pro." },
  {
    q: "Do I have to approve every review by hand?",
    a: "No. A review that meets your minimum rating and passes your link, profanity and banned-word checks publishes on its own. Only what does not clear the bar waits in the queue.",
  },
  {
    q: "Why does hiding a review ask for a reason?",
    a: "So the record of what was hidden, and why, stays honest and consistent. Reasons come from a fixed list, a hidden review keeps its reason until it is restored, and restoring clears it.",
  },
  {
    q: "What is the difference between hiding and archiving?",
    a: "Hiding is a moderation decision: the review leaves the storefront and counts as rejected. Archiving files a review out of the working queue without changing its status. Both are reversible, one at a time or in bulk.",
  },
  {
    q: "Can I be told when a review is held?",
    a: "Yes. Turn on held-review notifications and an email goes to the address you choose whenever a review waits for you.",
  },
];

export default function ModerationPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Moderation", href: "/features/review-moderation" },
        ]}
        label="Moderation · Every plan"
        title="Publish the trustworthy. Look at the rest."
        lede="Set your rules once. Reviews that clear them go live on their own; anything that does not waits in one queue, with the reason it was held written beside it."
        secondary={{ label: "Moderation guide", href: "/docs" }}
        aside={
          <div>
            <Stage>
              <ManageDemo />
            </Stage>
            <div className="mt-3">
              <DemoNote>Sample reviews and a sample reply draft.</DemoNote>
            </div>
          </div>
        }
      />

      <Block index="01" label="Rules" title="Five checks, run on every review." lede="Applied the moment a review arrives, from your storefront, a request or an import.">
        <Rows
          columns={2}
          items={[
            { title: "Minimum rating", body: "Reviews at or above the star rating you choose can publish on their own." },
            { title: "Verified buyers only", body: "Optionally let only reviews tied to a real order auto-publish." },
            { title: "Links", body: "Hold any review containing a web address." },
            { title: "Profanity", body: "Hold reviews with profanity for a human look." },
            { title: "Banned words and phrases", body: "Your own list, for competitor names, product codes or anything else." },
            { title: "Notification when held", body: "An email to the address you choose whenever a review waits." },
          ]}
        />
      </Block>

      <Block index="02" label="The queue" title="One place for every decision." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Counted tabs", body: "All, pending, approved, rejected and archived, each with a live count." },
            { title: "Bulk actions", body: "Approve, hide with a reason, archive or restore many reviews at once." },
            { title: "Reply in place", body: "Publish a reply from the review itself. On Pro, start from an AI draft in a friendly, direct or elegant voice.", pro: true },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="03" />

      <Block index="04" label="Related" title="What moderation feeds into.">
        <LinkIndex
          links={[
            { label: "Trust and certification", href: "/trust", note: "Publishing what you collect is one of the four checks." },
            { label: "AI summaries and replies", href: "/ai", note: "Draft replies and summaries from approved reviews.", pro: true },
            { label: "Photo and video reviews", href: "/features/photo-video-reviews", note: "Media is moderated with its review." },
            { label: "Analytics", href: "/analytics", note: "What was published, pending and not shown." },
          ]}
        />
      </Block>

      <CloseCta title="Spend less time moderating." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
