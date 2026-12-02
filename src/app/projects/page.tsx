import ProjectsExplorer from "@/components/ProjectsExplorer";
import Reveal from "@/components/Reveal";
import projectsData from "@/data/projects.json";
import { Project } from "@/types";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "All Projects",
  description:
    "Eight documented case studies: AI platforms, mobile apps and the backends behind them, built for clients in Egypt, Iraq, Kyrgyzstan, South Korea and the USA.",
  path: "/projects",
});

const stats = [
  { value: "15+", label: "Projects Delivered" },
  { value: "70K+", label: "App Downloads" },
  { value: "7", label: "Industries" },
];

export default function ProjectsPage() {
  const allProjects = Object.values(projectsData.projects) as Project[];

  return (
    <section className="relative py-20 md:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[28rem] -z-10 bg-[radial-gradient(circle,rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="mb-12">
          <div className="enter text-xs font-semibold text-blue-600 mb-3 uppercase tracking-[0.2em]">
            Case Studies
          </div>
          <h1
            className="enter text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ "--enter-delay": "80ms" } as React.CSSProperties}
          >
            All Projects
          </h1>
          <p
            className="enter text-xl text-gray-600 max-w-2xl"
            style={{ "--enter-delay": "160ms" } as React.CSSProperties}
          >
            Production apps shipped across mobile, backend and AI — explore the
            work behind the numbers.
          </p>

          <div className="mt-8 flex flex-wrap gap-10">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="enter-pop"
                style={
                  { "--enter-delay": `${280 + index * 90}ms` } as React.CSSProperties
                }
              >
                <div className="text-3xl font-bold text-blue-600">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <ProjectsExplorer projects={allProjects} />
      </div>
    </section>
  );
}
