"use client";

import { useId, useState } from "react";
import { Container } from "@/components/Container";
import {
  MIN_STAR_CONTRAST,
  STYLES,
  THEMES,
  applyStyle,
  contrastRatio,
  getTheme,
  type AppearanceTokens,
  type StyleId,
  type ThemeId,
} from "@/widget-demo/appearance";
import { StorefrontPreview } from "@/widget-demo/StorefrontPreview";
import { STOREFRONTS, getStorefront, type DemoStorefront } from "@/widget-demo/storefronts";
import { useMediaQuery } from "@/lib/motion";
import { ArrowLink, DemoNote, ProLabel, SectionIntro } from "./parts";

// The widget playground: Brand Studio, on the website.
//
// Every control here is a control the product really has, with the product's real ranges —
// the five themes, the four widget styles, the star colour, the corner radius (0 to 24px), the
// text size (90 to 115%) and how reviews in a list are separated. Each one changes the same
// AppearanceTokens object Brand Studio saves, which is resolved to the same --imagyn-*
// variables the storefront script writes (widget-demo/appearance.ts), and the preview is
// painted by the storefront's own stylesheets. So what moves here is what would move on a
// store.
//
// Controls the product does not have are not offered. There is no "hide photos" switch, for
// instance, because reviews-widget has no such setting.

const STAR_SWATCHES = ["#f5a623", "#1a1a1a", "#1f7a5a", "#c2185b", "#2f5bd3"];

type Device = "desktop" | "phone";

function themeSwatch(id: ThemeId): { star: string; surface: string } {
  const { colors } = getTheme(id).tokens;
  return { star: colors.starColor, surface: colors.surfaceColor };
}

