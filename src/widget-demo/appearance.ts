// Brand Studio's appearance model, as the storefront applies it.
//
// A faithful port of two files in the Imagyn Reviews app, kept in sync by hand:
//
//   app/services/appearance.shared.ts                        the token contract and defaults
//   extensions/imagyn-review-widgets/assets/imagyn-appearance.js   tokens -> --imagyn-* variables
//
// plus the shipped looks from appearance.themes.ts and appearance.presets.ts. Nothing here is
// invented for the website: the themes, the style presets, the ranges on each control and the
// arithmetic that turns them into CSS variables are the product's own. That is what lets a
// demonstration on this site say "this is what your storefront does" and mean it.
//
// The one difference is where the variables land. The storefront script writes them to :root;
// here resolveAppearanceVars() returns them as a plain object so each demonstration can scope
// them to its own container and several can sit on one page with different looks.

export interface AppearanceTokens {
  typography: { scale: number; letterSpacing: "tight" | "normal" };
  colors: {
    /** null = inherit the storefront's own text colour. */
    textColor: string | null;
    starColor: string;
    starEmptyColor: string;
    borderColor: string;
    surfaceColor: string;
  };
  spacing: { density: "compact" | "balanced" | "spacious" };
  /** px, 0-24. */
  corners: { radius: number };
  /** px, 0-2. */
  borders: { width: number };
  buttons: { style: "solid" | "outline" | "ghost" };
  reviewCards: { separator: "border" | "spacing" | "boxed" };
  cards: { shadowIntensity: "none" | "subtle" | "medium" };
}

export const DEFAULT_APPEARANCE: AppearanceTokens = {
  typography: { scale: 1, letterSpacing: "tight" },
  colors: {
    textColor: null,
    starColor: "#f5a623",
    starEmptyColor: "rgba(0, 0, 0, 0.15)",
    borderColor: "rgba(0, 0, 0, 0.08)",
    surfaceColor: "#ffffff",
  },
  spacing: { density: "balanced" },
  corners: { radius: 8 },
  borders: { width: 1 },
  buttons: { style: "solid" },
  reviewCards: { separator: "border" },
  cards: { shadowIntensity: "none" },
};

export type ThemeId = "amber" | "ink" | "midnight" | "forest" | "rose";

export interface AppearanceTheme {
  id: ThemeId;
  label: string;
  description: string;
  tokens: AppearanceTokens;
}

/** The five pre-built themes — complete looks, palette included (appearance.themes.ts). */
export const THEMES: AppearanceTheme[] = [
  {
    id: "amber",
    label: "Amber",
    description: "The familiar review look: warm gold stars on white, softly rounded.",
    tokens: {
      typography: { scale: 1, letterSpacing: "tight" },
      colors: {
        textColor: "#1a1a1a",
        starColor: "#f5a623",
        starEmptyColor: "rgba(0, 0, 0, 0.15)",
        borderColor: "rgba(0, 0, 0, 0.1)",
        surfaceColor: "#ffffff",
      },
      spacing: { density: "balanced" },
      corners: { radius: 10 },
      borders: { width: 1 },
      buttons: { style: "solid" },
      reviewCards: { separator: "border" },
      cards: { shadowIntensity: "none" },
    },
  },
  {
    id: "ink",
    label: "Ink",
    description: "Monochrome and typographic: no colour at all, just hierarchy.",
    tokens: {
      typography: { scale: 1, letterSpacing: "tight" },
      colors: {
        textColor: "#1a1a1a",
        starColor: "#1a1a1a",
        starEmptyColor: "rgba(0, 0, 0, 0.15)",
        borderColor: "rgba(0, 0, 0, 0.12)",
        surfaceColor: "#ffffff",
      },
      spacing: { density: "balanced" },
      corners: { radius: 4 },
      borders: { width: 1 },
      buttons: { style: "solid" },
      reviewCards: { separator: "border" },
      cards: { shadowIntensity: "none" },
    },
  },
  {
    id: "midnight",
    label: "Midnight",
    description: "A dark card with warm stars, for stores on a dark background.",
    tokens: {
      typography: { scale: 1, letterSpacing: "tight" },
      colors: {
        textColor: "#f4f4f5",
        starColor: "#f5b544",
        starEmptyColor: "rgba(255, 255, 255, 0.22)",
        borderColor: "rgba(255, 255, 255, 0.14)",
        surfaceColor: "#101014",
      },
      spacing: { density: "balanced" },
      corners: { radius: 12 },
      borders: { width: 1 },
      buttons: { style: "solid" },
      reviewCards: { separator: "boxed" },
      cards: { shadowIntensity: "none" },
    },
  },
  {
    id: "forest",
    label: "Forest",
    description: "Deep green on white: calm and natural, good for wellness and food.",
    tokens: {
      typography: { scale: 1, letterSpacing: "normal" },
      colors: {
        textColor: "#13251f",
        starColor: "#1f7a5a",
        starEmptyColor: "rgba(0, 0, 0, 0.15)",
        borderColor: "rgba(19, 37, 31, 0.12)",
        surfaceColor: "#ffffff",
      },
      spacing: { density: "spacious" },
      corners: { radius: 8 },
      borders: { width: 1 },
      buttons: { style: "outline" },
      reviewCards: { separator: "border" },
      cards: { shadowIntensity: "none" },
    },
  },
  {
    id: "rose",
    label: "Rose",
    description: "A warm boutique look: deep rose accents on a soft off-white.",
    tokens: {
      typography: { scale: 1.05, letterSpacing: "normal" },
      colors: {
        textColor: "#2a1119",
        starColor: "#c2185b",
        starEmptyColor: "rgba(0, 0, 0, 0.15)",
        borderColor: "rgba(42, 17, 25, 0.12)",
        surfaceColor: "#fffafb",
      },
      spacing: { density: "spacious" },
      corners: { radius: 14 },
      borders: { width: 1 },
      buttons: { style: "solid" },
      reviewCards: { separator: "boxed" },
      cards: { shadowIntensity: "subtle" },
    },
  },
];

