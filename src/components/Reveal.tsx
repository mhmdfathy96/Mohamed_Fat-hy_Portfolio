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
  cascade = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Stagger offset in ms. Keep a group's total under ~300ms. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  /**
   * The container stays put and its `data-reveal-item` children enter one
   * after another instead (rule 1: one entrance per container, so it is the
   * children *or* the box, never both). Give each item `--item` = its index.
   */
  cascade?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver, the visitor asked for less motion, or a
    // headless browser (crawler, screenshot, link preview) that will never
    // scroll: show it and never animate. The CSS guard covers reduced motion
    // for the paint, this covers the observer we would otherwise leave running.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.webdriver ||
      /HeadlessChrome/.test(navigator.userAgent)
    ) {
      el.dataset.reveal = "instant";
      return;
    }

    // Already on screen (or scrolled past) when the page opened: the visitor
    // did not scroll to it, so it snaps in. Measured directly rather than
    // read off the observer's first callback, because the trigger margin
    // below would report a section sitting in the bottom third of the first
    // screen as "not yet reached" and leave it blank until a scroll.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.reveal = "instant";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.dataset.reveal = "shown";
          observer.disconnect();
          window.removeEventListener("scroll", onScroll);
          return;
        }
      },
      /*
        Trigger ported from the NovaMind site: "reached" means the element's
        top has climbed above the bottom 35% of the viewport, so the entrance
        plays where the eye actually is instead of on a sliver at the bottom
        edge. Threshold 0, never a ratio: a ratio is a share of the element,
        and a tall one (a long list on a phone) can never meet it.
      */
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    );

    observer.observe(el);

    /*
      Safety net. Anything that renders the page without ever scrolling it —
      a screenshot service, a link-preview bot, a crawler with a short
      viewport — would otherwise capture these sections still at opacity 0.
      Content is never allowed to stay invisible because an observer did not
      happen to fire. Cancelled by the visitor's first scroll (see onScroll),
      since anything that scrolls will trigger the observer itself.
    */
    const failsafe = window.setTimeout(() => {
      if (el.dataset.reveal === "pending") el.dataset.reveal = "instant";
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    }, 10000);

    /*
      Scroll fallbacks for the margin's blind spots. The last section of a
      short page can sit in the bottom third even with the page scrolled all
      the way down, so its top never "reaches" the line: once the visitor hits
      the bottom, anything on screen counts as reached.
    */
    const onScroll = () => {
      // A real visitor is scrolling, so the bot safety net above is not
      // needed — and left running it would snap every section below the fold
      // to "instant" for anyone who reads the hero for more than 10s.
      window.clearTimeout(failsafe);
      // Jumped clean past it (a fast fling, an anchor link): it was never on
      // screen to animate, so settle it rather than leave a blank above.
      if (el.getBoundingClientRect().bottom < 0) {
        el.dataset.reveal = "instant";
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom && el.getBoundingClientRect().top < window.innerHeight) {
        el.dataset.reveal = "shown";
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Tag
      // @ts-expect-error — one ref type across the small union of tags above.
      ref={ref}
      data-reveal="pending"
      data-reveal-mode={cascade ? "cascade" : undefined}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
