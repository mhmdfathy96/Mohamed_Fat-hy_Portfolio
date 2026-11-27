"use client";

import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import TechnicalHighlightCard from "@/components/TechnicalHighlightCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Reveal from "@/components/Reveal";
import projectsData from "@/data/projects.json";
import highlightsData from "@/data/highlights.json";
import testimonialsData from "@/data/testimonials.json";
import PackagesSection from "@/components/PackagesSection";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Testimonial } from "@/types";
import { trackLinkClick } from "@/lib/analytics";

/*
  Section rhythm.

  Every section on this page used to measure identically: 80px of padding, a
  30px heading, the same max-width, alternating white and gray-50. Six
  repetitions of one bar, so nothing read as more important than anything else
  and the eye had nowhere to land after the hero.

  Two weights now. `major` is a section that has to stop the scroll — the work
  and the offer. `minor` supports it. The eyebrow label is the pattern already
  used on /projects, so this is the site's own vocabulary, not a new one.
*/
const SECTION = {
  major: "py-24 md:py-32",
  minor: "py-20",
};

const EYEBROW = "text-xs font-semibold text-blue-600 uppercase tracking-[0.2em]";

export default function Home() {
  const handleViewAllProjectsClick = () => {
    trackLinkClick(
      "View all projects",
      "/projects",
      "featured_projects_section",
    );
  };

  const handlePackagesCtaClick = () => {
    trackLinkClick("See how working together goes", "/services", "home_packages");
  };

  const handleBookCallClick = () => {
    trackLinkClick("Book a free call", "/contact#book", "home_final_cta");
  };

  const handleAgentechClick = () => {
    trackLinkClick("Visit agentech.tech", "https://agentech.tech", "home_agentech");
  };

  const handleViewAllHighlightsClick = () => {
    trackLinkClick("View all highlights", "/highlights", "highlights_section");
  };

  const featured = projectsData.featured.map(
    (slug) => projectsData.projects[slug as keyof typeof projectsData.projects],
  );

  const testimonials = testimonialsData.testimonials as Testimonial[];

  /*
    Counted from the data rather than written as a number, so the sentence
    cannot quietly go stale the next time a testimonial is added or removed.
    Distinct people, not testimonial count — the returning clients left two
    each, and "4 clients came back" would be false.
  */
  const returningClients = new Set(
    testimonials.filter((t) => t.repeatClient).map((t) => t.name),
  ).size;

  return (
    <>
      <Hero />

      {/* Featured Projects */}
      <section
        className={`${SECTION.major} bg-gray-50 border-y border-gray-100`}
        id="projects"
      >
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="flex justify-between items-end mb-10 gap-6">
            <div>
              <div className={EYEBROW}>Selected work</div>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              onClick={handleViewAllProjectsClick}
              className="group shrink-0 inline-flex items-center gap-1.5 text-gray-600 hover:text-black font-medium text-sm transition-colors press"
            >
              View all projects
              <span
                aria-hidden="true"
                className="transition-transform duration-150 ease-[var(--ease-enter)] group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>
          {/*
            The cards stagger, the section around them does not. One entrance
            per container — animating both reads as two competing animations.
          */}
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 60}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/*
        Agentech. The company he co-founded in January 2026 — bigger projects
        run through it. Plain language: this is still the client-facing page
        (docs/05), so it says what Agentech does for a client, not titles.
      */}
      <section className={`${SECTION.minor} bg-blue-50 border-y border-blue-100`}>
        <Reveal className="max-w-5xl mx-auto px-6 grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center">
          <div>
            <div className={EYEBROW}>My company</div>
            <h2 className="text-3xl font-bold mt-3">
              Agentech: when the project needs a team
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed max-w-2xl">
              I co-founded Agentech, an AI company, in January 2026. Bigger
              projects run through it: the same way of working, with a team
              behind it. Its own product, Agentech Assistant, answers a
              business&apos;s customers, shows them products and takes their
              orders.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3">
            <a
              href="https://agentech.tech"
              target="_blank"
              rel="noopener"
              onClick={handleAgentechClick}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors press"
            >
              Visit agentech.tech
              <ArrowUpRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-150 ease-[var(--ease-enter)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <Link
              href="/projects/agentech-assistant-rag-platform"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-blue-200 bg-white text-blue-800 rounded-lg font-semibold hover:border-blue-300 transition-colors press"
            >
              See Agentech Assistant
            </Link>
          </div>
        </Reveal>
      </section>

      <PackagesSection onCtaClick={handlePackagesCtaClick} />

      {/* Technical Highlights */}
      <section className={`${SECTION.minor} bg-gray-50 border-y border-gray-100`}>
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="flex justify-between items-end mb-10 gap-6">
            <div>
              <div className={EYEBROW}>Under the hood</div>
              <h2 className="text-3xl font-bold mt-3">Technical Highlights</h2>
              <p className="text-gray-500 mt-2">
                Key technical challenges and solutions.
              </p>
            </div>
            <Link
              href="/highlights"
              onClick={handleViewAllHighlightsClick}
              className="group shrink-0 inline-flex items-center gap-1.5 text-gray-600 hover:text-black font-medium text-sm transition-colors press"
            >
              View all highlights
              <span
                aria-hidden="true"
                className="transition-transform duration-150 ease-[var(--ease-enter)] group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {highlightsData.highlights
              .filter((highlight) => highlight.featured)
              .slice(0, 2)
              .map((highlight, index) => (
                <Reveal key={highlight.id} delay={index * 60}>
                  <TechnicalHighlightCard highlight={highlight} />
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`${SECTION.major} max-w-5xl mx-auto px-6`}>
        <Reveal className="text-center">
          <div className={EYEBROW}>In their words</div>
          <h2
            className={`text-3xl md:text-4xl font-bold mt-3 ${returningClients > 0 ? "mb-2" : "mb-10"}`}
          >
            Testimonials
          </h2>
          {returningClients > 0 && (
            <p className="text-slate-600 mb-8 text-lg">
              {returningClients} of these clients came back and hired me for
              another project.
            </p>
          )}
        </Reveal>
        <div className="w-full">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-28 md:py-36 bg-blue-50 border-t border-gray-200"
        id="contact"
      >
        <Reveal className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Tell me what you want to build.
          </h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            A free 30-minute call. Describe the idea in your own words — you
            leave with a clear next step, whether or not we work together.
          </p>
          <Link
            href="/contact#book"
            onClick={handleBookCallClick}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold text-lg hover:bg-blue-800 transition-colors press"
          >
            Book a free call
            <ArrowRight
              aria-hidden="true"
              className="w-5 h-5 transition-transform duration-150 ease-[var(--ease-enter)] group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