export type StyleId = "minimal" | "modern" | "editorial" | "luxury";

export interface AppearanceStyle {
  id: StyleId;
  label: string;
  description: string;
  /** Structure only. A style never carries `colors`, so applying one keeps the palette. */
  tokens: Omit<AppearanceTokens, "colors">;
}

/** The four widget styles — shape and spacing only (appearance.presets.ts). */
export const STYLES: AppearanceStyle[] = [
  {
    id: "minimal",
    label: "Minimal",
    description: "Ornamentation removed. Whitespace alone does the separating.",
    tokens: {
      typography: { scale: 0.97, letterSpacing: "normal" },
      spacing: { density: "spacious" },
      corners: { radius: 4 },
      borders: { width: 0 },
      buttons: { style: "ghost" },
      reviewCards: { separator: "spacing" },
      cards: { shadowIntensity: "none" },
    },
  },
  {
    id: "modern",
    label: "Modern",
    description: "Bold type, boxed cards, a confident touch of elevation.",
    tokens: {
      typography: { scale: 1.05, letterSpacing: "tight" },
      spacing: { density: "balanced" },
      corners: { radius: 14 },
      borders: { width: 1 },
      buttons: { style: "solid" },
      reviewCards: { separator: "boxed" },
      cards: { shadowIntensity: "subtle" },
    },
  },
  {
    id: "editorial",
    label: "Editorial",
    description: "Magazine-inspired, generous whitespace, hairline dividers.",
    tokens: {
      typography: { scale: 1, letterSpacing: "tight" },
      spacing: { density: "balanced" },
      corners: { radius: 8 },
      borders: { width: 1 },
      buttons: { style: "solid" },
      reviewCards: { separator: "border" },
      cards: { shadowIntensity: "none" },
    },
  },
  {
    id: "luxury",
    label: "Luxury",
    description: "Spacious, refined, quietly boxed with outline buttons.",
    tokens: {
      typography: { scale: 1.05, letterSpacing: "normal" },
      spacing: { density: "spacious" },
      corners: { radius: 6 },
      borders: { width: 1 },
      buttons: { style: "outline" },
      reviewCards: { separator: "boxed" },
      cards: { shadowIntensity: "medium" },
    },
  },
];

export const getTheme = (id: ThemeId): AppearanceTheme => THEMES.find((theme) => theme.id === id) ?? THEMES[0];

/** Applies a style's structure on top of the current tokens, keeping the palette. */
export function applyStyle(tokens: AppearanceTokens, style: AppearanceStyle): AppearanceTokens {
  return { ...style.tokens, colors: tokens.colors };
}

// ---------------------------------------------------------------------------- resolver
// Mirrors imagyn-appearance.js line for line. If a number changes there, it changes here.

