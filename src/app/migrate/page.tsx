import type { Metadata } from "next";
import { Migration } from "@/components/home/Migration";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { MIGRATION_GUIDES } from "@/lib/migrationGuides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Switch review apps without losing reviews",
  description:
    "Migration guides for moving to Imagyn Reviews from Judge.me, Loox, Stamped, Ali Reviews and Rivyo: what transfers, what does not, and every step, with a dry run before import.",
  path: "/migrate",
});

const NOTE = {
  verified: "Verified against real export files.",
  supported: "Built against the documented export format.",
  unsupported: "Not a direct source yet; the CSV route works.",
} as const;

export default function MigrateIndexPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Migration guides", href: "/migrate" },
        ]}
        label="Switching"
        title="Bring every review with you."
        lede="Export from the app you use now and import the file. Imagyn matches each review to your catalogue, shows a dry run first, tells you exactly which rows it could not place, and can undo the whole import."
        secondary={{ label: "Compare apps", href: "/compare" }}
      />

      <Block index="01" label="Guides" title="Pick the app you are leaving.">
        <LinkIndex links={MIGRATION_GUIDES.map((guide) => ({ label: guide.sourceName, href: `/migrate/${guide.slug}`, note: NOTE[guide.status] }))} />
      </Block>

      <Migration index="02" />

      <Block index="03" label="Promises" title="What an import never does." tone="surface">
        <Rows
          columns={3}
          items={[
            { title: "Never guesses a product", body: "A row that cannot be matched confidently is reported to you, not attached to the nearest title." },
            { title: "Never inflates verification", body: "Another app's verified flag is kept as a note and never becomes an Imagyn Verified Buyer mark." },
            { title: "Never fixed for good", body: "Each import is its own batch, and can be undone without touching any other review." },
          ]}
        />
      </Block>

      <CloseCta title="Switch without starting over." lede="Imports are unlimited on every plan, including Free." secondary={{ label: "Compare apps", href: "/compare" }} />
    </>
  );
}
