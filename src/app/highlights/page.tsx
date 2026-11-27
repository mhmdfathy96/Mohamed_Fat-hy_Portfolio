import TechnicalHighlightCard from "@/components/TechnicalHighlightCard";
import Reveal from "@/components/Reveal";
import highlightsData from "@/data/highlights.json";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technical Highlights",
  description:
    "Key technical challenges I've encountered and the solutions I implemented across mobile and backend systems.",
  alternates: { canonical: "/highlights" },
};

export default function HighlightsPage() {
  return (
    <section className="py-20 md:py-32 max-w-5xl mx-auto px-6">
      <Reveal className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Technical Highlights
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Key technical challenges and the solutions I implemented.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-8">
        {highlightsData.highlights.map((highlight, index) => (
          <Reveal key={highlight.id} delay={(index % 2) * 60}>
            <TechnicalHighlightCard highlight={highlight} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
