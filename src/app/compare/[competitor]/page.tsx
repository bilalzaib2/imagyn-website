import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { COMPARISONS, getComparison, type Edge } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return COMPARISONS.map((comparison) => ({ competitor: comparison.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ competitor: string }> }): Promise<Metadata> {
  const { competitor } = await params;
  const comparison = getComparison(competitor);
  if (!comparison) return pageMetadata({ title: "Compare", description: "", path: `/compare/${competitor}` });
  return pageMetadata({
    title: `Imagyn Reviews and ${comparison.name} compared`,
    description: `A dated, side-by-side comparison of Imagyn Reviews and ${comparison.name} for Shopify: price, reviews, widgets, AI, rewards and switching, including where ${comparison.name} does more.`,
    path: `/compare/${comparison.slug}`,
  });
}

const EDGE_LABEL: Record<Edge, string> = { imagyn: "Imagyn", competitor: "", even: "Similar" };

export default async function ComparePage({ params }: { params: Promise<{ competitor: string }> }) {
  const { competitor } = await params;
  const comparison = getComparison(competitor);
  if (!comparison) notFound();
  const others = COMPARISONS.filter((item) => item.slug !== comparison.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Compare", href: "/compare" },
          { name: comparison.name, href: `/compare/${comparison.slug}` },
        ]}
        label="Compare"
        title={`Imagyn Reviews and ${comparison.name}.`}
        lede={`${comparison.whatItIs} Here is how the two compare, including where ${comparison.name} does more.`}
        primary={{ label: `Switch from ${comparison.name}`, href: comparison.migrationHref }}
        secondary={{ label: "See pricing", href: "/pricing" }}
      />

      <Block
        index="01"
        label="Side by side"
        title="What each one offers today."
        lede={`${comparison.name}'s column is from ${comparison.source}, read on ${new Date(comparison.researchedOn + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Plans change; check their page before deciding.`}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">
              Imagyn Reviews compared with {comparison.name}
            </caption>
            <thead>
              <tr className="border-b border-border-strong">
                <th scope="col" className="w-[18%] py-4 pr-4 font-mono text-[12px] font-normal text-muted-foreground">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col" className="w-[37%] py-4 pr-6 text-[15px] font-medium text-foreground">
                  Imagyn Reviews
                </th>
                <th scope="col" className="w-[37%] py-4 pr-6 text-[15px] font-medium text-foreground">
                  {comparison.name}
                </th>
                <th scope="col" className="py-4 font-mono text-[12px] font-normal text-muted-foreground">
                  Ahead
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.label} className="border-b border-border align-top">
                  <th scope="row" className="py-5 pr-4 text-[15px] font-medium text-foreground">
                    {row.label}
                  </th>
                  <td className="py-5 pr-6 text-[15px] leading-[1.55] text-foreground">{row.imagyn}</td>
                  <td className="py-5 pr-6 text-[15px] leading-[1.55] text-muted-foreground">{row.competitor}</td>
                  <td className="py-5 font-mono text-[12px] text-muted-foreground">
                    {row.edge === "competitor" ? comparison.name : EDGE_LABEL[row.edge]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <Block index="02" label="Honestly" title={`When ${comparison.name} is the better fit.`} tone="surface" lede={comparison.whoShouldStay} />

      <Block index="03" label="Switching" title={`Moving from ${comparison.name}.`}>
        <LinkIndex
          links={[
            { label: `Migration guide: ${comparison.name}`, href: comparison.migrationHref, note: "What moves, what does not, and each step." },
            { label: `Import from ${comparison.name}`, href: comparison.importHref, note: "How the importer reads the export." },
            ...others.map((item) => ({ label: `Imagyn and ${item.name}`, href: `/compare/${item.slug}`, note: item.whatItIs })),
          ]}
        />
      </Block>

      <CloseCta title={`Try Imagyn alongside ${comparison.name}.`} lede="Install the Free plan, import a copy of your reviews and compare the widgets on your own store before you switch anything off." />
    </>
  );
}
