import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { Block, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { siteConfig } from "@/lib/constants";
import { GUIDES, getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ guide: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const { guide: slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return pageMetadata({ title: "Guide", description: "", path: `/guides/${slug}` });
  return pageMetadata({ title: guide.title, description: guide.summary, path: `/guides/${guide.slug}` });
}

export default async function GuidePage({ params }: { params: Promise<{ guide: string }> }) {
  const { guide: slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const others = GUIDES.filter((item) => item.slug !== guide.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.summary,
          url: `${siteConfig.url}/guides/${guide.slug}`,
          publisher: { "@type": "Organization", name: "Imagyn Studios" },
        }}
      />
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
          { name: guide.title, href: `/guides/${guide.slug}` },
        ]}
        label="Guide"
        title={guide.title}
        lede={guide.summary}
        primary={null}
      />

      <article className="border-t border-border py-[var(--section-y-tight)]">
        <Container>
          <div className="max-w-[44rem]">
            {guide.sections.map((section, index) => (
              <section key={section.heading} className={index > 0 ? "mt-14" : ""}>
                <p className="font-mono text-[12px] tabular text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-subsection font-medium tracking-[-0.03em] text-foreground">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="mt-4 text-[17px] leading-[1.7] text-foreground/90 text-pretty">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
            <Link href={guide.relatedHref} className="mt-12 inline-block text-[15px] font-medium text-foreground underline underline-offset-[5px]">
              {guide.relatedLabel}
            </Link>
          </div>
        </Container>
      </article>

      <Block index="" label="More guides" title="Keep reading." tone="surface">
        <LinkIndex links={others.map((item) => ({ label: item.title, href: `/guides/${item.slug}`, note: item.summary }))} />
      </Block>

      <CloseCta title="See it on your own store." />
    </>
  );
}
