import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { siteConfig } from "@/lib/constants";
import { HeroStage } from "./HeroStage";

// The hero. A statement, one sentence of proof for it, two actions, and the product doing
// what the statement says. No badge row, no statistics: the app is new, and the only numbers
// that are true are its prices.
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 pb-[var(--section-y-tight)] md:pt-16">
      <Container className="grid grid-cols-1 items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start">
          <p className="hero-rise font-mono text-[12.5px] text-muted-foreground" style={{ animationDelay: "0ms" }}>
            Product reviews for Shopify
          </p>

          <h1
            className="hero-rise mt-5 text-display font-medium leading-[0.98] tracking-[-0.04em] text-foreground text-balance"
            style={{ animationDelay: "60ms" }}
          >
            Reviews that feel like your store.
          </h1>

          <p
            className="hero-rise mt-6 max-w-[33rem] text-[18px] leading-[1.55] text-muted-foreground text-pretty md:text-[19px]"
            style={{ animationDelay: "140ms" }}
          >
            Imagyn Reviews asks for a review after every order, publishes the ones that meet your rules,
            and shows them in ten storefront widgets styled to your brand.
          </p>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "220ms" }}>
            <Button href={siteConfig.appStoreUrl} size="lg">
              Install on Shopify
            </Button>
            <Button href="#playground" variant="secondary" size="lg">
              Try the widget playground
            </Button>
          </div>

          <dl
            className="hero-rise mt-10 grid w-full max-w-[33rem] grid-cols-2 gap-x-8 border-t border-border pt-6"
            style={{ animationDelay: "300ms" }}
          >
            <div>
              <dt className="font-mono text-[12px] text-muted-foreground">Free</dt>
              <dd className="mt-1 text-[14.5px] leading-snug text-foreground">
                Unlimited reviews and requests. No card.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[12px] text-muted-foreground">Pro, $9.99 a month</dt>
              <dd className="mt-1 text-[14.5px] leading-snug text-foreground">
                AI, reminders and Brand Studio. 7-day trial.
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-rise mx-auto w-full max-w-[640px] lg:mx-0 lg:justify-self-end" style={{ animationDelay: "180ms" }}>
          <HeroStage />
          <p className="mt-3 text-[12px] text-muted-foreground">
            Sample store and reviews, for demonstration. The widgets are drawn by the storefront&rsquo;s own stylesheets.
          </p>
        </div>
      </Container>
    </section>
  );
}
