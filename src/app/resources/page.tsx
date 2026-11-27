import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Resources",
  description: "Documentation, guides, migration guides, comparisons, FAQ and support for Imagyn Reviews.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources" },
        ]}
        label="Resources"
        title="Everything written about Imagyn, in one place."
        lede="Setup steps, deeper guides, switching and support. Every page reflects the product as it works today."
        primary={null}
        secondary={{ label: "Contact support", href: "/support" }}
      />
      <Block index="01" label="Learn" title="Set up and understand it.">
        <LinkIndex
          links={[
            { label: "Documentation", href: "/docs", note: "Install, widgets, moderation, requests, Brand Studio, AI, imports, billing." },
            { label: "Guides", href: "/guides", note: "Migration, verification and your first reviews." },
            { label: "FAQ", href: "/faq", note: "Questions asked before installing." },
            { label: "Support", href: "/support", note: "Email, the contact form and common answers." },
          ]}
        />
      </Block>
      <Block index="02" label="Switch" title="Coming from another app." tone="surface">
        <LinkIndex
          links={[
            { label: "Migration guides", href: "/migrate", note: "Judge.me, Loox, Stamped, Ali Reviews, Rivyo." },
            { label: "Import sources", href: "/import", note: "What each importer reads." },
            { label: "Compare apps", href: "/compare", note: "Dated comparisons, both directions." },
            { label: "Why Imagyn", href: "/why-imagyn", note: "The case, and where it is behind." },
          ]}
        />
      </Block>
      <Block index="03" label="For shoppers" title="Reading reviews, not collecting them.">
        <LinkIndex
          links={[
            { label: "Discover", href: "/discover", note: "Browse approved reviews from stores using Imagyn." },
            { label: "Products", href: "/products" },
            { label: "Stores", href: "/stores" },
            { label: "Reviews", href: "/reviews" },
          ]}
        />
      </Block>
      <CloseCta title="Ready to try it?" />
    </>
  );
}
