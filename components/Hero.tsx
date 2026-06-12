import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import DecorativeSpine from "./spine/DecorativeSpine";

/**
 * Hero — full-screen opener: eyebrow, headline (supports \n line breaks),
 * one-line promise, primary CTA to booking, secondary CTA to the method.
 * The top of the spine (cervical, tense, bright node at C1) glows at the
 * inline-end edge — the visitor's journey down the spine starts here.
 */
export default function Hero({ t }: { t: SiteContent }) {
  const headlineLines = t.hero.headline.split("\n");

  return (
    <section id="hero" className="relative isolate overflow-hidden">
      {/* Warm ambient glow behind the headline (decorative). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute start-1/2 top-[-20%] h-[34rem] w-[34rem] rounded-full bg-ember-500/15 blur-[120px] ltr:-translate-x-1/2 rtl:translate-x-1/2" />
        <div className="absolute bottom-[-30%] end-[-10%] h-[28rem] w-[28rem] rounded-full bg-ember-600/10 blur-[120px]" />
      </div>

      {/* Top of the spine — cervical segment, tense red, bright C1 node. */}
      <DecorativeSpine
        variant="cervical"
        className="pointer-events-none absolute end-3 top-24 -z-[5] w-12 opacity-40 sm:end-8 sm:w-16 sm:opacity-60 lg:end-16 lg:top-28 lg:w-20 lg:opacity-80"
      />

      <div className="mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center px-4 pb-20 pt-32 text-center sm:px-6">
        <Reveal>
          <p className="eyebrow">{t.hero.eyebrow}</p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.15] text-sand-100 sm:text-6xl lg:text-7xl">
            {headlineLines.map((line, i) => (
              <span key={i} className="block">
                {/* Highlight the last line in the accent color. */}
                {i === headlineLines.length - 1 ? (
                  <span className="bg-gradient-to-r from-ember-300 to-ember-500 bg-clip-text text-transparent">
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
