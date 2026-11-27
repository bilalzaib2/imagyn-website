import Link from "next/link";
import type { ReactNode } from "react";

// Small pieces the homepage sections share.

/** A section's opening: an indexed label, the heading, and a lede set beside it rather than
 *  under it. The two-column split is the page's editorial spine — every section starts the
 *  same way, so the eye learns where to look. */
export function SectionIntro({
  index,
  label,
  title,
  children,
  tone = "light",
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  tone?: "light" | "forest";
  id?: string;
}) {
  const forest = tone === "forest";
  return (
    <div className="grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
      <div>
        <p className={`flex items-center gap-3 font-mono text-[12.5px] ${forest ? "text-art-mint/80" : "text-muted-foreground"}`}>
          <span className="tabular">{index}</span>
          <span className={`h-px w-8 ${forest ? "bg-art-mint/35" : "bg-border-strong"}`} aria-hidden="true" />
          {label}
        </p>
        <h2
          id={id}
          className={`mt-5 text-section font-medium leading-[1.04] tracking-[-0.035em] text-balance ${
            forest ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h2>
      </div>
      {children ? (
        <p className={`max-w-[30rem] text-[17px] leading-[1.6] text-pretty lg:pb-1.5 ${forest ? "text-sage" : "text-muted-foreground"}`}>
          {children}
        </p>
      ) : null}
    </div>
  );
}

/** An inline text link with an arrow that leans on hover. */
export function ArrowLink({
  href,
  children,
  tone = "light",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "forest";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[15px] font-medium underline-offset-[5px] hover:underline ${
        tone === "forest" ? "focus-on-forest text-art-mint" : "text-foreground"
      } ${className}`}
    >
      {children}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
      >
        <path d="M2.5 7h9m0 0L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

/** The quiet plan label. Used only where the app gates the capability. */
export function ProLabel({ tone = "light" }: { tone?: "light" | "forest" }) {
  return (
    <span
      className={`inline-flex rounded-[5px] border px-1.5 py-px font-mono text-[10.5px] font-medium leading-[1.5] ${
        tone === "forest"
          ? "border-art-mint/30 bg-art-mint/10 text-art-mint"
          : "border-brand-border bg-brand-soft text-brand-strong"
      }`}
    >
      Pro
    </span>
  );
}

/** The line under every demonstration that says what is real and what is sample data. */
export function DemoNote({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "forest" }) {
  return (
    <p className={`text-[12px] leading-snug ${tone === "forest" ? "text-sage" : "text-muted-foreground"}`}>{children}</p>
  );
}

const STAR = "M12 2.75l2.84 5.75 6.36.92-4.6 4.48 1.09 6.34L12 17.46l-5.69 3.18 1.09-6.34-4.6-4.48 6.36-.92L12 2.75z";

/** The app's own star: the same path its StarRating draws. Filled and unfilled differ by
 *  shape (solid against outline), never by colour alone. */
export function AppStars({ rating, size = 14, className = "text-star" }: { rating: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[2px] ${className}`} role="img" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={STAR}
            fill={index < rating ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={index < rating ? 0 : 1.6}
            strokeLinejoin="round"
            opacity={index < rating ? 1 : 0.55}
          />
        </svg>
      ))}
    </span>
  );
}
