import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Migration } from "@/components/home/Migration";
import { Block, Checklist, CloseCta, LinkIndex, PageHero, Questions, Rows } from "@/components/page/kit";
import { COMPARISONS } from "@/lib/comparisons";
import { MIGRATION_GUIDES, getMigrationGuide } from "@/lib/migrationGuides";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return MIGRATION_GUIDES.map((guide) => ({ source: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ source: string }> }): Promise<Metadata> {
  const { source } = await params;
  const guide = getMigrationGuide(source);
  if (!guide) return pageMetadata({ title: "Migrate", description: "", path: `/migrate/${source}` });
  return pageMetadata({ title: guide.title, description: guide.metaDescription, path: `/migrate/${guide.slug}` });
}

const STATUS_NOTE = {
  verified: "Verified against real export files.",
  supported: "Built against the documented export format.",
  unsupported: "Not a direct import source yet. The CSV route below works today.",
} as const;

export default async function MigrationGuidePage({ params }: { params: Promise<{ source: string }> }) {
  const { source } = await params;
  const guide = getMigrationGuide(source);
  if (!guide) notFound();
  const comparison = COMPARISONS.find((item) => item.slug === guide.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Migration guides", href: "/migrate" },
          { name: guide.sourceName, href: `/migrate/${guide.slug}` },
        ]}
        label={`Switch from ${guide.sourceName}`}
        title={`Move your reviews from ${guide.sourceName}.`}
        lede={guide.intro}
        note={STATUS_NOTE[guide.status]}
        secondary={{ label: "How importing works", href: guide.importHref }}
      />

      <Block index="01" label="What moves" title="What comes across, and what does not." lede={guide.whoFor}>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          <div className="border-t border-border pt-5">
            <h3 className="font-mono text-[12.5px] text-muted-foreground">Imported</h3>
            <div className="mt-4">
              <Checklist items={guide.whatMigrates} />
            </div>
          </div>
          <div className="border-t border-border pt-5">
            <h3 className="font-mono text-[12.5px] text-muted-foreground">Not imported</h3>
            <ul className="mt-4 grid gap-2.5">
              {guide.whatDoesNotMigrate.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-muted-foreground">
                  <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-border-strong" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <Block index="02" label="Steps" title="Five steps, with a dry run before anything is written." tone="surface">
        <Rows columns={guide.steps.length > 3 ? 2 : 3} items={guide.steps.map((step) => ({ title: step.title, body: step.description }))} />
      </Block>

      <Migration index="03" />

      <Block index="04" label="The details" title="What happens to each part of a review.">
        <Rows
          columns={2}
          items={[
            { title: "Verification", body: guide.verification },
            { title: "Duplicates", body: guide.duplicateHandling },
            { title: "Product matching", body: guide.productMatching },
            { title: "Customers", body: guide.customerMatching },
            { title: "Photos", body: guide.mediaHandling },
            { title: "Publishing", body: guide.publicationStatus },
          ]}
        />
      </Block>

      <Questions items={guide.troubleshooting} index="05" title="Troubleshooting" heading="If something looks wrong." />

      <Block index="06" label="Related" title="Before and after you switch." tone="surface">
        <LinkIndex
          links={[
            ...(comparison ? [{ label: `Imagyn and ${guide.sourceName} compared`, href: `/compare/${comparison.slug}`, note: "Side by side, including where it does more." }] : []),
            { label: "All migration guides", href: "/migrate", note: "Judge.me, Loox, Stamped, Ali Reviews and Rivyo." },
            { label: "Trust and verification", href: "/trust", note: "Why imported reviews keep their own verification note." },
            { label: "Pricing", href: "/pricing", note: "Imports are unlimited on every plan." },
          ]}
        />
      </Block>

      <CloseCta title={`Bring your ${guide.sourceName} reviews with you.`} lede="Install the Free plan, run a dry run on your export, and see every row before anything is imported." />
    </>
  );
}
