import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero, Questions } from "@/components/page/kit";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Support",
  description: `Get help with Imagyn Reviews: email ${siteConfig.supportEmail}, use the contact form, or read the setup documentation.`,
  path: "/support",
});

const QUESTIONS = [
  { q: "How long does it take to hear back?", a: "We reply to every support email within one business day, usually much sooner." },
  { q: "A review isn't showing on my storefront. Why?", a: "Check its status in Reviews first. Only approved reviews show publicly, and a new review may be held by your moderation rules. Then check that the widget is added in the Theme Editor; the Widgets screen shows which ones it can detect on your store." },
  { q: "Can you help me add a widget to my theme?", a: "Yes. Send your store's address and the page you want the widget on, and we will walk you through it." },
  { q: "What should a bug report include?", a: "Your store's .myshopify.com domain, the page you were on, what you expected and what happened instead. Screenshots help." },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Support", href: "/support" },
        ]}
        label="Support · Every plan"
        title="Talk to the people who build it."
        lede="A person reads every message. Pro merchants are answered first."
        primary={{ label: "Email support", href: `mailto:${siteConfig.supportEmail}` }}
        secondary={{ label: "Contact form", href: "/contact" }}
        note={siteConfig.supportEmail}
      />

      <Block index="01" label="Help yourself" title="Most answers are already written down.">
        <LinkIndex
          links={[
            { label: "Documentation", href: "/docs", note: "Setup, widgets, moderation, requests and billing." },
            { label: "Guides", href: "/guides", note: "Migration, verification and your first reviews." },
            { label: "FAQ", href: "/faq", note: "Questions merchants ask before installing." },
            { label: "Merchant log in", href: siteConfig.appUrl, note: "Open the app if it is already installed." },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="02" title="Support" heading="Common questions." />

      <CloseCta title="Not installed yet?" secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
