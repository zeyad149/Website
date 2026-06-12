"use client";

import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Counts a stat value up from 0 when it scrolls into view, e.g. "300+"
 * animates 0+ → 300+. Works on any string: every digit-run counts up while
 * the surrounding text ("+", "weeks", "أسابيع", the en-dash in "6–8") stays
 * put. Server-renders the final value, so SEO, no-JS and reduced-motion
 * visitors simply see the real number.
 */
export default function CountUpStat({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numberRef.current;
    if (!el) return;
    let killed = false;
    const cleanups: (() => void)[] = [];

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (killed || prefersReducedMotion()) return;

        const parts = value.split(/(\d+)/u);
        const render = (t: number) => {
          el.textContent = parts
            .map((part) => (/^\d+$/u.test(part) ? String(Math.round(Number(part) * t)) : part))
            .join("");
        };

        let started = false;
        const state = { t: 0 };
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => {
            started = true;
            const tween = gsap.to(state, {
              t: 1,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => render(state.t),
              onComplete: () => {
                el.textContent = value; // exact final string, always
              },
            });
            cleanups.push(() => tween.kill());
          },
        });
        cleanups.push(() => trigger.kill());

        // Not in view yet → start the display from zero. (If the trigger
        // fired immediately — deep link below the stats — leave it alone.)
        if (!started) render(0);
      })
      .catch(() => {
        /* no GSAP → the server-rendered final value stays as-is */
      });

    return () => {
      killed = true;
      cleanups.forEach((fn) => fn());
    };
  }, [value]);

  return (
    <span className={className}>
      {/* Animated display (decorative); screen readers get the real value. */}
      <span ref={numberRef} aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
