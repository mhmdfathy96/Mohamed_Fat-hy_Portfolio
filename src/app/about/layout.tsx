import type { Metadata } from "next";

/* See services/layout.tsx — page.tsx is a client component and cannot carry
 * metadata itself. */
export const metadata: Metadata = {
  title: "About",
  description:
    "Forward Deployed AI Engineer and co-founder of Agentech. 5+ years building AI systems, mobile apps and the backends behind them, with products running in 10 markets across four continents. Java / Spring Boot, Spring AI, RAG, Flutter, Next.js.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
