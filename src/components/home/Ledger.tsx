import { Container } from "@/components/Container";

// Four facts, set like a ledger. Every figure is a property of the product itself — how many
// widgets ship, how many sources import, what each plan costs — because those are the numbers
// that are true on day one. There are no merchant counts or review totals here, and there will
// not be until there are real ones to print.
const FACTS = [
  { figure: "10", unit: "storefront widgets", detail: "For product pages, the homepage and every page in between." },
  { figure: "5", unit: "ways to import", detail: "Judge.me, Loox, Stamped, Ali Reviews, or any CSV." },
  { figure: "$0", unit: "to start", detail: "Unlimited reviews, requests, photos and video. No card." },
  { figure: "$9.99", unit: "a month for Pro", detail: "One flat price. It does not rise with your order count." },
];

export function Ledger() {
  return (
    <section aria-label="Imagyn Reviews at a glance" className="border-y border-border bg-surface">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact, index) => (
            <div
              key={fact.unit}
              className={`flex flex-col gap-2 py-8 pr-6 lg:py-10 ${index % 2 === 1 ? "pl-6 lg:pl-8" : "lg:pl-8"} ${
                index === 0 ? "lg:pl-0" : ""
              } ${index > 0 ? "lg:border-l lg:border-border" : ""} ${index % 2 === 1 ? "border-l border-border" : ""} ${
                index > 1 ? "border-t border-border lg:border-t-0" : ""
              }`}
            >
              <dt className="order-2 text-[14px] leading-snug text-muted-foreground">
                <span className="font-medium text-foreground">{fact.unit}.</span> {fact.detail}
              </dt>
              <dd className="order-1 text-[40px] font-medium leading-none tracking-[-0.045em] tabular text-foreground lg:text-[46px]">
                {fact.figure}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
