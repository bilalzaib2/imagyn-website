import type { Metadata } from "next";
import { Migration } from "@/components/home/Migration";
import { Block, CloseCta, LinkIndex, PageHero, Questions, Rows } from "@/components/page/kit";
import { IMPORT_SOURCES } from "@/lib/importSources";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Import reviews into Shopify",
  description:
    "Import reviews from Judge.me, Loox, Stamped, Ali Reviews or any CSV into Imagyn Reviews, with product matching, duplicate protection, a dry run and undo. Unlimited on every plan.",
  path: "/import",
});

// The importer is app/services/reviewImportExport.server.ts with one adapter per source in
// app/services/importers/ (judgeme, loox, stamped, alireviews, csv). Statuses come from
// docs/IMPORT_VERIFICATION_POLICY.md in the app repository.

const QUESTIONS = [
  { q: "Is importing limited on the Free plan?", a: "No. Imports are unlimited on every plan, with no cap on the number of reviews." },
  { q: "What does “verified” mean for an import source?", a: "Judge.me and plain CSV have been tested against real export files. Loox, Stamped and Ali Reviews are built against each app's documented export format and have not yet been checked against a real account's file. If a column does not map, the dry run shows you which rows and why." },
  { q: "Will imported reviews show as Verified Buyer?", a: "No. Imagyn marks a review verified only when it can check the order itself. Another app's verification is kept as a private note on the review." },
  { q: "Can I undo an import?", a: "Yes. Each import is its own batch in your import history and can be undone without affecting any other review." },
];

export default function ImportIndexPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Import", href: "/import" },
        ]}
        label="Import · Every plan"
        title="Import every review you already have."
        lede="Upload an export from your current app or a spreadsheet. Imagyn detects the columns, matches each review to a product, shows a dry run, and imports only when you confirm."
        secondary={{ label: "Migration guides", href: "/migrate" }}
      />

      <Migration index="01" />

      <Block index="02" label="Sources" title="Five ways in." tone="surface">
        <LinkIndex
          links={IMPORT_SOURCES.map((source) => ({
            label: source.slug === "csv" ? "Any CSV" : source.name,
            href: `/import/${source.slug}`,
            note: source.summary,
          }))}
        />
      </Block>

      <Block index="03" label="How it works" title="Nothing is written until you have seen it.">
        <Rows
          columns={3}
          items={[
            { title: "Detect", body: "Imagyn reads the file's headers and shows what it found for each field. Correct anything before continuing." },
            { title: "Dry run", body: "See how many rows matched a product, which need you, and which are duplicates, before anything is imported." },
            { title: "Import, or undo", body: "Confirm and every row is recorded in a batch. Undo the batch later if you need to." },
          ]}
        />
      </Block>

      <Questions items={QUESTIONS} index="04" />

      <CloseCta title="Bring your reviews in this afternoon." secondary={{ label: "Migration guides", href: "/migrate" }} />
    </>
  );
}
