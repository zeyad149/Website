"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RAIL_FROM, RAIL_TO } from "./palette";

type RailNode = { href: string; label: string };

/**
 * The persistent spine progress rail — a thin vertical track fixed to the
 * inline-start edge (left in LTR, right in RTL via logical properties).
 *
 * It fills top-to-bottom as the visitor descends "the spine", colored along
 * the pain→strength gradient, with a glowing node at the tip. On md+ screens
 * each vertebra-stop is a link that jumps to its section (labels come from
 * content/*.ts); on phones it collapses to a slim non-interactive indicator.
 *
 * Deliberately GSAP-free: it's a 1:1 scroll-position binding (like a
 * scrollbar), driven by one rAF-throttled scroll listener, so it works the
 * instant the page is interactive — even if the animation chunk never loads.
 */
export default function SpineRail({
  label,
  nodes,
}: {
  label: string;
  nodes: RailNode[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  /** Per-node position along the journey, as a 0–1 fraction of the scroll range. */
  const [positions, setPositions] = useState<number[]>(() =>
    nodes.map((_, i) => (nodes.length > 1 ? i / (nodes.length - 1) : 0)),
  );
  const positionsRef = useRef(positions);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  /** Map each section's document offset onto the rail (0 = top, 1 = bottom). */
  const measure = useCallback(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const next = nodes.map((node) => {
      const section = document.querySelector(node.href);
      if (!section) return 0;
      const top = section.getBoundingClientRect().top + window.scrollY;
      // A section counts as "reached" when its top nears the viewport center.
      return Math.min(Math.max((top - window.innerHeight * 0.35) / max, 0), 1);
    });
    positionsRef.current = next;
    setPositions(next);
  }, [nodes]);

  /** Paint the current progress (transform/clip-path only — no layout). */
  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

    if (fillRef.current) {
      fillRef.current.style.clipPath = `inset(0 0 ${(1 - p) * 100}% 0)`;
    }
    if (tipRef.current) {
      tipRef.current.style.transform = `translateY(${p * track.clientHeight}px)`;
    }

    let current = 0;
    positionsRef.current.forEach((pos, i) => {
      if (p >= pos - 0.01) current = i;
    });
    if (current !== activeRef.current) {
      activeRef.current = current;
      setActive(current);
    }
  }, []);

  useEffect(() => {
    measure();
    update();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measure();
        update();
      }, 150);
    };

    // Re-measure once everything (fonts, embeds) has settled.
    const onLoad = () => {
      measure();
      update();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onLoad);
      clearTimeout(resizeTimer);
    };
  }, [measure, update]);

  return (
    <div className="fixed start-1.5 top-1/2 z-40 -translate-y-1/2 sm:start-3 print:hidden">
      <div
        ref={trackRef}
        className="relative h-[min(62vh,30rem)] w-0.5 rounded-full bg-sand-100/10 md:w-1"
      >
        {/* The fill: pain (red, top) → strength (gold, bottom). */}
        <div
          ref={fillRef}
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(to bottom, ${RAIL_FROM}, ${RAIL_TO})`,
            clipPath: "inset(0 0 100% 0)",
          }}
        />

        {/* The glowing node traveling down the spine. */}
        <div
          ref={tipRef}
          aria-hidden="true"
          className="absolute -start-[3px] -top-1 h-2 w-2 rounded-full bg-ember-300 md:-start-0.5"
          style={{ boxShadow: "0 0 10px 2px rgba(233, 171, 85, 0.55)" }}
        />

        {/* Vertebra stops — interactive on md+ only. */}
        <nav aria-label={label} className="hidden md:block">
          {nodes.map((node, i) => {
            const reached = i <= active;
            return (
              <a
                key={node.href}
                href={node.href}
                aria-current={i === active ? "true" : undefined}
                className="group absolute flex h-6 w-6 items-center justify-center start-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2"
                style={{ top: `calc(${positions[i] * 100}% - 0.75rem)` }}
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-300 ${
                    i === active
                      ? "h-3 w-3 bg-ember-400 shadow-[0_0_8px_rgba(233,171,85,0.7)]"
                      : reached
                        ? "h-2 w-2 bg-ember-400/60"
                        : "h-2 w-2 border border-sand-100/40 bg-ink-900"
                  }`}
                />
                {/* Label: revealed on hover/focus; always read by screen readers. */}
                <span className="pointer-events-none absolute start-full top-1/2 ms-2 -translate-y-1/2 whitespace-nowrap rounded-full border border-sand-100/15 bg-ink-800 px-3 py-1 text-xs font-semibold text-sand-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {node.label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
