"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/lib/motion";

// Marks an element once it has scrolled into view, and leaves the rest to CSS: children
// keyed off `[data-inview]` run their own transitions and animations (see home.css). One
// IntersectionObserver, fired once, no animation library — the same hook the rest of the site
// uses.
export function InView({
  as: Component = "div",
  className = "",
  threshold = 0.25,
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  threshold?: number;
  children: ReactNode;
  [key: string]: unknown;
}) {
  const { ref, inView } = useInView<HTMLElement>({ threshold });
  return (
    <Component ref={ref} className={className} data-inview={inView ? "" : undefined} {...rest}>
      {children}
    </Component>
  );
}