const BASE_FONT_SIZE = { xs: 12, sm: 13, base: 15, md: 17, lg: 20, xl: 26, "2xl": 34 };
const BASE_SPACE_EM = { "3xs": 0.2, "2xs": 0.3, xs: 0.4, sm: 0.6, md: 1, lg: 1.5, xl: 2.5 };
const BASE_SPACE_PX = { xs: 8, sm: 12, md: 16, lg: 24, xl: 40 };
const DENSITY_MULTIPLIER = { compact: 0.75, balanced: 1, spacious: 1.35 };
const CARD_SHADOW = {
  none: "none",
  subtle: "0 1px 2px rgba(0, 0, 0, 0.05)",
  medium: "0 2px 8px rgba(0, 0, 0, 0.06)",
};
const BUTTON_STYLE = {
  solid: { background: "#111111", color: "var(--imagyn-color-surface, #ffffff)", borderColor: "transparent" },
  outline: {
    background: "transparent",
    color: "var(--imagyn-color-text, #111111)",
    borderColor: "var(--imagyn-color-text, #111111)",
  },
  ghost: { background: "transparent", color: "var(--imagyn-color-text, #111111)", borderColor: "transparent" },
};

export type CssVars = Record<`--${string}`, string>;

export function resolveAppearanceVars(tokens: AppearanceTokens): CssVars {
  const vars: CssVars = {};

  for (const [key, size] of Object.entries(BASE_FONT_SIZE)) {
    vars[`--imagyn-font-size-${key}`] = `${Math.round(size * tokens.typography.scale)}px`;
  }
  vars["--imagyn-letter-spacing-tight"] = tokens.typography.letterSpacing === "normal" ? "0.02em" : "0.01em";

  vars["--imagyn-color-star"] = tokens.colors.starColor;
  vars["--imagyn-color-star-empty"] = tokens.colors.starEmptyColor;
  vars["--imagyn-color-border"] = tokens.colors.borderColor;
  vars["--imagyn-color-surface"] = tokens.colors.surfaceColor;
  if (tokens.colors.textColor) vars["--imagyn-color-text"] = tokens.colors.textColor;

  const multiplier = DENSITY_MULTIPLIER[tokens.spacing.density];
  for (const [key, value] of Object.entries(BASE_SPACE_EM)) {
    vars[`--imagyn-space-${key}`] = `${(value * multiplier).toFixed(2)}em`;
  }
  for (const [key, value] of Object.entries(BASE_SPACE_PX)) {
    vars[`--imagyn-space-px-${key}`] = `${Math.round(value * multiplier)}px`;
  }

  vars["--imagyn-radius-sm"] = `${Math.round(tokens.corners.radius * 0.5)}px`;
  vars["--imagyn-radius-md"] = `${Math.round(tokens.corners.radius)}px`;
  vars["--imagyn-radius-lg"] = `${Math.round(tokens.corners.radius * 1.5)}px`;

  vars["--imagyn-border-width"] = `${tokens.borders.width}px`;

  if (tokens.reviewCards.separator === "boxed") {
    vars["--imagyn-review-card-border-width"] = `${tokens.borders.width}px`;
    vars["--imagyn-review-card-padding"] = "var(--imagyn-space-px-lg, 24px)";
    vars["--imagyn-review-card-background"] = "var(--imagyn-color-surface, #ffffff)";
    vars["--imagyn-review-card-radius"] = "var(--imagyn-radius-md, 8px)";
    vars["--imagyn-review-card-shadow"] = CARD_SHADOW[tokens.cards.shadowIntensity];
  } else {
    vars["--imagyn-review-card-border-width"] =
      `${tokens.reviewCards.separator === "spacing" ? "0" : tokens.borders.width}px 0px 0px 0px`;
    vars["--imagyn-review-card-padding"] = "var(--imagyn-space-px-xl, 40px) 0 0";
    vars["--imagyn-review-card-background"] = "transparent";
    vars["--imagyn-review-card-radius"] = "0px";
    vars["--imagyn-review-card-shadow"] = "none";
  }

  const button = BUTTON_STYLE[tokens.buttons.style];
  vars["--imagyn-btn-background"] = button.background;
  vars["--imagyn-btn-color"] = button.color;
  vars["--imagyn-btn-border-color"] = button.borderColor;

  return vars;
}

// ---------------------------------------------------------------------------- legibility
// The same guard Brand Studio runs before it lets a merchant save (checkStarLegibility in
// appearance.shared.ts): a filled star must clear 3:1 against the surface it sits on.

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(hex: string): number | null {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return null;
  const int = parseInt(match[1], 16);
  return 0.2126 * channel((int >> 16) & 255) + 0.7152 * channel((int >> 8) & 255) + 0.0722 * channel(int & 255);
}

export function contrastRatio(hexA: string, hexB: string): number | null {
  const a = luminance(hexA);
  const b = luminance(hexB);
  if (a === null || b === null) return null;
  const [light, dark] = a > b ? [a, b] : [b, a];
  return (light + 0.05) / (dark + 0.05);
}

export const MIN_STAR_CONTRAST = 3;
