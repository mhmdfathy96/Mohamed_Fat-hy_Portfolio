import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import profile from "@/data/profile.json";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MicrosoftClarity from "@/components/MicrosoftClarity";
import AgentechWidget from "@/components/AgentechWidget";
import AgentechAnalytics from "@/components/AgentechAnalytics";
import {
  personSchema,
  serviceSchema,
  agentechSchema,
} from "@/lib/structuredData";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/*
 * Search snippet, ~160 characters. profile.summary is longer and stays the
 * JSON-LD description, where length is not cut off.
 */
const DESCRIPTION =
  "Co-founder of Agentech, an AI company. I build AI assistants, apps and the systems that run them: phone apps, websites and servers, for clients in 10 markets.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    template: `%s | ${profile.name}`,
    default: `${profile.name} — AI assistants, apps and the systems behind them · Co-founder of Agentech`,
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — AI assistants, apps and the systems behind them · Co-founder of Agentech`,
    description: DESCRIPTION,
    url: profile.siteUrl,
    locale: "en_US",
    // Image comes from src/app/opengraph-image.tsx via the file convention —
    // a purpose-made 1200x630 card. Do not add an `images` array here; it
    // would override the generated card with a hand-maintained path.
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI assistants, apps and the systems behind them · Co-founder of Agentech`,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the inline script below may set data-headless
    // on <html> before React hydrates.
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/*
          Headless browsers (crawlers, screenshot and link-preview services)
          capture the page right after load, mid-way through the hero's
          load entrance, so they saw a faded headline and an empty hero.
          Flag them before first paint; globals.css then skips the entrance.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(navigator.webdriver||/HeadlessChrome/.test(navigator.userAgent))document.documentElement.dataset.headless='';",
          }}
        />
        {/*
          Layer 3: the technical vocabulary lives here, not in the visible
          copy. This is what an AI assistant reads when a prospect asks it
          about me — which, increasingly, is how prospects start.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              personSchema(),
              serviceSchema(),
              agentechSchema(),
            ]),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900 flex flex-col min-h-screen`}
      >
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
        <SpeedInsights />
        <Analytics />
        <GoogleAnalytics />
        <MicrosoftClarity />
        <AgentechWidget />
        <AgentechAnalytics />
      </body>
    </html>
  );
}
