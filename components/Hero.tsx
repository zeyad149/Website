import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";

/**
 * Hero — full-screen opener: eyebrow, headline (supports \n line breaks),
 * one-line promise, primary CTA to booking, secondary CTA to the method.
 */
export default function Hero({ t }: { t: SiteContent }) {
  const headlineLines = t.hero.headline.split("\n");

  return (
    <section className="relative isolate overflow-hidden">
      {/* Warm ambient glow behind the headline (decorative). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute start-1/2 top-[-20%] h-[34rem] w-[34rem] rounded-full bg-ember-400/20 blur-[120px] ltr:-translate-x-1/2 rtl:translate-x-1/2" />
        <div className="absolute bottom-[-30%] end-[-10%] h-[28rem] w-[28rem] rounded-full bg-clay-400/15 blur-[120px]" />
      </div>

      <div className="mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center px-4 pb-20 pt-32 text-center sm:px-6">
        <Reveal>
          <p className="eyebrow">{t.hero.eyebrow}</p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.15] text-sand-100 sm:text-6xl lg:text-7xl">
            {headlineLines.map((line, i) => (
              <span key={i} className="block">
                {/* Highlight the last line in warm terracotta (the "strength"
                    accent) — echoes the highlighted words in the brand style. */}
                {i === headlineLines.length - 1 ? (
                  <span className="bg-gradient-to-r from-clay-400 to-clay-600 bg-clip-text text-transparent">
                    {line}
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-sand-300 sm:text-xl">
            {t.hero.promise}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a href="#booking" className="btn-primary text-base sm:text-lg">
              {t.hero.cta}
            </a>
            <a href="#approach" className="btn-ghost text-base">
              {t.hero.secondaryCta}
            </a>
          </div>
          <p className="mt-5 text-sm text-sand-400">{t.hero.ctaNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
