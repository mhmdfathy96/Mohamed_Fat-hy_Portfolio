"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Testimonial } from "@/types";
import TestimonialCard from "./TestimonialCard";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const AUTOPLAY_MS = 5000;

// useLayoutEffect warns during SSR; the height measurement below has to run
// before paint or the carousel visibly snaps from full height to one slide.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  /*
    The slides are stacked in one grid cell so the cross-fade has something to
    fade between, which used to mean the container was locked to the height of
    the longest quote: a 918-character testimonial held the row at 1545px while
    an 85-character one rendered 163px of text, so six of the eight slides sat
    in roughly 1,200px of blank space on a 844px-tall phone.

    So the container is measured against the *active* slide and tweened. This
    is the one place the site animates a layout property on purpose — the
    card-resize case — and it is why the slides are `items-start` rather than
    stretched: a stretched grid item reports the row height, not its own.
  */
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [height, setHeight] = useState<number | null>(null);
  const hasMeasured = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const el = slideRefs.current[currentIndex];
    if (!el) return;

    const measure = () => setHeight(el.getBoundingClientRect().height);
    measure();
    hasMeasured.current = true;

    // Re-measure on reflow: font swap, viewport resize, text wrapping change.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [currentIndex, testimonials.length]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Announced only when the visitor drives the carousel. Wiring this to every
  // tick would make a screen reader interrupt itself every five seconds.
  const [announcement, setAnnouncement] = useState("");

  const goTo = useCallback(
    (next: number, announce: boolean) => {
      const index = (next + testimonials.length) % testimonials.length;
      setCurrentIndex(index);
      if (announce) {
        setAnnouncement(
          `Testimonial ${index + 1} of ${testimonials.length}, ${testimonials[index].name}`,
        );
      }
    },
    [testimonials],
  );

  const autoplaying = isPlaying && !isHoverPaused && !prefersReducedMotion;

  useEffect(() => {
    if (!autoplaying) return;
    const timer = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % testimonials.length),
      AUTOPLAY_MS,
    );
    return () => clearInterval(timer);
  }, [autoplaying, testimonials.length]);

  if (!testimonials.length) return null;

  /*
    Visible by default, revealed on hover only where hovering exists. The old
    `opacity-0 group-hover:opacity-100` meant these controls were painted at
    zero opacity on every phone — and stayed at zero when a keyboard user
    tabbed onto them, so focus landed on a button nobody could see.
  */
  const arrowClasses =
    "absolute top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center " +
    "rounded-full bg-white/90 shadow-lg ring-1 ring-black/5 text-slate-700 hover:bg-white press " +
    "opacity-100 " +
    "[@media(hover:hover)]:opacity-0 " +
    "[@media(hover:hover)]:group-hover:opacity-100 " +
    "[@media(hover:hover)]:group-focus-within:opacity-100 " +
    "focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

  return (
    <div
      className="relative w-full group"
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
    >
      <div
        className="relative overflow-hidden transition-[height] duration-300 ease-[var(--ease-move)]"
        style={height !== null ? { height } : undefined}
      >
        <div className="grid grid-cols-1 items-start">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(node) => {
                slideRefs.current[index] = node;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonials.length}`}
              // The off slides stay in the DOM to keep the cross-fade, so they
              // have to be hidden from assistive tech explicitly — otherwise a
              // screen reader reads all eight stacked, and the contrast
              // checker grades faded-out text against white.
              aria-hidden={index !== currentIndex}
              inert={index !== currentIndex}
              // visibility rides along with the fade — it flips to visible at
              // the start of the transition and to hidden only at the end, so
              // the cross-fade looks the same while the off slides stop
              // counting as painted text (which is what the contrast checker
              // measures; aria-hidden alone does not exempt them).
              className={`col-start-1 row-start-1 w-full transition-[opacity,visibility] duration-500 ease-[var(--ease-enter)] flex items-center justify-center px-4 py-8 md:px-12 md:py-10 ${
                index === currentIndex
                  ? "opacity-100 visible z-10 relative"
                  : "opacity-0 invisible z-0 pointer-events-none"
              }`}
            >
              <div className="w-full max-w-none">
                <TestimonialCard testimonial={testimonial} isCarouselItem />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(currentIndex - 1, true)}
          className={`${arrowClasses} left-2 md:left-4`}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => goTo(currentIndex + 1, true)}
          className={`${arrowClasses} right-2 md:right-4`}
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/*
        Controls sit below the clipped viewport rather than floating inside it,
        so they stay put while the container height tweens.
      */}
      <div className="mt-2 flex items-center justify-center gap-1">
        {/*
          Pause was previously onMouseEnter only, which is no pause at all on a
          phone. Content that updates itself every five seconds needs a control
          anyone can reach (WCAG 2.2.2).
        */}
        <button
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-label={
            isPlaying ? "Pause testimonial rotation" : "Play testimonial rotation"
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          {isPlaying && !prefersReducedMotion ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        {/*
          The dot stays 10px; the button around it is 44px tall and shares the
          row width so eight of them still fit a 375px screen. That is a
          deliberate trade against the 44x44 ideal — at eight slides, square
          targets would need 352px of a 327px content row.
        */}
        <div className="flex flex-1 max-w-[18rem]">
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index, true)}
              className="flex-1 h-11 flex items-center justify-center press rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              aria-label={`Go to testimonial ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  currentIndex === index
                    ? "bg-slate-900"
                    : "bg-slate-300 hover:bg-slate-400"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
