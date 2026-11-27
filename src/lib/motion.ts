"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// One IntersectionObserver-based hook covers every "reveal on scroll" and "start
// animating once visible" need on this site — no animation library required for that.
// Fires once and disconnects; a marketing page doesn't need re-triggering on scroll-back.
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, ...options },
    );

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

// Respected everywhere motion is JS-driven (counters, staged reveals). CSS-driven motion
// additionally has its own `@media (prefers-reduced-motion: reduce)` rules in globals.css.
// useSyncExternalStore (rather than an effect + setState) reads the live browser value on
// the client while giving React a safe, mismatch-free `false` for the server-rendered pass.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

// Whether a media query currently matches. Server-rendered and first-paint value is `false`,
// so anything keyed off it must be correct at `false` and merely better once it flips.
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (callback) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", callback);
      return () => list.removeEventListener("change", callback);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
