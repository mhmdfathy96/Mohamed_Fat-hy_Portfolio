import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structuredData";

/*
 * page.tsx is a client component, so it cannot export metadata itself. This
 * layout exists only to carry it — without it the page inherited the site
 * default title, leaving the commercial page indistinguishable from the home
 * page in search results.
 *
 * Register is Layer 2: plain enough for a non-technical reader, but naming
 * the industry terms (MVP, audit, scaling) that a search or an LLM matches on.
 */
export const metadata: Metadata = pageMetadata({
  title: "Services & Packages",
  description:
    "A paid Scoping Week, a first working version (MVP) in 6–8 weeks, fixing or finishing an existing project, and scaling. Priced per stage; code and IP yours from day one.",
  path: "/services",
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /* FAQPage lives here, not in the root layout: the questions are shown on
   * this page only, and the schema must match what the page displays. */
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />
      {children}
    </>
  );
}
