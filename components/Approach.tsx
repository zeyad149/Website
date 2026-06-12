import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/**
 * My approach — the 5-stage method as a numbered journey, followed by the
 * two core principles ("pain-free first, then load" / "teach the nervous
 * system that movement is safe").
 */
export default function Approach({ t }: { t: SiteContent }) {
  return (
    <section id="approach" className="bg-ember-400/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.approach.eyebrow}
          title={t.approach.title}
          intro={t.approach.intro}
        />

        {/* The five stages */}
        <ol className="mt-16 space-y-4">
          {t.approach.stages.map((stage, i) => (
            <Reveal key={stage.name} delay={i * 80}>
              <li className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ember-400/40 bg-ember-400/10 text-xl font-bold text-ember-300"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-sand-100">
                    {stage.name}
                  </h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-sand-300">
                    {stage.text}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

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
