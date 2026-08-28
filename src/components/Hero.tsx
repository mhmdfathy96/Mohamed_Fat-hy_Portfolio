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
function Portrait({ className }: { className: string }) {
  return (
    <Image
      src="/assets/headshot-352.webp"
      alt={profile.name}
      width={352}
      height={352}
      priority
      className={`object-cover ${className}`}
    />
  );
}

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
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-slate-900">
            {hero.headline}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <Portrait className="md:hidden w-14 h-14 rounded-full shrink-0 ring-1 ring-slate-200" />
            <p className="text-lg md:text-xl text-slate-600 font-medium">
              {hero.byline}
            </p>
          </div>

          <p className="text-lg md:text-xl text-slate-700 max-w-3xl mb-6 leading-relaxed">
            {hero.body}
          </p>

          {/* Layer 2: names the jargon and defuses it in the same breath. */}
          <p className="text-base text-slate-500 max-w-3xl mb-8 leading-relaxed">
            {hero.gloss}
          </p>

          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-6 text-base md:text-lg text-slate-700">
            {hero.proof.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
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
          <p className="text-sm text-slate-500 mb-10 font-mono">{hero.tech}</p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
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

        <Portrait className="hidden md:block w-44 h-44 rounded-2xl shrink-0 ring-1 ring-slate-200 shadow-sm" />
      </div>
    </section>
  );
}
