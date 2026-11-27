import Link from "next/link";
import { Container } from "@/components/Container";
import { IMPORT_SOURCES } from "@/lib/importSources";
import { InView } from "./InView";
import { ArrowLink, DemoNote, SectionIntro } from "./parts";

// Switching. The claim a merchant needs is narrow and checkable: which apps import, what comes
// across, and what happens to a row that does not match. The source list is the app's own
// importer list (lib/importSources.ts mirrors app/services/importers/), and "Verified" appears
// only on the source that has been tested against real export files.

const MAPPING = [
  { from: "rating", to: "Star rating" },
  { from: "title, body", to: "Review title and text" },
  { from: "reviewer_name, email", to: "Reviewer" },
  { from: "product_id / handle", to: "Matched to your product" },
  { from: "picture_urls", to: "Customer photos" },
  { from: "reply, reply_date", to: "Store reply" },
];

export function Migration({ index = "06" }: { index?: string }) {
  return (
    <section className="border-t border-border py-[var(--section-y)]" aria-labelledby="migration-title">
      <Container>
        <SectionIntro index={index} label="Switching" id="migration-title" title="Bring every review with you.">
          Export from the app you use now and import the file. Imagyn matches each review to your
          catalogue, shows you a dry run first, and tells you exactly which rows it could not place.
        </SectionIntro>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-start">
          <ul className="flex flex-col">
            {IMPORT_SOURCES.map((source, index) => (
              <li key={source.slug} className={index > 0 ? "border-t border-border" : "border-t border-border lg:border-t-0"}>
                <Link
                  href={source.slug === "csv" ? "/import/csv" : `/migrate/${source.slug}`}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-3">
                      <span className="text-[20px] font-medium tracking-[-0.02em] text-foreground underline-offset-4 group-hover:underline">
                        {source.slug === "csv" ? "Any CSV" : source.name}
                      </span>
                      {source.status === "verified" && source.slug !== "csv" ? (
                        <span className="rounded-[5px] border border-brand-border bg-brand-soft px-1.5 py-px font-mono text-[10.5px] font-medium leading-[1.5] text-brand-strong">
                          Verified on real exports
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1 block text-[14.5px] leading-snug text-muted-foreground">{source.summary}</span>
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-foreground motion-reduce:transition-none"
                  >
                    <path d="M2.5 7h9m0 0L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          <InView className="mg" threshold={0.4}>
            <div className="mg-head">
              <span className="font-mono text-[12px] text-muted-foreground">judgeme-export.csv</span>
              <span className="mg-pill">Dry run</span>
            </div>
            <ul className="mg-rows">
              {MAPPING.map((row, index) => (
                <li key={row.from} className="mg-row" style={{ transitionDelay: `${200 + index * 150}ms` }}>
                  <span className="mg-from">{row.from}</span>
                  <svg width="26" height="10" viewBox="0 0 26 10" fill="none" aria-hidden="true" className="mg-arrow">
                    <path d="M1 5h23m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="mg-to">{row.to}</span>
                  <span className="mg-check" aria-hidden="true" style={{ transitionDelay: `${420 + index * 150}ms` }}>
                    <svg viewBox="0 0 14 14" width="11" height="11">
                      <path d="M3 7.3l2.6 2.6L11 4.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mg-report">
              <div>
                <dt>Rows read</dt>
                <dd className="tabular">255</dd>
              </div>
              <div>
                <dt>Ready to import</dt>
                <dd className="tabular">252</dd>
              </div>
              <div>
                <dt>Need a product match</dt>
                <dd className="tabular">3</dd>
              </div>
            </dl>
          </InView>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <DemoNote>An illustrative dry-run report. Your own shows your own rows.</DemoNote>
          <ArrowLink href="/migrate">Migration guides</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
