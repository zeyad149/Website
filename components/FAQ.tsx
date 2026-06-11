import type { SiteContent } from "@/content/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/**
 * FAQ — native <details>/<summary> accordion: accessible and keyboard
 * navigable with zero JavaScript.
 */
export default function FAQ({ t }: { t: SiteContent }) {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />

        <div className="mt-12 space-y-3">
          {t.faq.items.map((item, i) => (
            <Reveal key={item.question} delay={i * 60}>
              <details className="card group overflow-hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-bold text-sand-100 transition-colors hover:text-ember-300 [&::-webkit-details-marker]:hidden">
                  <span className="text-base sm:text-lg">{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sand-100/15 text-ember-300 transition-transform duration-300 group-open:rotate-45"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 2v10M2 7h10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-sand-300">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
