import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, Checklist, CloseCta, LinkIndex, PageHero } from "@/components/page/kit";
import { AI_SURFACES, getAiSurface } from "@/lib/aiSurfaces";
import { PLAN_PRICE, PLAN_TRIAL_DAYS } from "@/lib/plans";
import { pageMetadata } from "@/lib/seo";
import { WidgetLab } from "@/widget-demo/WidgetLab";

const WIDGET: Record<string, { slug: "product-ai-summary" | "store-ai-summary"; store: "beauty" | "wellness"; href: string }> = {
  "product-summary": { slug: "product-ai-summary", store: "beauty", href: "/widgets/product-ai-summary" },
  "store-summary": { slug: "store-ai-summary", store: "wellness", href: "/widgets/store-ai-summary" },
};

export function generateStaticParams() {
  return AI_SURFACES.map((surface) => ({ topic: surface.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const surface = getAiSurface(topic);
  if (!surface) return pageMetadata({ title: "AI", description: "", path: `/ai/${topic}` });
  return pageMetadata({ title: surface.name, description: `${surface.summary} Part of Imagyn Reviews Pro.`, path: `/ai/${surface.slug}` });
}

export default async function AiTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const surface = getAiSurface(topic);
  if (!surface) notFound();
  const widget = WIDGET[surface.slug];
  const other = AI_SURFACES.find((item) => item.slug !== surface.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "AI", href: "/ai" },
          { name: surface.name, href: `/ai/${surface.slug}` },
        ]}
        label="AI · Pro"
        title={surface.name}
        lede={surface.description}
        secondary={{ label: "All AI features", href: "/ai" }}
        note={`Part of Pro: ${PLAN_PRICE} a month after a ${PLAN_TRIAL_DAYS}-day free trial.`}
      />

      {widget ? (
        <section className="border-t border-border py-[var(--section-y-tight)]" aria-label={`${surface.name}, live`}>
          <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
            <WidgetLab slug={widget.slug} initialStore={widget.store} label={`${surface.name} on a sample store`} />
          </div>
        </section>
      ) : null}

      <Block index="01" label="Where it appears" title={surface.placement}>
        <Checklist items={surface.capabilities} />
      </Block>

      <Block index="02" label="Related" title="The rest of the AI features." tone="surface">
        <LinkIndex
          links={[
            ...(other ? [{ label: other.name, href: `/ai/${other.slug}`, note: other.summary, pro: true }] : []),
            ...(widget ? [{ label: `The ${surface.name} widget`, href: widget.href, note: "Settings and placement.", pro: true }] : []),
            { label: "AI reply drafts", href: "/ai", note: "A reply in one of three voices, for you to send.", pro: true },
            { label: "Pricing", href: "/pricing", note: "Everything in Pro." },
          ]}
        />
      </Block>

      <CloseCta title="Let your reviews tell you what's working." secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
