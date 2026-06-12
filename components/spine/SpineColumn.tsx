import type { CSSProperties, Ref } from "react";

/**
 * SpineColumn — the shared SVG primitive of the spine system.
 *
 * Renders a stylised vertebral column: each vertebra is its own <g class="vtb">
 * carrying its target color as a CSS custom property (--v-color), so scroll
 * choreography can light it up just by toggling the `is-lit` class. Discs sit
 * between the bodies, and an optional center path ("the cord") can be drawn
 * in via stroke-dashoffset (it carries pathLength=1 and class "spine-path").
 *
 * Pure markup — no hooks — so it can be used from server or client components.
 */

/* Geometry constants (viewBox units). Exported for the scroll choreography. */
export const COLUMN_WIDTH = 160;
export const COLUMN_CENTER_X = COLUMN_WIDTH / 2;
export const COLUMN_PADDING_Y = 12;

export function columnSpacing(compact: boolean): number {
  return compact ? 52 : 78;
}

export function columnHeight(count: number, compact: boolean): number {
  return (count - 1) * columnSpacing(compact) + 40 + COLUMN_PADDING_Y * 2;
}

/** Y coordinate of the center of vertebra `index`. */
export function vertebraCenterY(index: number, compact: boolean): number {
  return COLUMN_PADDING_Y + 20 + index * columnSpacing(compact);
}

type SpineColumnProps = {
  /** Number of vertebrae, top to bottom. */
  count: number;
  /** Target (lit) color per vertebra — see palette.ts. */
  colors: readonly string[];
  /** Optional label rendered inside each body (e.g. L1…L5). */
  labels?: readonly string[];
  /** How many vertebrae from the top render lit (`is-lit`) right now. */
  litCount?: number;
  /** Tighter spacing — the "guarded" thoracic look. */
  compact?: boolean;
  /** Render the central cord path (drawn in by scroll choreography). */
  withPath?: boolean;
  /** Render a glowing pulse halo on the FIRST vertebra (the C1 node). */
  topNode?: boolean;
  /** Render the traveling node circle (positioned by the lumbar journey). */
  travelNode?: boolean;
  className?: string;
  pathRef?: Ref<SVGPathElement>;
  nodeRef?: Ref<SVGCircleElement>;
};

export default function SpineColumn({
  count,
  colors,
  labels,
  litCount = 0,
  compact = false,
  withPath = true,
  topNode = false,
  travelNode = false,
  className,
  pathRef,
  nodeRef,
}: SpineColumnProps) {
  const spacing = columnSpacing(compact);
  const height = columnHeight(count, compact);
  const cx = COLUMN_CENTER_X;
  const vertebrae = Array.from({ length: count }, (_, i) => i);
  const firstY = vertebraCenterY(0, compact);
  const lastY = vertebraCenterY(count - 1, compact);

  return (
    <svg
      viewBox={`0 0 ${COLUMN_WIDTH} ${height}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* The cord — drawn in via stroke-dashoffset as the section reveals. */}
      {withPath ? (
        <path
          ref={pathRef}
          className="spine-path"
          d={`M ${cx} ${firstY} L ${cx} ${lastY}`}
          pathLength={1}
          stroke="color-mix(in srgb, var(--color-ember-400) 45%, transparent)"
          strokeWidth={3}
          strokeLinecap="round"
        />
      ) : null}

      {vertebrae.map((i) => {
        const y = vertebraCenterY(i, compact);
        // A gentle lateral curve so the column reads organic, not mechanical.
        const dx = Math.sin((i / Math.max(count - 1, 1)) * Math.PI) * 5;
        const lit = i < litCount;

        return (
          <g
            key={i}
            data-vtb={i}
            className={`vtb${lit ? " is-lit" : ""}`}
            style={{ "--v-color": colors[i] ?? colors[colors.length - 1] } as CSSProperties}
            transform={`translate(${cx + dx} ${y})`}
          >
            {/* Disc above this vertebra (between bodies). */}
            {i > 0 ? (
              <ellipse
                className="vtb-disc"
                cx={0}
                cy={-spacing / 2}
                rx={compact ? 20 : 26}
                ry={5}
              />
            ) : null}

            {/* Transverse processes (the side "wings"). */}
            <rect className="vtb-body" x={-62} y={-9} width={20} height={18} rx={8} />
            <rect className="vtb-body" x={42} y={-9} width={20} height={18} rx={8} />

            {/* Vertebral body. */}
            <rect
              className="vtb-body"
              x={-40}
              y={compact ? -15 : -20}
              width={80}
              height={compact ? 30 : 40}
              rx={13}
            />

            {labels?.[i] ? (
              <text
                className="vtb-label"
                x={0}
                y={6}
                textAnchor="middle"
                fontSize={17}
                fontWeight={700}
              >
                {labels[i]}
              </text>
            ) : null}

            {/* Pulsing halo on C1 — the bright tense node at the very top. */}
            {topNode && i === 0 ? (
              <>
                <circle
                  className="spine-pulse"
                  cx={0}
                  cy={0}
                  r={24}
                  fill="none"
                  stroke={colors[0]}
                  strokeWidth={2}
                  opacity={0.5}
                />
                <circle cx={0} cy={0} r={5} fill="#f5efe6" opacity={0.9} />
              </>
            ) : null}
          </g>
        );
      })}

      {/* Traveling node — moved down the cord by the scroll choreography. */}
      {travelNode ? (
        <circle
          ref={nodeRef}
          className="spine-node"
          cx={cx}
          cy={firstY}
          r={7}
          fill="#f3c98c"
          style={{ filter: "drop-shadow(0 0 8px #e9ab55)" }}
        />
      ) : null}
    </svg>
  );
}
