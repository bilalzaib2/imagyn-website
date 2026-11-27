import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { ProLabel } from "@/components/home/parts";
import { CloseCta, PageHero } from "@/components/page/kit";
import { PLAN_PRICE, PLAN_TRIAL_DAYS } from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Documentation",
  description: "Set up Imagyn Reviews: install, add widgets in the Theme Editor, moderation rules, review requests, Email Studio, Brand Studio, AI summaries, imports and billing.",
  path: "/docs",
});

// Setup documentation, one anchored section per area of the app. The section ids are linked
// from elsewhere (#getting-started and friends), so they are kept stable. Every step names a
// screen that exists in the app today.

interface DocSection {
  id: string;
  title: string;
  pro?: boolean;
  intro: ReactNode;
  steps?: ReactNode[];
  more?: { label: string; href: string };
}

const SECTIONS: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting started",
    intro: "Install from the Shopify App Store, then collect and show your first review.",
    steps: [
      "Install Imagyn Reviews from the Shopify App Store. The Free plan needs no card.",
      "Open the app from Shopify admin. The dashboard's Getting started list checks itself off as you complete each step.",
      "Open Products to sync your catalogue, which links your Shopify products to their reviews.",
      "Open Widgets and add the Product Reviews widget to your product template. The app opens the Theme Editor with the block ready.",
      "Collect a first review: send a request from Requests, import an export from another app, or add one from Reviews.",
    ],
  },
  {
    id: "widgets",
    title: "Widgets and the Theme Editor",
    intro: (
      <>
        Ten widgets, each a Shopify theme app block or app embed. The Widgets screen lists them, shows which are on your storefront where that can be
        detected, and opens the Theme Editor for any of them.
      </>
    ),
    steps: [
      "On the product page: Product Reviews, Product Rating Badge, Product AI Summary (Pro), Trust Badge.",
      "Across the store: Review Carousel, Video Reviews Carousel (Pro), Store Reviews, Store AI Summary (Pro).",
      "On every page, as app embeds switched on once: Collection Rating Badge and Floating Reviews.",
      "Each block has its own settings in the Theme Editor. The Review Carousel also has a Customize screen with a live preview inside the app.",
    ],
    more: { label: "All ten widgets", href: "/widgets" },
  },
  {
    id: "moderation",
    title: "Moderation rules",
    intro: "Set rules once in Settings, and reviews that clear them publish on their own.",
    steps: [
      "Choose the minimum star rating that can auto-publish.",
      "Optionally allow only verified buyers' reviews to auto-publish.",
      "Hold reviews that contain a link, profanity, or a word or phrase on your own list.",
      "Turn on an email notification for held reviews, and choose the address.",
      "Everything held waits in Reviews, where you approve, hide with a reason, archive or reply.",
    ],
    more: { label: "Moderation", href: "/features/review-moderation" },
  },
  {
    id: "requests",
    title: "Review requests",
    intro: "Requests go out after fulfilment automatically, or by hand from the Requests screen.",
    steps: [
      "In Settings, switch on automatic requests and choose the delay after fulfilment. The default is seven days.",
      "To send by hand, open Requests and choose orders, customers, or upload a CSV. Rows that cannot be used are listed with the reason.",
      "Track each request through scheduled, sent, clicked and completed, and resend or cancel from its detail panel.",
      "On Pro, switch on reminders and set their timing. They default to three and seven days after the request and stop when a review arrives.",
    ],
    more: { label: "Review requests", href: "/review-requests" },
  },
  {
    id: "email-studio",
    title: "Email Studio",
    intro: "Edit the request and reminder emails on every plan, with a live preview.",
    steps: [
      "Change the copy, colours, type, spacing and layout, and add light and dark logos.",
      "On Pro, set your brand name as the sender and remove the “Powered by Imagyn Reviews” line.",
    ],
  },
  {
    id: "brand-studio",
    title: "Brand Studio",
    pro: true,
    intro: "One look for every widget, set in Settings under Brand and appearance.",
    steps: [
      "Start from one of five themes (Amber, Ink, Midnight, Forest, Rose) or four widget styles (Minimal, Modern, Editorial, Luxury).",
      "Adjust star colour, text colour, type scale, corner radius, spacing, buttons and how reviews in a list are separated.",
      "Preview on desktop, tablet and phone, then apply. Nothing changes on your storefront until you do.",
      "Give any widget, the public review site or the review request page its own look.",
    ],
    more: { label: "Brand Studio", href: "/brand-studio" },
  },
  {
    id: "ai-summaries",
    title: "AI summaries and replies",
    pro: true,
    intro: "Summaries are generated from approved reviews only, and nothing shows on your storefront until one exists.",
    steps: [
      "Generate a product's summary from its page in Products. It regenerates on its own as enough new reviews arrive.",
      "Generate the store-wide summary from Settings, then add the Store AI Summary block or turn it on in Store Reviews.",
      "In Reviews, draft a reply in a friendly, direct or elegant voice, then edit and send it yourself.",
    ],
    more: { label: "AI features", href: "/ai" },
  },
  {
    id: "import",
    title: "Importing reviews",
    intro: "Settings, then Import. Unlimited on every plan.",
    steps: [
      "Choose the source (Judge.me, Loox, Stamped, Ali Reviews or CSV) and upload the export.",
      "Check the detected columns and correct any mapping.",
      "Run the dry run: matched rows, rows that need a product, and duplicates.",
      "Import. The batch appears in your import history and can be undone.",
    ],
    more: { label: "Migration guides", href: "/migrate" },
  },
  {
    id: "billing",
    title: "Billing and plans",
    intro: (
      <>
        Two plans, billed through Shopify. Free has no time limit; Pro is {PLAN_PRICE} a month after a {PLAN_TRIAL_DAYS}-day free trial. Change plan from
        the Billing screen; downgrading never deletes a review.
      </>
    ),
    more: { label: "Compare plans", href: "/pricing" },
  },
];

