import type { Metadata } from "next";
import { AiBand } from "@/components/home/AiBand";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Ledger } from "@/components/home/Ledger";
import { Lifecycle } from "@/components/home/Lifecycle";
import { Media } from "@/components/home/Media";
import { Migration } from "@/components/home/Migration";
import { Playground } from "@/components/home/Playground";
import { Pricing } from "@/components/home/Pricing";
import { WidgetGallery } from "@/components/home/WidgetGallery";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: `${siteConfig.name} · ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
});

// The homepage, in the order a merchant evaluates a review app: what it is, how it works, what
// it looks like on a store, whether it can look like THEIR store, what else it does, whether
// they can bring their reviews, what it costs. Each section is its own file under
// components/home and owns its own demonstration.
export default function Home() {
  return (
    <>
      <Hero />
      <Ledger />
      <Lifecycle />
      <WidgetGallery />
      <Playground />
      <Media />
      <AiBand />
      <Migration />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