export function Playground({ index = "03" }: { index?: string }) {
  const baseId = useId();
  const [storeId, setStoreId] = useState<DemoStorefront["id"]>("beauty");
  const store = getStorefront(storeId);
  const [tokens, setTokens] = useState<AppearanceTokens>(() => getTheme(getStorefront("beauty").theme).tokens);
  const [theme, setTheme] = useState<ThemeId | null>(getStorefront("beauty").theme);
  const [style, setStyle] = useState<StyleId | null>(null);
  const [device, setDevice] = useState<Device>("desktop");
  // On a phone the preview IS phone-sized, so the desktop layout has nowhere to go: the
  // toggle is hidden (see .pg-device in home.css) and the phone layout is used.
  const narrow = useMediaQuery("(max-width: 639px)");
  const compact = device === "phone" || narrow;

  const patch = (next: Partial<AppearanceTokens>) => {
    setTokens((current) => ({ ...current, ...next }));
    setStyle(null);
  };

  const chooseStore = (id: DemoStorefront["id"]) => {
    const next = getStorefront(id);
    setStoreId(id);
    setTokens(getTheme(next.theme).tokens);
    setTheme(next.theme);
    setStyle(null);
  };

  const chooseTheme = (id: ThemeId) => {
    setTokens(getTheme(id).tokens);
    setTheme(id);
    setStyle(null);
  };

  const chooseStyle = (id: StyleId) => {
    const definition = STYLES.find((item) => item.id === id);
    if (!definition) return;
    setTokens((current) => applyStyle(current, definition));
    setStyle(id);
  };

  const setStar = (value: string) => {
    setTokens((current) => ({ ...current, colors: { ...current.colors, starColor: value } }));
    setTheme(null);
  };

  // Brand Studio's own guard: a filled star has to clear 3:1 on the surface it sits on.
  const starContrast = contrastRatio(tokens.colors.starColor, tokens.colors.surfaceColor);
  const starLegible = starContrast === null || starContrast >= MIN_STAR_CONTRAST;

  return (
    <section id="playground" className="scroll-mt-20 border-t border-border bg-surface py-[var(--section-y)]" aria-labelledby={`${baseId}-title`}>
      <Container>
        <SectionIntro
          index={index}
          label="Widget playground"
          id={`${baseId}-title`}
          title={
            <>
              This is Brand Studio. <span className="text-muted-foreground">Go on, change something.</span>
            </>
          }
        >
          Pick a kind of store, then restyle its review widgets. Every control below exists in the app, and
          the preview is painted by the same stylesheets your storefront would load.
        </SectionIntro>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
          {/* ------------------------------------------------------------ controls */}
          <form
            className="pg-controls"
            aria-label="Widget appearance"
            onSubmit={(event) => event.preventDefault()}
          >
            <fieldset className="pg-group">
              <legend className="pg-legend">Storefront</legend>
              <div className="grid gap-1.5">
                {STOREFRONTS.map((item) => (
                  <label key={item.id} className="pg-row" data-selected={item.id === storeId ? "" : undefined}>
                    <input
                      type="radio"
                      name={`${baseId}-store`}
                      className="sr-only"
                      checked={item.id === storeId}
                      onChange={() => chooseStore(item.id)}
                    />
                    <span className="pg-row-swatch" style={{ background: item.page.background, borderColor: item.page.rule }}>
                      <i style={{ background: item.page.buttonBg }} />
                    </span>
                    <span className="min-w-0 flex-1 truncate">{item.industry}</span>
                    <span className="font-mono text-[11px] text-muted-foreground">{item.store}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="pg-group">
              <legend className="pg-legend">
                Theme <span className="pg-hint">Colours, corners, spacing and buttons together</span>
              </legend>
              <div className="grid grid-cols-5 gap-1.5">
                {THEMES.map((item) => {
                  const swatch = themeSwatch(item.id);
                  return (
                    <label key={item.id} className="pg-theme" data-selected={item.id === theme ? "" : undefined} title={item.description}>
                      <input
                        type="radio"
                        name={`${baseId}-theme`}
                        className="sr-only"
                        checked={item.id === theme}
                        onChange={() => chooseTheme(item.id)}
                      />
                      <span className="pg-theme-swatch" style={{ background: swatch.surface }}>
                        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                          <path
                            d="M12 2.75l2.84 5.75 6.36.92-4.6 4.48 1.09 6.34L12 17.46l-5.69 3.18 1.09-6.34-4.6-4.48 6.36-.92L12 2.75z"
                            fill={swatch.star}
                          />
                        </svg>
                      </span>
                      <span className="text-[12px]">{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="pg-group">
              <legend className="pg-legend">
                Widget style <span className="pg-hint">Shape and spacing only. Your colours stay.</span>
              </legend>
              <div className="grid grid-cols-2 gap-1.5">
                {STYLES.map((item) => (
                  <label key={item.id} className="pg-chip" data-selected={item.id === style ? "" : undefined} title={item.description}>
                    <input
                      type="radio"
                      name={`${baseId}-style`}
                      className="sr-only"
                      checked={item.id === style}
                      onChange={() => chooseStyle(item.id)}
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="pg-group">
              <p className="pg-legend">Star colour</p>
              <div className="flex flex-wrap items-center gap-2">
                {STAR_SWATCHES.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className="pg-dot"
                    style={{ background: color }}
                    aria-label={`Star colour ${color}`}
                    aria-pressed={tokens.colors.starColor.toLowerCase() === color}
                    onClick={() => setStar(color)}
                  />
                ))}
                <label className="pg-color">
                  <span className="sr-only">Custom star colour</span>
                  <input
                    type="color"
                    value={/^#[0-9a-f]{6}$/i.test(tokens.colors.starColor) ? tokens.colors.starColor : "#f5a623"}
                    onChange={(event) => setStar(event.target.value)}
                  />
                  <span className="font-mono text-[11.5px] uppercase text-muted-foreground">{tokens.colors.starColor}</span>
                </label>
              </div>
              <p className="pg-warning" role="status" hidden={starLegible}>
                {starContrast ? `${starContrast.toFixed(1)}:1 against this card. ` : ""}Brand Studio would ask you to pick a
                darker star before saving, so a rating stays readable.
              </p>
            </div>

            <div className="pg-group">
              <label className="pg-slider">
                <span className="pg-legend">
                  Corner radius <output className="pg-value tabular">{tokens.corners.radius}px</output>
                </span>
                <input
                  type="range"
                  min={0}
                  max={24}
                  step={1}
                  value={tokens.corners.radius}
                  onChange={(event) => patch({ corners: { radius: Number(event.target.value) } })}
                />
              </label>
              <label className="pg-slider mt-4">
                <span className="pg-legend">
                  Text size <output className="pg-value tabular">{Math.round(tokens.typography.scale * 100)}%</output>
                </span>
                <input
                  type="range"
                  min={90}
                  max={115}
                  step={1}
                  value={Math.round(tokens.typography.scale * 100)}
                  onChange={(event) =>
                    patch({ typography: { ...tokens.typography, scale: Number(event.target.value) / 100 } })
                  }
                />
              </label>
            </div>

            <fieldset className="pg-group">
              <legend className="pg-legend">Reviews in a list</legend>
              <div className="pg-segment">
                {(
                  [
                    ["border", "A thin line"],
                    ["spacing", "Space only"],
                    ["boxed", "Boxed cards"],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} data-selected={tokens.reviewCards.separator === value ? "" : undefined}>
                    <input
                      type="radio"
                      name={`${baseId}-separator`}
                      className="sr-only"
                      checked={tokens.reviewCards.separator === value}
                      onChange={() => patch({ reviewCards: { separator: value } })}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex items-center justify-between gap-3 px-1 pt-1">
              <p className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
                Brand Studio is part of <ProLabel />
              </p>
              <button type="button" className="pg-reset" onClick={() => chooseStore(storeId)}>
                Reset
              </button>
            </div>
          </form>

          {/* ------------------------------------------------------------- preview */}
          <div className="pg-preview">
            <div className="pg-preview-bar">
              <span className="pg-browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="pg-url">{store.domain}/products/{store.product.name.toLowerCase().replace(/\s+/g, "-")}</span>
              <div className="pg-device" role="group" aria-label="Preview size">
                {(["desktop", "phone"] as const).map((value) => (
                  <button key={value} type="button" aria-pressed={device === value} onClick={() => setDevice(value)}>
                    {value === "desktop" ? "Desktop" : "Phone"}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="pg-canvas"
              data-device={narrow ? "desktop" : device}
              role="region"
              aria-label={`${store.store} product page, with the review widgets`}
              tabIndex={0}
            >
              <div className="pg-page" aria-live="off">
                <StorefrontPreview store={store} tokens={tokens} compact={compact} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 lg:pl-[364px]">
          <DemoNote>
            {store.store} is a sample store with sample reviews. Fonts follow your theme on a real storefront; here they
            follow this site.
          </DemoNote>
          <ArrowLink href="/brand-studio">How Brand Studio works</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
