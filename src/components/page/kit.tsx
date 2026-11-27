import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLink, ProLabel, SectionIntro } from "@/components/home/parts";
import { siteConfig } from "@/lib/constants";

// The parts every secondary page is built from. Same grammar as the homepage
// (components/home): an indexed label, a medium-weight heading, a lede set beside it,
// hairline rows before cards, forest for the one moment that matters. See the
// imagyn-reviews-web-design skill.

export interface Crumb {
  name: string;
  href: string;
}

/** The top of a page. `aside` holds the page's demonstration, when it has one. */
export function PageHero({
  label,
  title,
  lede,
  crumbs,
  primary = { label: "Install on Shopify", href: siteConfig.appStoreUrl },
  secondary,
  aside,
  note,
  pro = false,
}: {
  label: string;
  title: ReactNode;
  lede: ReactNode;
  crumbs?: Crumb[];
  primary?: { label: string; href: string } | null;
  secondary?: { label: string; href: string };
  aside?: ReactNode;
  /** A short line under the actions — the plan, the trial, a caveat. */
  note?: ReactNode;
  pro?: boolean;
}) {
  return (
    <section className="pt-10 pb-[var(--section-y-tight)] md:pt-14">
      <Container>
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted-foreground">
              {crumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {index === crumbs.length - 1 ? (
                    <span aria-current="page" className="text-foreground">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="hover:text-foreground hover:underline underline-offset-4">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className={aside ? "grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]" : ""}>
          <div className="flex flex-col items-start">
            <p className="hero-rise flex items-center gap-2.5 font-mono text-[12.5px] text-muted-foreground">
              {label}
              {pro ? <ProLabel /> : null}
            </p>
            <h1
              className={`hero-rise mt-5 font-medium leading-[1.02] tracking-[-0.04em] text-foreground text-balance ${
                aside ? "text-hero" : "max-w-[18ch] text-display"
              }`}
              style={{ animationDelay: "60ms" }}
            >
              {title}
            </h1>
            <p
              className="hero-rise mt-6 max-w-[36rem] text-[18px] leading-[1.55] text-muted-foreground text-pretty"
              style={{ animationDelay: "140ms" }}
            >
              {lede}
            </p>
            {primary || secondary ? (
              <div className="hero-rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "220ms" }}>
                {primary ? (
                  <Button href={primary.href} size="lg">
                    {primary.label}
                  </Button>
                ) : null}
                {secondary ? (
                  <Button href={secondary.href} variant="secondary" size="lg">
                    {secondary.label}
                  </Button>
                ) : null}
              </div>
            ) : null}
            {note ? (
              <p className="hero-rise mt-5 font-mono text-[12px] text-muted-foreground" style={{ animationDelay: "280ms" }}>
                {note}
              </p>
            ) : null}
          </div>
          {aside ? (
            <div className="hero-rise min-w-0" style={{ animationDelay: "180ms" }}>
              {aside}
            </div>
          ) : null}
        </div>
      </Container>
      {crumbs ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.name,
              item: `${siteConfig.url}${crumb.href}`,
            })),
          }}
        />
      ) : null}
    </section>
  );
}

/** A section: the indexed intro, then whatever the section shows. */
export function Block({
  index,
  label,
  title,
  lede,
  tone = "light",
  id,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "surface" | "forest";
  id?: string;
  children?: ReactNode;
}) {
  const ground =
    tone === "forest" ? "bg-forest text-white" : tone === "surface" ? "border-t border-border bg-surface" : "border-t border-border";
  return (
    <section className={`${ground} py-[var(--section-y)]`} aria-labelledby={id ? `${id}-title` : undefined} id={id}>
      <Container>
        <SectionIntro index={index} label={label} title={title} tone={tone === "forest" ? "forest" : "light"} id={id ? `${id}-title` : undefined}>
          {lede}
        </SectionIntro>
        {children ? <div className="mt-12 md:mt-14">{children}</div> : null}
      </Container>
    </section>
  );
}

export interface Row {
  title: ReactNode;
  body: ReactNode;
  pro?: boolean;
  href?: string;
}

