"use client";

import { useEffect } from "react";
import Link from "next/link";
import CareerTimeline from "@/components/CareerTimeline";
import Reveal from "@/components/Reveal";
import PublicSampleCard from "@/components/PublicSampleCard";
import profile from "@/data/profile.json";
import skillsData from "@/data/skills.json";
import publicSamplesData from "@/data/public_samples.json";
import careerTimelineData from "@/data/career_timeline.json";
import { SkillCategory, PublicSample, CareerEntry } from "@/types";
import { trackPageView, trackLinkClick } from "@/lib/analytics";

export default function About() {
  useEffect(() => {
    trackPageView("about");
  }, []);

  const handleTalkToMeClick = () => {
    trackLinkClick("Talk to me", "/contact", "about_final_cta");
  };

  const handleServicesClick = () => {
    trackLinkClick("See Services", "/services", "about_final_cta");
  };

  const handleDownloadCVClick = () => {
    trackLinkClick("Download CV", profile.cv, "about_header");
  };

  const skillsCategories =
    (skillsData as unknown as { categories: SkillCategory[] }).categories || [];
  const publicSamples = publicSamplesData.samples as PublicSample[];
  const careerEntries = careerTimelineData.entries as CareerEntry[];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="py-20 md:py-28 max-w-5xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          About {profile.name.split(" ")[0]}
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl leading-relaxed mb-6">
          Background, career, skills, and code samples — everything beyond the pitch.
        </p>
        {profile.professionalSummary && (
          <p className="text-base md:text-lg text-gray-700 max-w-4xl leading-relaxed mb-8">
            {profile.professionalSummary}
          </p>
        )}
        <a
          href={profile.cv}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleDownloadCVClick}
          className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-md font-medium hover:bg-gray-50 transition-colors press"
        >
          Download CV
        </a>
      </section>

      {/* About Me */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="text-3xl font-bold mb-10">About Me</h2>
            <div className="prose max-w-none text-gray-600 leading-relaxed text-lg space-y-4">
              {(profile.about || []).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Career Journey */}
      <section className="py-20 max-w-5xl mx-auto px-6" id="career">
        <Reveal className="mb-10">
          <h2 className="text-3xl font-bold">Career Journey</h2>
          <p className="text-gray-500 mt-2">
            5+ years building mobile apps, backends and AI systems — from freelance roots to co-founding an AI company.
          </p>
        </Reveal>
        <CareerTimeline entries={careerEntries} />
      </section>

      {/* Skills */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="text-3xl font-bold mb-10">Technical Skills</h2>
          </Reveal>
          <div className="space-y-10">
            {skillsCategories.map((category: SkillCategory, index: number) => (
              <Reveal key={index} cascade>
                <h3 data-reveal-item className="font-semibold text-lg mb-4 text-gray-900 border-b border-gray-200 pb-2 inline-block">
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill: string, skillIndex: number) => (
                    <span
                      key={skill}
                      data-reveal-item
                      style={{ "--item": skillIndex + 1 } as React.CSSProperties}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Public Code Samples */}
      <section className="py-20 max-w-5xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-bold mb-4">Public Code Samples</h2>
          <p className="text-gray-600 mb-10 max-w-2xl text-lg leading-relaxed">
            Most of my professional work exists within private production
            systems. Below are small public repositories created to demonstrate
            my technical skills across different technologies.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publicSamples.map((sample, index) => (
            <Reveal key={index} delay={(index % 3) * 60}>
              <PublicSampleCard sample={sample} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Soft CTA back to commercial pages */}
      <section className="py-24 md:py-28 bg-gray-50 border-y border-gray-100">
        <Reveal className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Have a project in mind?
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            If you are looking for someone to build something, start here.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              onClick={handleTalkToMeClick}
              className="px-6 py-3 bg-blue-700 text-white rounded-md font-semibold hover:bg-blue-800 transition-colors press"
            >
              Talk to me
            </Link>
            <Link
              href="/services"
              onClick={handleServicesClick}
              className="px-6 py-3 border border-gray-300 rounded-md font-semibold hover:bg-gray-100 transition-colors press"
            >
              See what you can buy
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
