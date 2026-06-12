import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import DecorativeSpine from "./spine/DecorativeSpine";
import CountUpStat from "./spine/CountUpStat";

/**
 * Why this works — headline stats (from content/site.ts), a short research
 * note (keep the [citation] placeholder until a real reference is added),
 * and an honest word about doctors & physios. In the spine journey this is
 * the sacrum — "the foundation" — and the stats count up on reveal.
 */
export default function Credibility({ t }: { t: SiteContent }) {
  return (
    <section id="credibility" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.credibility.eyebrow}
          title={t.credibility.title}
          intro={t.credibility.intro}
        />

        {/* The sacrum — the base of the spine, calm and gold. */}
        <Reveal delay={80}>
          <figure className="mx-auto mt-12 flex max-w-xs flex-col items-center gap-3 text-center">
            <DecorativeSpine variant="sacrum" className="w-24" />
            <figcaption className="text-sm leading-relaxed text-sand-400">
              {t.spine.sacrumCaption}
            </figcaption>
          </figure>
        </Reveal>

        {/* Headline stats — counting up as they reveal. */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {t.credibility.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <div className="card h-full p-8 text-center">
                <p className="bg-gradient-to-b from-ember-300 to-ember-500 bg-clip-text text-5xl font-bold text-transparent sm:text-6xl">
                  <CountUpStat value={stat.value} />
                </p>
                <p className="mt-4 leading-relaxed text-sand-300">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Research note + honest framing */}
        <Reveal delay={150}>
          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            <div className="rounded-2xl border border-sand-100/10 bg-ink-900 p-7 sm:p-8">
              <p className="leading-relaxed text-sand-200">
                {t.credibility.researchNote}
              </p>
            </div>
            <blockquote className="border-s-4 border-ember-400 ps-6 text-lg font-medium leading-relaxed text-sand-200">
              {t.credibility.honestNote}
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
