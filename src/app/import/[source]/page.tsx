import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, Checklist, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { IMPORT_SOURCES, getImportSource } from "@/lib/importSources";
import { MIGRATION_GUIDES } from "@/lib/migrationGuides";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return IMPORT_SOURCES.map((source) => ({ source: source.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ source: string }> }): Promise<Metadata> {
  const { source: slug } = await params;
  const source = getImportSource(slug);
  if (!source) return pageMetadata({ title: "Import source", description: "", path: `/import/${slug}` });
  return pageMetadata({
    title: `Import reviews from ${source.slug === "csv" ? "a CSV" : source.name}`,
    description: `${source.summary} Product matching, duplicate protection, a dry run and undo, on every Imagyn Reviews plan.`,
    path: `/import/${source.slug}`,
  });
}

export default async function ImportSourcePage({ params }: { params: Promise<{ source: string }> }) {
  const { source: slug } = await params;
  const source = getImportSource(slug);
  if (!source) notFound();
  const guide = MIGRATION_GUIDES.find((item) => item.slug === source.slug);
  const name = source.slug === "csv" ? "a CSV" : source.name;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Import", href: "/import" },
          { name: source.slug === "csv" ? "CSV" : source.name, href: `/import/${source.slug}` },
        ]}
        label={source.status === "verified" ? "Import · Verified on real exports" : "Import · Built to the documented format"}
        title={`Import reviews from ${name}.`}
        lede={source.description}
        secondary={guide ? { label: "Full migration guide", href: `/migrate/${guide.slug}` } : { label: "All sources", href: "/import" }}
      />

      <Block index="01" label="What imports" title="Every field the export carries." lede={source.honestNote}>
        <Checklist items={source.whatImports} />
      </Block>

      <Block index="02" label="Other sources" title="Coming from somewhere else?" tone="surface">
        <LinkIndex
          links={IMPORT_SOURCES.filter((item) => item.slug !== source.slug).map((item) => ({
            label: item.slug === "csv" ? "Any CSV" : item.name,
            href: `/import/${item.slug}`,
            note: item.summary,
          }))}
        />
      </Block>

      <CloseCta title={`Bring your reviews from ${name}.`} lede="Imports are unlimited on every plan. A dry run shows every row before anything is written." />
    </>
  );
}
