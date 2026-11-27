import type { Metadata } from "next";
import { CollectDemo } from "@/components/home/Lifecycle";
import { DemoNote } from "@/components/home/parts";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows, Stage } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Automatic review requests for Shopify",
  description:
    "Send a review request after every fulfilled order, or by order, customer or CSV. One-tap star rating in the email, Email Studio on every plan, and automatic reminders on Pro.",
  path: "/review-requests",
});

// Defaults from the app: autoRequestDelayDays 7, reminder1DelayDays 3, reminderFinalDelayDays 7
// (prisma/schema.prisma). Order-triggered requests are live (config/features.ts
// ORDER_AUTOMATION_ENABLED) and free; the reminder sweep is Pro (canUseEmailReminders).

const QUESTIONS = [
  {
    q: "When does the request go out?",
    a: "After the order is fulfilled, plus a delay you choose. The default is seven days, so the product has usually arrived and been used. You can also send requests by hand at any time.",
  },
  {
    q: "Are automatic requests on the Free plan?",
    a: "Yes. Automatic requests after fulfilment, manual requests and Email Studio are free. Pro adds two automatic reminders for customers who have not answered.",
  },
  {
    q: "Can I send requests for past orders?",
    a: "Yes. Pick orders or customers in the app, or upload a CSV. The app reports every row that could not be used and why.",
  },
  {
    q: "What happens if a customer unsubscribes?",
    a: "They are never emailed again by your store. Every request and reminder carries a working unsubscribe link, and the opt-out is checked before every send.",
  },
  {
    q: "Can I change how the email looks?",
    a: "Yes, on every plan. Email Studio edits the copy, colours, type, layout and logos of the request and reminder emails, with a live preview. Pro adds your brand name as the sender and removes the “Powered by Imagyn Reviews” line.",
  },
];

export default function ReviewRequestsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: "Review requests", href: "/review-requests" },
        ]}
        label="Review requests · Every plan"
        title="A request goes out. A review comes back."
        lede="Imagyn asks for a review once the order has arrived, with a one-tap star rating in the email. Reminders follow on Pro, and stop the moment a review comes in."
        secondary={{ label: "See pricing", href: "/pricing" }}
        aside={
          <div>
            <Stage>
              <CollectDemo />
            </Stage>
            <div className="mt-3">
              <DemoNote>A sample store and a sample request email.</DemoNote>
            </div>
          </div>
        }
      />

      <Block index="01" label="Sending" title="Four ways to ask.">
        <Rows
          columns={2}
          items={[
            { title: "After every fulfilled order", body: "Automatic, on the delay you choose. Seven days by default." },
            { title: "By order", body: "Choose orders from your store. A line item that was already reviewed is shown as ineligible, not hidden." },
            { title: "By customer", body: "Ask a customer about a product they bought." },
            { title: "From a CSV", body: "Upload a list. Every row that cannot be used is reported, with the reason." },
          ]}
        />
      </Block>

      <Block index="02" label="Following up" title="Reminders that know when to stop." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Two reminders", body: "Three and seven days after the request by default, with the timing yours to change.", pro: true },
            { title: "Stops on reply", body: "A reminder is never sent to a customer who has already reviewed." },
            { title: "Real unsubscribe", body: "Every email has one, checked before each send." },
          ]}
        />
      </Block>

      <Block index="03" label="The email" title="Yours, on every plan." lede="Email Studio edits the request and reminder emails: copy, colours, type, spacing, layout, light and dark logos, with a live preview.">
        <Rows
          columns={3}
          items={[
            { title: "One-tap rating", body: "Five stars in the email itself. A tap opens the review form with the rating already chosen." },
            { title: "Your brand as sender", body: "Customers see your brand name in their inbox, not ours.", pro: true },
            { title: "No Imagyn footer", body: "Remove the “Powered by Imagyn Reviews” line.", pro: true },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="04" />

      <Block index="05" label="Related" title="After the review comes back.">
        <LinkIndex
          links={[
            { label: "Moderation", href: "/features/review-moderation", note: "What happens to a review when it arrives." },
            { label: "Rewards, coupons and referrals", href: "/rewards", note: "A real discount code for a review." },
            { label: "Analytics", href: "/analytics", note: "Request completion, from your own data." },
            { label: "Photo and video reviews", href: "/features/photo-video-reviews", note: "Media from the same form." },
          ]}
        />
      </Block>

      <CloseCta title="Stop chasing reviews by hand." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
