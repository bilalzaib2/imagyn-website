import type { ReactNode } from "react";

// Product and customer imagery, drawn.
//
// The redesigned app's rule for its own widget artwork is that customer media is "drawn as
// small vector still-lifes, never a raster image and never an empty tile" (DESIGN.md). The
// website follows it for the same reason: a stock photograph in a demonstration is a claim
// about a customer who does not exist, and a grey box says "placeholder". A still-life is
// honestly an illustration.
//
// Five of the six subjects are the app's own (app/components/widgets/artwork/ArtworkFrame.tsx),
// redrawn here on the same 60-unit square with their colours lifted into a palette, so one
// drawing can sit in a fashion store and a beauty store without looking borrowed. Headphones
// is new, drawn to the same grammar: a ground, a floor, one object, one soft contact shadow.

export type StillLifeSubject = "serum" | "mug" | "plant" | "tote" | "candle" | "headphones";

export interface StillLifePalette {
  /** The wall behind the object. */
  ground: string;
  /** The surface it stands on. */
  floor: string;
  /** The object's main body. */
  body: string;
  /** Its darker parts: caps, straps, handles. */
  deep: string;
  /** A light detail: a label, a lid, a highlight. */
  light: string;
  /** One accent, used sparingly: a flame, a leaf. */
  accent: string;
}

/** The app's own artwork palette — the default everywhere a storefront does not set one. */
export const IMAGYN_PALETTE: StillLifePalette = {
  ground: "#bfe6cb",
  floor: "#e6f3ec",
  body: "#245247",
  deep: "#1e3d35",
  light: "#faf8f3",
  accent: "#d7be6a",
};

const SUBJECTS: Record<StillLifeSubject, (p: StillLifePalette) => ReactNode> = {
  serum: (p) => (
    <>
      <rect x="-30" y="43" width="120" height="50" fill={p.floor} />
      <ellipse cx="30" cy="47" rx="12" ry="2.6" fill={p.deep} opacity="0.16" />
      <rect x="23" y="22" width="14" height="25" rx="3.5" fill={p.body} />
      <rect x="27" y="15" width="6" height="8" fill={p.deep} />
      <rect x="25.5" y="9" width="9" height="7" rx="2" fill={p.deep} />
      <rect x="25.5" y="30" width="9" height="9" rx="1.5" fill={p.light} />
    </>
  ),
  mug: (p) => (
    <>
      <rect x="-30" y="44" width="120" height="50" fill={p.floor} />
      <ellipse cx="29" cy="46" rx="14" ry="2.8" fill={p.deep} opacity="0.16" />
      <path d="M39 28h3.5a6 6 0 010 12H39" fill="none" stroke={p.deep} strokeWidth="3" />
      <rect x="18" y="22" width="22" height="24" rx="5" fill={p.deep} />
      <ellipse cx="29" cy="23.5" rx="9" ry="2.4" fill={p.body} />
    </>
  ),
  plant: (p) => (
    <>
      <rect x="-30" y="46" width="120" height="50" fill={p.floor} />
      <ellipse cx="30" cy="49" rx="12" ry="2.4" fill={p.deep} opacity="0.16" />
      <ellipse cx="22" cy="24" rx="5" ry="11" transform="rotate(-28 22 24)" fill={p.accent} />
      <ellipse cx="38" cy="24" rx="5" ry="11" transform="rotate(28 38 24)" fill={p.accent} opacity="0.7" />
      <ellipse cx="30" cy="19" rx="5" ry="12" fill={p.body} />
      <path d="M21 34h18l-2.4 15H23.4z" fill={p.deep} />
    </>
  ),
  tote: (p) => (
    <>
      <rect x="-30" y="47" width="120" height="50" fill={p.floor} />
      <ellipse cx="30" cy="50" rx="17" ry="2.6" fill={p.deep} opacity="0.16" />
      <path d="M21 29C21 8 39 8 39 29" fill="none" stroke={p.deep} strokeWidth="2" />
      <path d="M12 27h36l-3.5 23h-29z" fill={p.light} />
      <rect x="25" y="35" width="10" height="6" rx="1.5" fill={p.body} />
    </>
  ),
  candle: (p) => (
    <>
      <rect x="-30" y="45" width="120" height="50" fill={p.floor} />
      <ellipse cx="30" cy="47.5" rx="13" ry="2.4" fill={p.deep} opacity="0.16" />
      <path d="M30 12c3 4 3 7 0 9-3-2-3-5 0-9z" fill={p.accent} />
      <rect x="29.3" y="20" width="1.4" height="5" fill={p.deep} />
      <rect x="19" y="25" width="22" height="22" rx="3" fill={p.light} />
      <rect x="23" y="32" width="14" height="8" rx="1.5" fill={p.body} />
    </>
  ),
  headphones: (p) => (
    <>
      <rect x="-30" y="46" width="120" height="50" fill={p.floor} />
      <ellipse cx="30" cy="48.5" rx="17" ry="2.6" fill={p.deep} opacity="0.2" />
      <path d="M15 36V30a15 15 0 0130 0v6" fill="none" stroke={p.body} strokeWidth="3.2" strokeLinecap="round" />
      <rect x="10" y="31" width="10" height="17" rx="4.5" fill={p.deep} />
      <rect x="40" y="31" width="10" height="17" rx="4.5" fill={p.deep} />
      <rect x="12.5" y="35" width="5" height="9" rx="2.5" fill={p.accent} />
      <rect x="42.5" y="35" width="5" height="9" rx="2.5" fill={p.accent} />
    </>
  ),
};

export function StillLife({
  subject,
  palette = IMAGYN_PALETTE,
  className,
  title,
}: {
  subject: StillLifeSubject;
  palette?: StillLifePalette;
  className?: string;
  /** Omit for decoration. Pass a label where the drawing stands in for a product image. */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 60 60"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <rect x="-30" y="-30" width="120" height="120" fill={palette.ground} />
      {SUBJECTS[subject](palette)}
    </svg>
  );
}
