import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/**
 * My story — the personal journey from injured to coach, with a large
 * pull-quote alongside the narrative.
 */
export default function Story({ t }: { t: SiteContent }) {
  return (
    <section id="story" className="bg-ember-400/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.story.eyebrow}
          title={t.story.title}
          align="start"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_minmax(0,1.4fr)] lg:gap-16">
          {/* Pull-quote — sticky beside the story on large screens */}
          <Reveal>
            <figure className="lg:sticky lg:top-28">
              <blockquote className="border-s-4 border-ember-400 ps-6">
                <p className="text-2xl font-bold leading-snug text-ember-300 sm:text-3xl">
                  {t.story.pullQuote}
                </p>
              </blockquote>
            </figure>
          </Reveal>

          {/* The narrative */}
          <div className="space-y-6">
            {t.story.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="text-lg leading-relaxed text-sand-300">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
