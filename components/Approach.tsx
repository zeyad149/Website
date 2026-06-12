import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import LumbarJourney from "./spine/LumbarJourney";

/**
 * My approach — the 5-stage method mapped onto the five lumbar vertebrae
 * (Stage 1 → L1 … Stage 5 → L5; see components/spine/LumbarJourney.tsx),
 * followed by the two core principles ("pain-free first, then load" /
 * "teach the nervous system that movement is safe").
 */
export default function Approach({ t }: { t: SiteContent }) {
  return (
    <section id="approach" className="bg-ink-900/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.approach.eyebrow}
          title={t.approach.title}
          intro={t.approach.intro}
        />

        {/* The five stages, each lighting its lumbar vertebra (L1–L5). */}
        <LumbarJourney
          stages={t.approach.stages}
          vertebraLabels={t.spine.vertebraLabels}
          caption={t.spine.lumbarCaption}
        />

        {/* The two framing principles */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {t.approach.principles.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-ember-400/30 bg-gradient-to-b from-ember-400/10 to-transparent p-7 sm:p-8">
                <h3 className="text-xl font-bold text-ember-300">
                  {principle.title}
                </h3>
                <p className="mt-3 leading-relaxed text-sand-200">
                  {principle.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
