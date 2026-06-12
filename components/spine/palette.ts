/**
 * The pain → strength color arc, built from the design tokens in
 * app/globals.css: "inflamed" red at the tense top of the spine fading
 * into the confident "ember" gold at the bottom.
 *
 * Tune the journey by editing these hex stops (keep them warm and
 * restrained — this is a calm site, not an alarm).
 */

/** Stage 1 → L1 (inflamed) … Stage 5 → L5 (strong gold). */
export const LUMBAR_STOPS = [
  "#c5544a", // L1 — inflamed (= --color-inflamed-500)
  "#d0704c", // L2
  "#da894f", // L3
  "#e29a52", // L4
  "#e9ab55", // L5 — strong (= --color-ember-400)
] as const;

/** Cervical (hero): a bright tense node at C1, muted reds below it. */
export const CERVICAL_STOPS = [
  "#c5544a",
  "#9c5347",
  "#8f4d42",
  "#85493f",
  "#7d453c",
  "#76423a",
  "#704038",
] as const;

/** Thoracic (problem section): guarded, dim, barely-red. */
export const THORACIC_STOPS = [
  "#7d453c",
  "#79443b",
  "#75423a",
  "#714038",
  "#6d3e37",
  "#693d36",
  "#653b34",
  "#613a33",
] as const;

/** Sacrum (credibility): calm, warm, strong — solid gold foundation. */
export const SACRUM_STOPS = ["#e9ab55", "#e3a04f", "#dd9549"] as const;

/** Rail gradient ends (top of page → bottom of page). */
export const RAIL_FROM = "#c5544a";
export const RAIL_TO = "#e9ab55";
