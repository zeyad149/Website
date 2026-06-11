import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";

/**
 * Final call-to-action band — the last gentle push before the footer.
 */
export default function FinalCTA({ t }: { t: SiteContent }) {
  return (
    <section className="px-4 pb-24 sm:px-6 sm:pb-32">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-ember-400/25 bg-gradient-to-b from-ink-800 to-ink-900 px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Warm glow (decorative) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute start-1/2 top-0 h-64 w-[36rem] -translate-y-1/2 rounded-full bg-ember-500/15 blur-[100px] ltr:-translate-x-1/2 rtl:translate-x-1/2"
          />
          <h2 className="relative text-balance text-3xl font-bold leading-tight text-sand-100 sm:text-4xl">
            {t.finalCta.title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-sand-300">
            {t.finalCta.text}
          </p>
          <a
            href="#booking"
            className="btn-primary relative mt-9 text-base sm:text-lg"
          >
            {t.finalCta.cta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