/** Numbered rows divided by hairlines — the default way to list things on this site. */
export function Rows({ items, columns = 1, tone = "light" }: { items: Row[]; columns?: 1 | 2 | 3; tone?: "light" | "forest" }) {
  const forest = tone === "forest";
  const grid = columns === 3 ? "md:grid-cols-3" : columns === 2 ? "md:grid-cols-2" : "";
  return (
    <ol className={`grid gap-x-10 ${grid}`}>
      {items.map((item, index) => (
        <li
          key={index}
          className={`grid grid-cols-[2.25rem_minmax(0,1fr)] border-t py-6 ${forest ? "border-forest-border" : "border-border"}`}
        >
          <span className={`pt-1 font-mono text-[12px] tabular ${forest ? "text-sage" : "text-muted-foreground"}`} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className={`flex flex-wrap items-center gap-2.5 text-[18px] font-medium tracking-[-0.015em] ${forest ? "text-white" : "text-foreground"}`}>
              {item.href ? (
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
              {item.pro ? <ProLabel tone={tone} /> : null}
            </h3>
            <div className={`mt-1.5 text-[15px] leading-[1.6] text-pretty ${forest ? "text-sage" : "text-muted-foreground"}`}>{item.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A short list of facts with a check mark. */
export function Checklist({ items, tone = "light" }: { items: ReactNode[]; tone?: "light" | "forest" }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((item, index) => (
        <li key={index} className={`flex items-start gap-3 text-[15px] leading-snug ${tone === "forest" ? "text-white" : "text-foreground"}`}>
          <svg width="14" height="14" viewBox="0 0 14 14" className={`mt-[4px] shrink-0 ${tone === "forest" ? "text-art-mint" : "text-brand"}`} aria-hidden="true">
            <path d="M2.5 7.4l2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** The fog panel every demonstration sits in. */
export function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[22px] bg-art-fog p-[clamp(14px,3vw,32px)] ${className}`}>{children}</div>;
}

/** Links to related pages, as an index of rows rather than a wall of cards. */
export function LinkIndex({ links }: { links: { label: string; href: string; note?: string; pro?: boolean }[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
      {links.map((link) => (
        <li key={link.href} className="border-t border-border">
          <Link href={link.href} className="group flex items-center justify-between gap-4 py-5">
            <span className="min-w-0">
              <span className="flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.01em] text-foreground underline-offset-4 group-hover:underline">
                {link.label}
                {link.pro ? <ProLabel /> : null}
              </span>
              {link.note ? <span className="mt-0.5 block text-[14px] leading-snug text-muted-foreground">{link.note}</span> : null}
            </span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-foreground motion-reduce:transition-none"
            >
              <path d="M2.5 7h9m0 0L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export interface QA {
  q: string;
  a: string;
}

/** Questions as disclosures, published as FAQPage structured data from the same list. */
export function Questions({
  items,
  index = "",
  title = "Questions",
  heading = "Asked before installing.",
  schema = true,
}: {
  items: QA[];
  index?: string;
  title?: string;
  heading?: string;
  schema?: boolean;
}) {
  return (
    <section className="border-t border-border py-[var(--section-y)]" aria-label={title}>
      {schema ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
          }}
        />
      ) : null}
      <Container className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div>
          <p className="flex items-center gap-3 font-mono text-[12.5px] text-muted-foreground">
            {index ? <span className="tabular">{index}</span> : null}
            <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
            {title}
          </p>
          <h2 className="mt-5 text-section font-medium leading-[1.04] tracking-[-0.035em] text-foreground text-balance">{heading}</h2>
          <div className="mt-5">
            <ArrowLink href="/support">Contact support</ArrowLink>
          </div>
        </div>
        <div className="border-b border-border">
          {items.map((item) => (
            <details key={item.q} className="faq group border-t border-border">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[18px] font-medium leading-snug tracking-[-0.015em] text-foreground [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="max-w-[44rem] pb-7 pr-10 text-[16px] leading-[1.65] text-muted-foreground text-pretty">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** The close of a page: one sentence, one action, on pale green before the forest footer. */
export function CloseCta({
  title,
  lede,
  secondary,
}: {
  title: ReactNode;
  lede?: ReactNode;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-art-pale-green py-[var(--section-y)]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[min(1000px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-70 blur-3xl"
      />
      <Container className="relative flex flex-col items-center text-center">
        <h2 className="max-w-[20ch] text-section font-medium leading-[1.04] tracking-[-0.035em] text-brand-strong text-balance">{title}</h2>
        {lede ? <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.55] text-brand text-pretty">{lede}</p> : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={siteConfig.appStoreUrl} size="lg">
            Install on Shopify
          </Button>
          {secondary ? (
            <Button href={secondary.href} variant="secondary" size="lg">
              {secondary.label}
            </Button>
          ) : null}
        </div>
        <p className="mt-5 font-mono text-[12.5px] text-brand">Free plan, no card. Pro is $9.99 a month after a 7-day free trial.</p>
      </Container>
    </section>
  );
}