export default function DocsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Documentation", href: "/docs" },
        ]}
        label="Documentation"
        title="Set up Imagyn Reviews."
        lede="Short, practical steps for every part of the app. If something here does not match what you see, tell us and we will fix the page."
        primary={null}
        secondary={{ label: "Contact support", href: "/support" }}
      />

      <section className="border-t border-border py-[var(--section-y-tight)]">
        <Container className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-[12px] text-muted-foreground">On this page</p>
            <ol className="mt-3 grid gap-1">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="block py-1 text-[14.5px] text-muted-foreground transition-colors hover:text-foreground">
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div>
            {SECTIONS.map((section, index) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 border-t border-border py-10 first:border-t-0 first:pt-0">
                <p className="font-mono text-[12px] tabular text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 flex flex-wrap items-center gap-3 text-subsection font-medium tracking-[-0.03em] text-foreground">
                  {section.title}
                  {section.pro ? <ProLabel /> : null}
                </h2>
                <p className="mt-3 max-w-[44rem] text-[16.5px] leading-[1.6] text-muted-foreground">{section.intro}</p>
                {section.steps ? (
                  <ol className="mt-6 grid max-w-[44rem] gap-3">
                    {section.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="grid grid-cols-[1.75rem_minmax(0,1fr)] text-[15.5px] leading-[1.6] text-foreground">
                        <span className="font-mono text-[12px] leading-[2.1] tabular text-muted-foreground">{stepIndex + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
                {section.more ? (
                  <Link href={section.more.href} className="mt-6 inline-block text-[15px] font-medium text-foreground underline underline-offset-[5px]">
                    {section.more.label}
                  </Link>
                ) : null}
              </section>
            ))}
          </div>
        </Container>
      </section>

      <CloseCta title="Ready to install?" secondary={{ label: "Contact support", href: "/support" }} />
    </>
  );
}
