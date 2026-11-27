"use client";

import profile from "@/data/profile.json";
import Link from "next/link";
import Image from "next/image";
import { trackButtonClick } from "@/lib/analytics";

/*
  The portrait was already on the site — declared as the Person schema image in
  structuredData.ts, so Google and any AI assistant answering "who is this"
  had a face while a human visitor never did.

  headshot-352.webp is a top-anchored square crop of headshot.jpg. Two reasons
  it is a separate file rather than CSS over the original: the source carries a
  sparkle watermark at roughly y=1104, which the y=0..899 crop excludes, and
  `output: "export"` forces images.unoptimized, so next/image serves whatever
  it is given — the full 187KB portrait would have been downloaded to paint a
  56px circle. The derivative is 7KB. headshot.jpg stays untouched because
  structuredData.ts still points Google at it for the Person rich result.

  Two instances by breakpoint rather than one that moves: on desktop it anchors
  the empty right column, on mobile it sits beside the name where it costs
  almost no vertical space. Only one is ever rendered — the other is
  `display: none`, so it is out of the accessibility tree and the name is not
  announced twice. Same URL, so it is one network request either way.
*/
function Portrait({
  className,
  style,
}: {
  className: string;
  style?: React.CSSProperties;
}) {
  return (
    <Image
      src="/assets/headshot-352.webp"
      alt={profile.name}
      width={352}
      height={352}
      priority
      style={style}
      className={`object-cover ${className}`}
    />
  );
}

/*
  Load entrance, ported from the NovaMind hero: each block fades and lifts in
  from its own first paint (`.enter`, CSS @starting-style, see globals.css),
  in reading order. The proof figures pop rather than slide, since they read
  as numbers landing. Whole ladder finishes in under a second, and the hero is
  the only thing on the page that animates without a scroll.
*/
const delay = (ms: number) =>
  ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  const { hero } = profile;

  return (
    <section className="py-20 md:py-28 max-w-5xl mx-auto px-6">
      <div className="md:flex md:items-start md:gap-12">
        <div className="md:flex-1 md:min-w-0">
          {/*
            The visitor arrives warm (Upwork or a referral) and already knows
            the name — so the name is not the hook. Lead with what they get, in
            words a non-native, non-technical reader parses in one pass.
            Average engagement is 42s: everything that matters has to survive
            inside this block.
          */}
          <h1 className="enter text-4xl md:text-6xl font-bold tracking-tight mb-4 text-slate-900">
            {hero.headline}
          </h1>

          <div className="enter flex items-center gap-4 mb-8" style={delay(90)}>
            <Portrait className="md:hidden w-14 h-14 rounded-full shrink-0 ring-1 ring-slate-200" />
            <p className="text-lg md:text-xl text-slate-600 font-medium">
              {hero.byline}
            </p>
          </div>

          <p
            className="enter text-lg md:text-xl text-slate-700 max-w-3xl mb-6 leading-relaxed"
            style={delay(180)}
          >
            {hero.body}
          </p>

          {/* Layer 2: names the jargon and defuses it in the same breath. */}
          <p
            className="enter text-base text-slate-500 max-w-3xl mb-8 leading-relaxed"
            style={delay(240)}
          >
            {hero.gloss}
          </p>

          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-6 text-base md:text-lg text-slate-700">
            {hero.proof.map((item, index) => (
              <li
                key={item}
                className="enter-pop flex items-center gap-3"
                style={delay(320 + index * 90)}
              >
                {index > 0 && (
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                )}
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ul>

          {/* Layer 3 in the visible page: carries the stack for anyone vetting
              the engineering, without asking the buyer to understand any of it. */}
          <p className="enter text-sm text-slate-500 mb-10 font-mono" style={delay(560)}>{hero.tech}</p>

          <div className="enter flex flex-wrap gap-3 sm:gap-4" style={delay(620)}>
            <Link
              href={hero.primaryCta.href}
              onClick={() => trackButtonClick(hero.primaryCta.label, "hero")}
              className="px-6 py-3 bg-blue-700 text-white rounded-md font-semibold hover:bg-blue-800 transition-colors press"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              onClick={() => trackButtonClick(hero.secondaryCta.label, "hero")}
              className="px-6 py-3 border border-slate-300 text-slate-900 rounded-md font-semibold hover:bg-slate-50 transition-colors press"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <Portrait
          style={delay(150)}
          className="enter-scale hidden md:block w-44 h-44 rounded-2xl shrink-0 ring-1 ring-slate-200 shadow-sm" />
      </div>
    </section>
  );
}
