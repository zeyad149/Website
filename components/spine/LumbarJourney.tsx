"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import Reveal from "@/components/Reveal";
import SpineColumn, { vertebraCenterY } from "./SpineColumn";
import { LUMBAR_STOPS } from "./palette";

type Stage = { name: string; text: string };

/**
 * The centerpiece of the spine experience: the five method stages mapped to
 * the five lumbar vertebrae (Stage 1 → L1 … Stage 5 → L5).
 *
 * Desktop: a lumbar spine figure sits beside the stages and "pins" gently via
 * CSS position:sticky (native scroll is never hijacked) while the stage cards
 * scroll past. As each stage card crosses the viewport center, its vertebra
 * lights up — colors run inflamed-red (L1) to confident gold (L5): pain
 * becoming strength. A glowing node travels down the cord, scrubbed to the
 * section's scroll progress.
 *
 * Mobile: the figure is hidden; each stage card carries its own mini-vertebra
 * badge that lights up the same way, so the arc survives on small screens.
 *
 * Reduced motion / no JS: everything renders fully lit and drawn, static.
 */
export default function LumbarJourney({
  stages,
  vertebraLabels,
  caption,
}: {
  stages: Stage[];
  vertebraLabels: string[];
  caption: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodeRef = useRef<SVGCircleElement>(null);
  /** How many vertebrae (from L1 down) are currently lit. */
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;
    let killed = false;
    const cleanups: (() => void)[] = [];

    loadGsap()
      .then(({ ScrollTrigger }) => {
        if (killed) return;
        if (prefersReducedMotion()) {
          setLit(stages.length); // static: the full pain→strength gradient
          return;
        }

        // One trigger per stage card: crossing the viewport's middle band
        // lights its vertebra; scrolling back up un-lights it again.
        list.querySelectorAll<HTMLElement>("[data-stage]").forEach((card) => {
          const index = Number(card.dataset.stage);
          const trigger = ScrollTrigger.create({
            trigger: card,
            start: "top 62%",
            onEnter: () => setLit(index + 1),
            onLeaveBack: () => setLit(index),
          });
          cleanups.push(() => trigger.kill());
        });

        // The cord draws in and the glowing node travels L1 → L5, scrubbed
        // softly to the section's progress.
        const firstY = vertebraCenterY(0, false);
        const lastY = vertebraCenterY(stages.length - 1, false);
        const scrubTrigger = ScrollTrigger.create({
          trigger: list,
          start: "top 60%",
          end: "bottom 55%",
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            if (pathRef.current) {
              pathRef.current.style.strokeDashoffset = String(1 - p);
            }
            const node = nodeRef.current;
            if (node) {
              node.setAttribute("cy", String(firstY + p * (lastY - firstY)));
              node.style.opacity = p > 0.005 ? "1" : "0";
            }
          },
        });
        cleanups.push(() => scrubTrigger.kill());
      })
      .catch(() => {
        root.classList.add("spine-fallback");
        setLit(stages.length);
      });

    return () => {
      killed = true;
      cleanups.forEach((fn) => fn());
    };
  }, [stages.length]);

  return (
    <div
      ref={rootRef}
      className="mt-16 grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14"
    >
      {/* The lumbar figure — sticky ("gentle pin") beside the stages. */}
      <figure className="sticky top-24 hidden flex-col items-center gap-4 self-start lg:flex">
        <SpineColumn
          count={stages.length}
          colors={LUMBAR_STOPS}
          labels={vertebraLabels}
          litCount={lit}
          withPath
          travelNode
          pathRef={pathRef}
          nodeRef={nodeRef}
          className="h-auto w-44"
        />
        <figcaption className="max-w-[14rem] text-center text-sm leading-relaxed text-sand-400">
          {caption}
        </figcaption>
      </figure>

      {/* The five stages. */}
      <ol ref={listRef} className="space-y-4">
        {stages.map((stage, i) => (
          <li key={stage.name} data-stage={i}>
            <Reveal delay={i * 60}>
              <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8">
                <VertebraBadge
                  number={i + 1}
                  color={LUMBAR_STOPS[i] ?? LUMBAR_STOPS[LUMBAR_STOPS.length - 1]}
                  isLit={i < lit}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-bold text-sand-100">{stage.name}</h3>
                    <span className="rounded-full border border-sand-100/15 px-2.5 py-0.5 text-xs font-bold text-sand-400">
                      {vertebraLabels[i]}
                    </span>
                  </div>
                  <p className="mt-2 max-w-3xl leading-relaxed text-sand-300">
                    {stage.text}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Mini vertebra badge on each stage card (the whole experience on mobile,
 * a reinforcement on desktop). Lights up in its stage's journey color.
 */
function VertebraBadge({
  number,
  color,
  isLit,
}: {
  number: number;
  color: string;
  isLit: boolean;
}) {
  return (
    <svg
      viewBox="0 0 72 44"
      aria-hidden="true"
      focusable="false"
      className={`vtb h-11 w-[4.5rem] shrink-0 ${isLit ? "is-lit" : ""}`}
      style={{ "--v-color": color } as CSSProperties}
    >
      <rect className="vtb-body" x={2} y={14} width={14} height={16} rx={6} />
      <rect className="vtb-body" x={56} y={14} width={14} height={16} rx={6} />
      <rect className="vtb-body" x={17} y={4} width={38} height={36} rx={11} />
      <text
        className="vtb-label"
        x={36}
        y={29}
        textAnchor="middle"
        fontSize={19}
        fontWeight={700}
      >
        {number}
      </text>
    </svg>
  );
}
