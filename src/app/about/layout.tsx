import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

/* See services/layout.tsx — page.tsx is a client component and cannot carry
 * metadata itself. */
export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Forward Deployed AI Engineer and co-founder of Agentech. 5+ years building AI systems, mobile apps and backends: Java / Spring Boot, Spring AI, RAG, Flutter, Next.js.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
