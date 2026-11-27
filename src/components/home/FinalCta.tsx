import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/constants";

// The close. One sentence, one action, on the artwork palette's pale green so it reads as a
// step toward the forest footer rather than a second dark block stacked on it.
export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-art-pale-green py-[var(--section-y)]" aria-labelledby="cta-title">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[min(1100px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-70 blur-3xl"
      />
      <Container className="relative flex flex-col items-center text-center">
        <h2
          id="cta-title"
          className="max-w-[16ch] text-display font-medium leading-[0.98] tracking-[-0.04em] text-brand-strong text-balance"
        >
          Your next order could be your next review.
        </h2>
        <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.55] text-brand/80 text-pretty">
          Install from the Shopify App Store, add a widget from the Theme Editor, and the first request
          goes out with your next fulfilled order.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href={siteConfig.appStoreUrl} size="lg">
            Install on Shopify
          </Button>
          <Button href="/pricing" variant="secondary" size="lg">
            See pricing
          </Button>
        </div>
        <p className="mt-6 font-mono text-[12.5px] text-brand/70">Free plan, no card. Pro is $9.99 a month after a 7-day trial.</p>
      </Container>
    </section>
  );
}
