"use client";

import { PublicSample } from "@/types";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { trackSampleClick } from "@/lib/analytics";

export default function PublicSampleCard({ sample }: { sample: PublicSample }) {
  const handleClick = () => {
    trackSampleClick(sample.title, sample.link);
  };

  return (
    <Link
      href={sample.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex flex-col h-full border border-gray-100 rounded-lg p-6 hover:border-gray-200 hover:shadow-sm transition-[border-color,box-shadow] duration-200 ease-[var(--ease-enter)] press bg-white"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">
          {sample.title}
        </h3>
        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0 ml-4" />
      </div>
      <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-grow">
        {sample.description}
      </p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {sample.technologies.map((tech) => (
          <span
            key={tech}
            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}
