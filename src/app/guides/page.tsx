import type { Metadata } from "next";
import { Block, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { GUIDES } from "@/lib/guides";
import { MIGRATION_GUIDES } from "@/lib/migrationGuides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description: "Walkthroughs for Imagyn Reviews: migrating your reviews, how verification works, and getting your first reviews as a new store.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
        ]}
        label="Guides"
        title="The parts worth understanding properly."
        lede="Not a blog. Walkthroughs written from the product as it works today."
        primary={null}
        secondary={{ label: "Documentation", href: "/docs" }}
      />
      <Block index="01" label="Guides" title="Start here.">
        <LinkIndex links={GUIDES.map((guide) => ({ label: guide.title, href: `/guides/${guide.slug}`, note: guide.summary }))} />
      </Block>
      <Block index="02" label="Migration" title="Leaving another app." tone="surface">
        <LinkIndex links={MIGRATION_GUIDES.map((guide) => ({ label: `From ${guide.sourceName}`, href: `/migrate/${guide.slug}` }))} />
      </Block>
      <CloseCta title="Put it into practice." secondary={{ label: "Documentation", href: "/docs" }} />
    </>
  );
}
