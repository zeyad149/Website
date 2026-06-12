/**
 * ─────────────────────────────────────────────────────────────────────────
 *  COLOR THEMES — the registry behind the floating theme picker.
 * ─────────────────────────────────────────────────────────────────────────
 * The ACTUAL colors live in `app/themes.css` (one `[data-theme="<id>"]`
 * block each). This file is just the menu: which themes exist, what to call
 * them, and three swatch colors to preview each one as little dots.
 *
 * To add a theme:
 *   1. add a `[data-theme="myid"] { … }` block in app/themes.css,
 *   2. add an entry below with the same `id`.
 * To change the default, set DEFAULT_THEME (and mirror its values in the
 * `@theme` block of app/globals.css so it shows before JS runs).
 */

export type ThemeId =
  | "eucalyptus"
  | "sage"
  | "clay"
  | "ocean"
  | "blush"
  | "honey"
  | "slate"
  | "midnight"
  | "espresso"
  | "forest";

export interface ThemeMeta {
  id: ThemeId;
  /** Display name per language. */
  label: { ar: string; en: string };
  /** Whether this is a dark theme (used to label it in the picker). */
  dark?: boolean;
  /**
   * Preview swatches shown in the picker: [page background, primary accent,
   * secondary accent]. Keep these in sync with the theme's values in
   * app/themes.css (page bg = ink-950, primary = ember-400, secondary = clay-400).
   */
  swatches: [string, string, string];
}

/** The theme applied before anyone picks one. */
export const DEFAULT_THEME: ThemeId = "eucalyptus";

/** localStorage key the picker uses to remember the choice. */
export const THEME_STORAGE_KEY = "theme";

export const themes: ThemeMeta[] = [
  {
    id: "eucalyptus",
    label: { ar: "أوكالبتوس", en: "Eucalyptus" },
    swatches: ["#f1f3ee", "#5a9e7c", "#e08763"],
  },
  {
    id: "sage",
    label: { ar: "حكيم وكريمي", en: "Sage & Cream" },
    swatches: ["#f4f1e8", "#7fa24a", "#d4823f"],
  },
  {
    id: "clay",
    label: { ar: "طيني وكتاني", en: "Clay & Linen" },
    swatches: ["#f3eee6", "#cf7440", "#7f9a55"],
  },
  {
    id: "ocean",
    label: { ar: "محيط ورمل", en: "Ocean & Sand" },
    swatches: ["#f1efe7", "#169a9c", "#e27a5c"],
  },
  {
    id: "blush",
    label: { ar: "وردي وبرقوقي", en: "Blush & Plum" },
    swatches: ["#f5f0ee", "#a8527f", "#d27c86"],
  },
  {
    id: "honey",
    label: { ar: "عسلي وحجري", en: "Honey & Stone" },
    swatches: ["#f1efe9", "#c08a2e", "#7c965a"],
  },
  {
    id: "slate",
    label: { ar: "إردوازي وسماوي", en: "Slate & Sky" },
    swatches: ["#eef0f3", "#4f73cf", "#e0a23f"],
  },
  {
    id: "midnight",
    label: { ar: "حكيم ليلي", en: "Midnight Sage" },
    dark: true,
    swatches: ["#12160f", "#7fc065", "#e3a45f"],
  },
  {
    id: "espresso",
    label: { ar: "إسبريسو وذهبي", en: "Espresso & Gold" },
    dark: true,
    swatches: ["#15110c", "#e3aa43", "#d6855b"],
  },
  {
    id: "forest",
    label: { ar: "غابة داكنة", en: "Forest Noir" },
    dark: true,
    swatches: ["#0c130f", "#3cc084", "#e2a857"],
  },
];
