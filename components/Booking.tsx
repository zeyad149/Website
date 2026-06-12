import type { SiteContent } from "@/content/types";
import { siteConfig } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/**
 * Booking — embeds Calendly so visitors book the free consultation without
 * leaving the page. The Calendly link lives in content/site.ts
 * (siteConfig.calendlyUrl) — replace the placeholder there.
 */
export default function Booking({ t }: { t: SiteContent }) {
  // Calendly embed, themed to match the site (colors are hex without "#").
  const calendlySrc = `${siteConfig.calendlyUrl}?hide_gdpr_banner=1&background_color=fbfaf5&text_color=2b2f24&primary_color=46682a`;

  return (
    <section id="booking" className="bg-ember-400/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.booking.eyebrow}
          title={t.booking.title}
          intro={t.booking.intro}
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
          {/* What happens on the call */}
          <Reveal>
            <div>
              <ul className="space-y-4">
                {t.booking.expectations.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-400/15 text-ember-300"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2 6.5L4.5 9 10 3"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="leading-relaxed text-sand-200">{point}</span>
                  </li>
                ))}
              </ul>

              {/* "It's free" reassurance */}
              <p className="mt-8 rounded-2xl border border-ember-400/30 bg-ember-400/8 p-5 font-semibold leading-relaxed text-ember-300">
                {t.booking.freeNote}
              </p>
            </div>
          </Reveal>

          {/* Calendly embed */}
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-2xl border border-sand-100/10 bg-ink-900">
              <iframe
                src={calendlySrc}
                title={t.booking.iframeTitle}
                className="h-[680px] w-full"
                loading="lazy"
              />
            </div>
            {/* Fallback if the embed is blocked or slow */}
            <p className="mt-3 text-center">
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-sand-400 underline underline-offset-4 transition-colors hover:text-ember-300"
              >
                {t.booking.openInNewTab}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
