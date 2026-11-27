"use client";

import { useId, useState } from "react";
import { THEMES, getTheme, type AppearanceTokens, type ThemeId } from "./appearance";
import { STOREFRONTS, getStorefront, type DemoStorefront } from "./storefronts";
import { WidgetScene, type WidgetSlug } from "./WidgetScene";
import { useMediaQuery } from "@/lib/motion";
import "./widget-lab.css";

// A widget's own demonstration: one widget, in context, with the three choices that change
// how it reads — which kind of store, which of Brand Studio's five themes, and desktop or
// phone. The full set of Brand Studio controls lives in the homepage playground; this is the
// short version, beside the explanation of one widget.

export function WidgetLab({
  slug,
  initialStore = "home",
  label,
}: {
  slug: WidgetSlug;
  initialStore?: DemoStorefront["id"];
  /** Accessible name for the preview region. */
  label: string;
}) {
  const baseId = useId();
  const [storeId, setStoreId] = useState<DemoStorefront["id"]>(initialStore);
  const store = getStorefront(storeId);
  const [theme, setTheme] = useState<ThemeId>(store.theme);
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const tokens: AppearanceTokens = getTheme(theme).tokens;
  // A phone screen is already phone-sized: the desktop layout has nowhere to go there, so the
  // scene uses its phone layout and the toggle is hidden (widget-lab.css).
  const narrow = useMediaQuery("(max-width: 639px)");
  const compact = device === "phone" || narrow;

  return (
    <div className="wl">
      <div className="wl-bar">
        <fieldset className="wl-group">
          <legend className="sr-only">Sample store</legend>
          {STOREFRONTS.map((item) => (
            <label key={item.id} className="wl-chip" data-selected={item.id === storeId ? "" : undefined}>
              <input
                type="radio"
                className="sr-only"
                name={`${baseId}-store`}
                checked={item.id === storeId}
                onChange={() => {
                  setStoreId(item.id);
                  setTheme(item.theme);
                }}
              />
              {item.industry.split(" and ")[0]}
            </label>
          ))}
        </fieldset>
        <div className="wl-right">
          <fieldset className="wl-group">
            <legend className="sr-only">Brand Studio theme</legend>
            {THEMES.map((item) => (
              <label key={item.id} className="wl-swatch" data-selected={item.id === theme ? "" : undefined} title={`${item.label}: ${item.description}`}>
                <input type="radio" className="sr-only" name={`${baseId}-theme`} checked={item.id === theme} onChange={() => setTheme(item.id)} />
                <span className="wl-swatch-dot" style={{ background: item.tokens.colors.surfaceColor }}>
                  <i style={{ background: item.tokens.colors.starColor }} />
                </span>
                <span className="sr-only">{item.label}</span>
              </label>
            ))}
          </fieldset>
          <div className="wl-device" role="group" aria-label="Preview size">
            {(["desktop", "phone"] as const).map((value) => (
              <button key={value} type="button" aria-pressed={device === value} onClick={() => setDevice(value)}>
                {value === "desktop" ? "Desktop" : "Phone"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wl-canvas" data-device={narrow ? "desktop" : device}>
        {/* The frame is transformed so it becomes the containing block for anything the widget
            positions as `fixed` (the floating tab and drawer), keeping them inside the demo. */}
        <div className="wl-frame" role="region" aria-label={label} tabIndex={0}>
          <WidgetScene slug={slug} store={store} tokens={tokens} compact={compact} />
        </div>
      </div>

      <p className="wl-note">
        {`${store.store} is a sample store with sample reviews, shown in the ${getTheme(theme).label} theme. Painted by the storefront’s own stylesheets.`}
      </p>
    </div>
  );
}
