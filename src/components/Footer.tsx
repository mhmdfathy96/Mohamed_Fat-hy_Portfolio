"use client";

import profile from "@/data/profile.json";
import contactChannels from "@/data/contact_channels.json";
import Link from "next/link";
import { trackButtonClick, trackLinkClick } from "@/lib/analytics";

export default function Footer() {
  const handleCTAClick = () => {
    trackButtonClick("Book a Free Strategy Session", "footer_cta");
  };

  const handleSocialClick = (platform: string, url: string) => {
    trackLinkClick(platform, url, "footer");
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-auto">
      {/* Soft CTA strip */}
      <div className="border-b border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center sm:text-left">
          <p className="text-sm text-gray-600">
            Building something? Let&apos;s scope it.
          </p>
          <Link
            href="/contact#book"
            onClick={handleCTAClick}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors press"
          >
            Book a free strategy session
            <span
              aria-hidden="true"
              className="transition-transform duration-150 ease-[var(--ease-enter)] group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>

      {/* Original Footer Content */}
      <div className="py-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </div>
          <div className="flex gap-6 text-sm font-medium flex-wrap justify-center">
            <a
              href={profile.agency}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSocialClick("Agentech", profile.agency)}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              Agentech
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSocialClick("GitHub", profile.github)}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSocialClick("LinkedIn", profile.linkedin)}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={profile.upwork}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSocialClick("Upwork", profile.upwork)}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              Upwork
            </a>
            {contactChannels.telegram.show && (
              <a
                href={contactChannels.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleSocialClick("Telegram", contactChannels.telegram.url)}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Telegram
              </a>
            )}
            <Link
              href="/contact"
              onClick={() => handleSocialClick("Contact", "/contact")}
              className="text-gray-500 hover:text-gray-900 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
