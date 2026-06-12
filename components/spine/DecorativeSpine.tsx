"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import SpineColumn from "./SpineColumn";
import { CERVICAL_STOPS, SACRUM_STOPS, THORACIC_STOPS } from "./palette";

type Variant = "cervical" | "thoracic" | "sacrum";

/**
 * The decorative spine segments anchored to sections:
 *  - "cervical": top of the spine in the hero — tense, with a bright C1 node.
 *  - "thoracic": guarded, tight column in the problem section.
 *  - "sacrum":   the calm gold foundation in the credibility section.
 *
 * On scroll-into-view the cord draws itself in (stroke-dashoffset) and the
 * vertebrae fade in one by one. Purely decorative (aria-hidden); without JS
 * or with reduced motion the figure renders fully drawn and colored.
 */
export default function DecorativeSpine({
  variant,
  className,
}: {
  variant: Variant;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let killed = false;
    let cleanup: (() => void) | undefined;

    loadGsap()
      .then(({ gsap }) => {
        if (killed || prefersReducedMotion()) return;

        const path = root.querySelector<SVGPathElement>(".spine-path");
        const vertebrae = root.querySelectorAll<SVGGElement>(".vtb");

        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
        if (path) {
          timeline.fromTo(
            path,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" },
            0,
          );
        }
        timeline.fromTo(
          vertebrae,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.08 },
          0.15,
        );

        cleanup = () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      })
      .catch(() => {
        // GSAP unavailable → show the static, fully-drawn figure.
        root.classList.add("spine-fallback");
      });

    return () => {
      killed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div ref={rootRef} className={`spine-anim ${className ?? ""}`} aria-hidden="true">
      {variant === "cervical" ? (
        <SpineColumn
          count={7}
          compact
          colors={CERVICAL_STOPS}
          litCount={1} /* C1 glows tense-red from the start */
          topNode
          className="h-auto w-full"
        />
      ) : null}
      {variant === "thoracic" ? (
        <SpineColumn
          count={8}
          compact
          colors={THORACIC_STOPS}
          litCount={0} /* guarded & dim — nothing lit here */
          className="h-auto w-full"
        />
      ) : null}
      {variant === "sacrum" ? <SacrumFigure /> : null}
    </div>
  );
}

/**
 * The sacrum — three fused segments narrowing toward the coccyx.
 * Solid, calm, gold: "the foundation."
 */
function SacrumFigure() {
  const widths = [104, 78, 52];
  const tops = [10, 44, 76];
  const heights = [28, 26, 24];

  return (
    <svg viewBox="0 0 160 134" aria-hidden="true" focusable="false" className="h-auto w-full">
      <path
        className="spine-path"
        d="M 80 12 L 80 122"
        pathLength={1}
        stroke="color-mix(in srgb, var(--color-ember-400) 45%, transparent)"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {widths.map((w, i) => (
        <g
          key={i}
          className="vtb is-lit"
          style={{ "--v-color": SACRUM_STOPS[i] } as CSSProperties}
        >
          <rect
            className="vtb-body"
            x={80 - w / 2}
            y={tops[i]}
            width={w}
            height={heights[i]}
            rx={12}
          />
        </g>
      ))}
      {/* Coccyx */}
      <g className="vtb is-lit" style={{ "--v-color": SACRUM_STOPS[2] } as CSSProperties}>
        <circle className="vtb-body" cx={80} cy={114} r={8} />
      </g>
    </svg>
  );
}
