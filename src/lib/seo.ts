import type { Metadata } from "next";
import profile from "@/data/profile.json";

/**
 * Per-page title, description, canonical and share tags.
 *
 * Without the openGraph/twitter block a sub-page inherits the root layout's,
 * so /about and /services shared with the home page's og:title and og:url.
 * Declaring openGraph here drops the image Next.js would otherwise inherit
 * from src/app/opengraph-image.tsx, so the same generated card is named
 * explicitly.
 *
 * Keep `description` near 160 characters: longer is cut off in results.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${profile.name}`;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${profile.name} — ${profile.title}, ${profile.subtitle}`,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
