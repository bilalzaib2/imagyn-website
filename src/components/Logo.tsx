import Image from "next/image";
import Link from "next/link";

// Real, supplied brand assets, never redrawn or approximated. logo-mono.svg is the single-
// colour lockup (ink emblem and wordmark) for light grounds; logo-mono-light.svg is the same
// lockup in white for forest grounds. Both are copied unmodified from the brand's own
// "APP LOGOS/SVG" set (imagyn_app_logo_black.svg / imagyn_app_logo_whitefull.svg), and match
// the monochrome emblem the redesigned app itself uses. The earlier green-dot lockups
// (logo.svg / logo-light.svg) remain in public/ for anything external that links to them.
// All four share the exact same 584.05 x 93.31 viewBox, so the width/height below must
// scale together with it — changing one without the other would visibly distort the logo.
const ASPECT_RATIO = 584.05 / 93.31;
const HEIGHT = 24;
const WIDTH = Math.round(HEIGHT * ASPECT_RATIO);

export function Logo({ className = "", variant = "dark" }: { className?: string; variant?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center ${variant === "light" ? "focus-on-forest" : ""} ${className}`}
      aria-label="Imagyn Reviews home"
    >
      <Image
        src={variant === "light" ? "/logo-mono-light.svg" : "/logo-mono.svg"}
        alt="Imagyn Reviews"
        width={WIDTH}
        height={HEIGHT}
        priority
        className="h-[24px] w-auto"
      />
    </Link>
  );
}
