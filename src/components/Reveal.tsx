"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll entrance: 12px up + fade, on the site's enter curve.
 *
 * Two rules this component exists to enforce, because both are easy to get
 * wrong once and then copy everywhere:
 *
 * 1. One entrance per container. Reveal the section header as a unit and the
 *    cards as their own units — never the section *and* its children, which
 *    reads as two competing animations.
 * 2. Nothing animates on mount. Anything already on screen when the page
 *    loads is marked `instant`, because the visitor did not scroll to it.
 *
 * Styles live in globals.css under "Scroll reveal" so the hidden state can be
 * scoped to `.js` and the reduced-motion guard can override it in one place.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Stagger offset in ms. Keep a group's total under ~300ms. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver, or the visitor asked for less motion: show it
    // and never animate. The CSS guard covers the same case for the paint,
    // this covers the observer we would otherwise leave running.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.dataset.reveal = "instant";
      return;
    }

    // The observer's first callback fires right after observe() and tells us
    // whether the element was already on screen at load.
    let isFirstCallback = true;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.dataset.reveal = isFirstCallback ? "instant" : "shown";
          observer.disconnect();
          return;
        }
        isFirstCallback = false;
      },
      // Start the entrance slightly before the element reaches the fold, so it
      // has finished by the time it is properly in view.
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    observer.observe(el);

    /*
      Safety net. Anything that renders the page without ever scrolling it —
      a screenshot service, a link-preview bot, a crawler with a short
      viewport — would otherwise capture these sections still at opacity 0.
      Content is never allowed to stay invisible because an observer did not
      happen to fire. Long enough that a real visitor reading the hero still
      gets the entrance when they scroll down to it.
    */
    const failsafe = window.setTimeout(() => {
      if (el.dataset.reveal === "pending") el.dataset.reveal = "instant";
      observer.disconnect();
    }, 10000);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, []);

  return (
    <Tag
      // @ts-expect-error — one ref type across the small union of tags above.
      ref={ref}
      data-reveal="pending"
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
