import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TestimonialCarousel from "./TestimonialCarousel";

/**
 * Client results — social-proof strip, testimonial cards (swipeable
 * carousel on phones, grid on desktop) and a closing CTA.
 *
 * ⚠️ The cards are PLACEHOLDERS. Replace them in content/ar.ts and
 * content/en.ts with real client stories (with permission) — see README.
 */
export default function Testimonials({ t }: { t: SiteContent }) {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          intro={t.testimonials.intro}
        />

        {/* Social-proof strip — the headline stats, compact. */}
        <Reveal delay={100}>
          <dl className="mx-auto mt-10 flex max-w-3xl flex-col items-stretch justify-center gap-3 rounded-2xl border border-ember-400/25 bg-ember-400/5 p-4 text-center sm:flex-row sm:items-center sm:gap-0 sm:divide-x sm:divide-ember-400/20 sm:rtl:divide-x-reverse">
            {t.credibility.stats.map((stat) => (
              <div key={stat.label} className="flex-1 px-4 py-1">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-2xl font-bold text-ember-300">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-sand-300">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* The cards (client component: swipeable on mobile). */}
        <div className="mt-14">
          <TestimonialCarousel t={t} />
        </div>

        {/* Section CTA */}
        <Reveal>
          <div className="mt-14 text-center">
            <a href="#booking" className="btn-primary text-base sm:text-lg">
              {t.testimonials.cta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
