"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { NAV_MENUS, PRICING_LINK, siteConfig, type NavItem, type NavMenu } from "@/lib/constants";

// The site header: four disclosure menus and Pricing.
//
// Each menu is the WAI-ARIA "disclosure navigation" pattern rather than a `role="menu"`
// widget: the trigger is a real <button aria-expanded aria-controls>, the panel holds ordinary
// links, and Tab moves through them in document order. That is what a site navigation should
// be — `role="menu"` promises application-menu arrow-key behaviour that links do not have.
//
// One panel is open at a time. It opens on click, and on hover after a short intent delay so
// a cursor passing over the bar on its way somewhere else does not flash four panels open.
// Escape closes it and returns focus to its trigger; focus leaving the header closes it too.
// Each panel follows its trigger in the DOM, so keyboard order is trigger, then its links.

const OPEN_DELAY_MS = 90;
const CLOSE_DELAY_MS = 160;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="9"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? "-rotate-180" : ""}`}
    >
      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className={className}>
      <path d="M2.5 7h9m0 0L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlanBadge() {
  return (
    <span className="rounded-[5px] border border-brand-border bg-brand-soft px-1.5 py-px font-mono text-[10.5px] font-medium leading-[1.5] text-brand-strong">
      Pro
    </span>
  );
}

function MenuLink({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="group -mx-3 flex flex-col gap-0.5 rounded-[10px] px-3 py-2.5 transition-colors duration-150 hover:bg-surface-muted"
    >
      <span className="flex items-center gap-2 text-[14.5px] font-medium leading-snug text-foreground">
        {item.label}
        {item.badge ? <PlanBadge /> : null}
      </span>
      {item.description ? (
        <span className="text-[13px] leading-snug text-muted-foreground">{item.description}</span>
      ) : null}
    </Link>
  );
}

function MegaPanel({ menu, id, onNavigate }: { menu: NavMenu; id: string; onNavigate: () => void }) {
  return (
    <div id={id} className="grid grid-cols-1 gap-x-10 gap-y-8 p-8 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,0.95fr)]">
      {menu.columns.map((column) => (
        <div key={column.label} className={menu.feature ? "" : "last:lg:col-span-2"}>
          <p className="font-mono text-[12px] text-muted-foreground">{column.label}</p>
          <ul className="mt-3 flex flex-col">
            {column.items.map((item) => (
              <li key={item.href + item.label}>
                <MenuLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      {menu.feature ? (
        <Link
          href={menu.feature.href}
          onClick={onNavigate}
          className="focus-on-forest group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[14px] bg-forest p-6 text-white"
        >
          {/* The one glow in the panel: lit from within, the way the app's forest artwork is. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-art-teal opacity-70 blur-3xl transition-transform duration-700 ease-out group-hover:scale-125 motion-reduce:transition-none"
          />
          <span className="relative font-mono text-[12px] text-art-mint/80">{menu.feature.eyebrow}</span>
          <span className="relative mt-8 flex flex-col gap-2">
            <span className="text-[19px] font-medium leading-[1.2] tracking-[-0.02em] text-balance">
              {menu.feature.title}
            </span>
            <span className="text-[13.5px] leading-snug text-sage">{menu.feature.description}</span>
            <span className="mt-3 inline-flex items-center gap-2 text-[13.5px] font-medium text-art-mint">
              {menu.feature.cta}
              <Arrow className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          </span>
        </Link>
      ) : null}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const scheduleOpen = (id: string) => {
    clearTimer();
    // Already showing a panel: switch immediately, so sweeping along the bar feels direct.
    if (openId) {
      setOpenId(id);
      return;
    }
    timer.current = setTimeout(() => setOpenId(id), OPEN_DELAY_MS);
  };

  const scheduleClose = () => {
    clearTimer();
    timer.current = setTimeout(() => setOpenId(null), CLOSE_DELAY_MS);
  };

  // Every link in a panel or the sheet calls this as it is followed, so a navigation always
  // leaves the header closed.
  const closeAll = useCallback(() => {
    clearTimer();
    setOpenId(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (openId) {
        const trigger = triggerRefs.current[openId];
        setOpenId(null);
        trigger?.focus();
      }
      if (mobileOpen) setMobileOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpenId(null);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openId, mobileOpen]);

  // The mobile sheet covers the page, so the page behind it must not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const isCurrent = (menu: NavMenu) =>
    menu.columns.some((column) => column.items.some((item) => item.href === pathname)) || menu.href === pathname;

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenId(null);
      }}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled || openId || mobileOpen
          ? "border-border bg-background/90 backdrop-blur-md"
          : "border-transparent bg-background"
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block" onMouseLeave={scheduleClose}>
            <ul className="flex items-center gap-1">
              {NAV_MENUS.slice(0, 3).map((menu) => (
                <li key={menu.id}>
                  <MenuTrigger
                    menu={menu}
                    open={openId === menu.id}
                    current={isCurrent(menu)}
                    controls={`${baseId}-${menu.id}`}
                    buttonRef={(node) => {
                      triggerRefs.current[menu.id] = node;
                    }}
                    onToggle={() => {
                      clearTimer();
                      setOpenId((value) => (value === menu.id ? null : menu.id));
                    }}
                    onHover={() => scheduleOpen(menu.id)}
                    onPanelEnter={clearTimer}
                    onNavigate={closeAll}
                  />
                </li>
              ))}
              <li>
                <Link
                  href={PRICING_LINK.href}
                  onMouseEnter={scheduleClose}
                  aria-current={pathname === PRICING_LINK.href ? "page" : undefined}
                  className={`flex h-9 items-center rounded-[8px] px-3 text-[14.5px] font-medium transition-colors duration-150 hover:text-foreground ${
                    pathname === PRICING_LINK.href ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {PRICING_LINK.label}
                </Link>
              </li>
              {NAV_MENUS.slice(3).map((menu) => (
                <li key={menu.id}>
                  <MenuTrigger
                    menu={menu}
                    open={openId === menu.id}
                    current={isCurrent(menu)}
                    controls={`${baseId}-${menu.id}`}
                    buttonRef={(node) => {
                      triggerRefs.current[menu.id] = node;
                    }}
                    onToggle={() => {
                      clearTimer();
                      setOpenId((value) => (value === menu.id ? null : menu.id));
                    }}
                    onHover={() => scheduleOpen(menu.id)}
                    onPanelEnter={clearTimer}
                    onNavigate={closeAll}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href={siteConfig.appUrl} variant="ghost" size="md" className="px-3">
            Log in
          </Button>
          <Button href={siteConfig.appStoreUrl} variant="primary" size="md">
            Install on Shopify
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls={`${baseId}-mobile`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-[10px] lg:hidden"
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 block h-[1.5px] w-full bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none ${
                mobileOpen ? "top-[6px] rotate-45" : "top-[2px]"
              }`}
            />
            <span
              className={`absolute left-0 block h-[1.5px] w-full bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none ${
                mobileOpen ? "top-[6px] -rotate-45" : "top-[10px]"
              }`}
            />
          </span>
        </button>
      </Container>

      {/* Mobile sheet. Absolutely positioned under the bar rather than `fixed`: the header's
          backdrop-filter makes it the containing block for fixed descendants, so a fixed
          sheet would be sized to the 68px bar instead of the viewport. */}
      <div
        id={`${baseId}-mobile`}
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-69px)] overflow-y-auto overscroll-contain bg-background lg:hidden"
      >
        <Container className="flex min-h-full flex-col pb-8 pt-2">
          <nav aria-label="Main">
            <ul className="flex flex-col">
              {NAV_MENUS.map((menu) => {
                const expanded = mobileSection === menu.id;
                return (
                  <li key={menu.id} className="border-b border-border">
                    <button
                      type="button"
                      onClick={() => setMobileSection(expanded ? null : menu.id)}
                      aria-expanded={expanded}
                      aria-controls={`${baseId}-m-${menu.id}`}
                      className="flex w-full items-center justify-between py-4 text-left text-[19px] font-medium tracking-[-0.015em] text-foreground"
                    >
                      {menu.label}
                      <Chevron open={expanded} />
                    </button>
                    <div id={`${baseId}-m-${menu.id}`} hidden={!expanded} className="pb-5">
                      {menu.columns.map((column) => (
                        <div key={column.label} className="mt-3 first:mt-0">
                          <p className="font-mono text-[12px] text-muted-foreground">{column.label}</p>
                          <ul className="mt-1 flex flex-col">
                            {column.items.map((item) => (
                              <li key={item.href + item.label}>
                                <Link
                                  href={item.href}
                                  onClick={closeAll}
                                  className="flex items-center gap-2 py-2.5 text-[15.5px] text-foreground"
                                >
                                  {item.label}
                                  {item.badge ? <PlanBadge /> : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </li>
                );
              })}
              <li className="border-b border-border">
                <Link
                  href={PRICING_LINK.href}
                  onClick={closeAll}
                  className="flex py-4 text-[19px] font-medium tracking-[-0.015em] text-foreground"
                >
                  {PRICING_LINK.label}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-2.5 pt-8">
            <Button href={siteConfig.appStoreUrl} variant="primary" size="lg">
              Install on Shopify
            </Button>
            <Button href={siteConfig.appUrl} variant="secondary" size="lg">
              Log in
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}

function MenuTrigger({
  menu,
  open,
  current,
  controls,
  buttonRef,
  onToggle,
  onHover,
  onPanelEnter,
  onNavigate,
}: {
  menu: NavMenu;
  open: boolean;
  current: boolean;
  controls: string;
  buttonRef: (node: HTMLButtonElement | null) => void;
  onToggle: () => void;
  onHover: () => void;
  onPanelEnter: () => void;
  onNavigate: () => void;
}) {
  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={controls}
        onClick={onToggle}
        onMouseEnter={onHover}
        className={`flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[14.5px] font-medium transition-colors duration-150 hover:text-foreground ${
          open ? "bg-surface-muted text-foreground" : current ? "text-foreground" : "text-muted-foreground"
        }`}
      >
        {menu.label}
        <Chevron open={open} />
      </button>

      {/* The panel sits directly after its trigger in the document, so Tab moves from the
          trigger into the panel's links and out to the next trigger, with no focus management
          to get wrong. It is positioned against the header (the nearest positioned ancestor),
          which is what lets it span the full container while living inside one list item. */}
      <div className="absolute inset-x-0 top-full" hidden={!open} onMouseEnter={onPanelEnter}>
        <Container>
          <div className="menu-panel mt-2 overflow-hidden rounded-[18px] border border-border bg-surface shadow-elevated">
            <MegaPanel menu={menu} id={controls} onNavigate={onNavigate} />
          </div>
        </Container>
      </div>
    </>
  );
}
