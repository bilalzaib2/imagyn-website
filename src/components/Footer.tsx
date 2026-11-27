import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { FOOTER_COLUMNS, FOOTER_LINKS, siteConfig } from "@/lib/constants";

// The footer is the site's full index, on the brand's deepest forest. Every link is a real,
// built destination (see FOOTER_COLUMNS). There is deliberately no social row, no awards strip
// and no partner badges: none of those exist yet, and an empty claim in a footer is still a
// claim.
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest text-white">
      {/* The brand's emblem, drawn very large and very quiet behind the index. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 54.86 54.58"
        className="pointer-events-none absolute -right-24 -top-16 h-[440px] w-[440px] text-white opacity-[0.035]"
        fill="currentColor"
      >
        <circle cx="27.46" cy="7.01" r="7.01" />
        <circle cx="27.4" cy="47.57" r="7.01" />
        <circle cx="47.85" cy="7.01" r="4.67" />
        <circle cx="47.85" cy="47.57" r="4.67" />
        <circle cx="47.85" cy="27.32" r="7.01" />
        <circle cx="7.01" cy="7.01" r="4.67" />
        <circle cx="7.01" cy="47.57" r="4.67" />
        <circle cx="7.01" cy="27.26" r="7.01" />
      </svg>

      <Container className="relative pt-[var(--section-y-tight)] pb-10">
        <div className="flex flex-col gap-8 border-b border-forest-border pb-14 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-[30rem] flex-col gap-5">
            <Logo variant="light" />
            <p className="text-[15px] leading-relaxed text-sage">
              Reviews for Shopify, collected honestly and shown in your own brand. Free to start, and
              $9.99 a month for everything.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={siteConfig.appStoreUrl}
              className="focus-on-forest inline-flex h-11 items-center gap-2 rounded-[10px] bg-art-mint px-5 text-[14.5px] font-medium text-brand-strong transition-colors duration-200 hover:bg-white"
            >
              Install on Shopify
            </Link>
            <Link
              href={siteConfig.appUrl}
              className="focus-on-forest inline-flex h-11 items-center rounded-[10px] border border-white/25 px-5 text-[14.5px] font-medium text-white transition-colors duration-200 hover:border-white/60"
            >
              Merchant log in
            </Link>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 sm:grid-cols-3 lg:grid-cols-6">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="font-mono text-[12px] text-art-mint/75">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="focus-on-forest text-[14px] leading-snug text-sage transition-colors duration-150 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-4 border-t border-forest-border pt-8 text-[13px] text-sage/80 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. Made by Imagyn Studios.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="focus-on-forest transition-colors duration-150 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="focus-on-forest transition-colors duration-150 hover:text-white"
              >
                {siteConfig.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
