import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import DecorativeSpine from "./spine/DecorativeSpine";

/**
 * The problem — names everything they've tried, validates the fear,
 * then turns toward hope ("your body isn't broken"). The thoracic spine
 * sits guarded and tight at the section's edge on wide screens.
 */
export default function Problem({ t }: { t: SiteContent }) {
  return (
    <section id="problem" className="relative isolate py-24 sm:py-32">
      {/* Thoracic segment — guarded, dim, tight. Decorative, wide screens only. */}
      <DecorativeSpine
        variant="thoracic"
        className="pointer-events-none absolute top-36 -z-10 hidden w-14 opacity-50 xl:start-5 xl:block 2xl:start-12 2xl:w-16"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.problem.eyebrow}
          title={t.problem.title}
          intro={t.problem.intro}
        />

        {/* What they've already tried */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {t.problem.tried.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="card h-full p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ember-400/10 text-ember-300"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2.5 2.5l9 9m0-9l-9 9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-sand-100">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-sand-300">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Where that leaves them — and the turn toward hope */}
        <Reveal delay={100}>
          <div className="mx-auto mt-14 max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-sand-300">
              {t.problem.reality}
            </p>
            <p className="mt-8 border-t border-ember-400/30 pt-8 text-xl font-semibold leading-relaxed text-ember-300 sm:text-2xl">
              {t.problem.turn}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
