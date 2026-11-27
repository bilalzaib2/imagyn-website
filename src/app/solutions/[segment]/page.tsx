import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, CloseCta, LinkIndex, PageHero, Rows } from "@/components/page/kit";
import { MERCHANT_SEGMENTS, getMerchantSegment } from "@/lib/merchantSegments";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return MERCHANT_SEGMENTS.map((segment) => ({ segment: segment.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ segment: string }> }): Promise<Metadata> {
  const { segment: slug } = await params;
  const segment = getMerchantSegment(slug);
  if (!segment) return pageMetadata({ title: "Solutions", description: "", path: `/solutions/${slug}` });
  return pageMetadata({ title: `Imagyn Reviews for ${segment.name.toLowerCase()}`, description: segment.summary, path: `/solutions/${segment.slug}` });
}

export default async function SegmentPage({ params }: { params: Promise<{ segment: string }> }) {
  const { segment: slug } = await params;
  const segment = getMerchantSegment(slug);
  if (!segment) notFound();
  const others = MERCHANT_SEGMENTS.filter((item) => item.slug !== segment.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions" },
          { name: segment.name, href: `/solutions/${segment.slug}` },
        ]}
        label={`Solutions · ${segment.name}`}
        title={segment.headline}
        lede={segment.summary}
        secondary={{ label: "See pricing", href: "/pricing" }}
      />

      <Block index="01" label="Priorities" title="Three things to set up first.">
        <Rows columns={3} items={segment.priorities.map((item) => ({ title: item.title, body: item.description, href: item.href }))} />
      </Block>

      <Block index="02" label="Other stages" title="Not quite your store?" tone="surface">
        <LinkIndex links={others.map((item) => ({ label: item.name, href: `/solutions/${item.slug}`, note: item.headline }))} />
      </Block>

      <CloseCta title="Start where you are." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
