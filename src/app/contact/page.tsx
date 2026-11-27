import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/page/kit";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Send the Imagyn Reviews team a message, or email support directly. A person reads every message and replies by email.",
  path: "/contact",
});

export default function ContactPage() {
  const isEmailConfigured = Boolean(process.env.RESEND_API_KEY);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        label="Contact"
        title="Send us a message."
        lede={`A person reads every message and replies by email, usually within one business day. You can also write to ${siteConfig.supportEmail}.`}
        primary={null}
      />
      <section className="border-t border-border pb-[var(--section-y)] pt-[var(--section-y-tight)]">
        <Container>
          <div className="max-w-2xl rounded-[20px] border border-border bg-surface p-6 md:p-10">
            <ContactForm isEmailConfigured={isEmailConfigured} />
          </div>
        </Container>
      </section>
    </>
  );
}
