/**
 * Generates app/themes.css from the palette data below.
 *
 * Why a generator: Tailwind v4's compiler (Lightning CSS) folds
 * `color-mix(var(--x) N%, transparent)` into a static hex at build time,
 * which would freeze translucent surfaces (borders, tints, the frosted
 * header, glows) on a single theme. So instead we precompute those
 * translucent values as 8-digit-hex variables PER THEME and reference them
 * as bare `var(--t-*)`, which the compiler leaves alone — keeping them live.
 *
 * Run with:  node scripts/gen-themes.mjs
 * Edit a base color here, re-run, and themes.css is rewritten.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** percentage → two-hex alpha suffix */
const a = (p) =>
  Math.round((p / 100) * 255)
    .toString(16)
    .padStart(2, "0");

/** translucent token recipe: [cssVar, baseKey, alpha%] */
const TRANSLUCENT = [
  ["--t-line", "sand100", 12], // hairline borders
  ["--t-line-2", "sand100", 22], // stronger borders
  ["--t-accent", "ember400", 32], // accent borders
  ["--t-tint", "ember400", 9], // faint accent fill
  ["--t-tint-2", "ember400", 15], // stronger accent fill
  ["--t-neutral", "sand100", 10], // neutral chip fill
  ["--t-neutral-2", "sand100", 22], // stronger neutral fill
  ["--t-overlay", "ink950", 86], // frosted header/menu
  ["--t-glow-1", "ember400", 20], // primary decorative glow
  ["--t-glow-2", "clay400", 16], // secondary decorative glow
];

/** The site's default theme. Keep in sync with DEFAULT_THEME in
 *  content/themes.ts and the @theme block in app/globals.css. */
const DEFAULT_ID = "clay";

// Base palette for each theme. Keep in sync with content/themes.ts swatches.
const THEMES = [
  { id: "eucalyptus", scheme: "light", c: { ink950:"#f1f3ee",ink900:"#fbfcf9",ink800:"#e6eae0",ink700:"#dbe0d2",ink600:"#c8d1bd",sand100:"#232a22",sand200:"#333b31",sand300:"#474f43",sand400:"#5c6356",sand500:"#79806f",ember300:"#3f7a5f",ember400:"#5a9e7c",ember500:"#3c7a5d",ember600:"#2f6149",clay300:"#f0a98a",clay400:"#e08763",clay500:"#c25f3d",clay600:"#9c4a2e",onAccent:"#f5f8f2" }, comment:"Eucalyptus — calm spa green on warm white (DEFAULT)" },
  { id: "sage", scheme: "light", c: { ink950:"#f4f1e8",ink900:"#fdfcf7",ink800:"#ece6d6",ink700:"#e2dbc8",ink600:"#d3c9b2",sand100:"#2a2c20",sand200:"#3a3c2d",sand300:"#4f5240",sand400:"#646753",sand500:"#7f8169",ember300:"#5a7a2e",ember400:"#7fa24a",ember500:"#5f8233",ember600:"#4a6826",clay300:"#e6a973",clay400:"#d4823f",clay500:"#b15f22",clay600:"#8d4916",onAccent:"#f6f4ea" }, comment:"Sage & Cream — warm cream, olive sage, terracotta" },
  { id: "clay", scheme: "light", c: { ink950:"#f3eee6",ink900:"#fcf8f1",ink800:"#ebe3d6",ink700:"#e1d7c6",ink600:"#d2c4ad",sand100:"#2d271f",sand200:"#3d362c",sand300:"#534a3d",sand400:"#685e4e",sand500:"#847864",ember300:"#b65a31",ember400:"#cf7440",ember500:"#b15a2c",ember600:"#934821",clay300:"#9fb37a",clay400:"#7f9a55",clay500:"#5f7a37",clay600:"#4b6128",onAccent:"#f7f1e8" }, comment:"Clay & Linen — warm linen, terracotta primary, sage secondary" },
  { id: "ocean", scheme: "light", c: { ink950:"#f1efe7",ink900:"#fbfaf4",ink800:"#e7e3d6",ink700:"#dcd7c6",ink600:"#cdc6b0",sand100:"#232825",sand200:"#333b37",sand300:"#485049",sand400:"#5c655d",sand500:"#788177",ember300:"#0f7d80",ember400:"#169a9c",ember500:"#0d787a",ember600:"#0a5f61",clay300:"#f0a085",clay400:"#e27a5c",clay500:"#c25738",clay600:"#9c4528",onAccent:"#f2f9f8" }, comment:"Ocean & Sand — warm sand, deep teal, coral" },
  { id: "blush", scheme: "light", c: { ink950:"#f5f0ee",ink900:"#fdf9f8",ink800:"#ece2e0",ink700:"#e2d6d3",ink600:"#d3c2bf",sand100:"#2a2227",sand200:"#3a3036",sand300:"#4f4349",sand400:"#64565d",sand500:"#807079",ember300:"#8a3d6b",ember400:"#a8527f",ember500:"#863a66",ember600:"#6d2f53",clay300:"#e6a0a8",clay400:"#d27c86",clay500:"#b25a64",clay600:"#8f4650",onAccent:"#f9f0f4" }, comment:"Blush & Plum — soft warm white, plum, dusty rose" },
  { id: "honey", scheme: "light", c: { ink950:"#f1efe9",ink900:"#faf9f4",ink800:"#e6e2d8",ink700:"#dcd6c9",ink600:"#cbc3b1",sand100:"#28261f",sand200:"#38352c",sand300:"#4d4a3f",sand400:"#625e50",sand500:"#7d786a",ember300:"#9a6b1f",ember400:"#c08a2e",ember500:"#9c6e1c",ember600:"#7d5715",clay300:"#9bb07e",clay400:"#7c965a",clay500:"#5e773c",clay600:"#495e2e",onAccent:"#faf6ec" }, comment:"Honey & Stone — greige stone, honey bronze, sage" },
  { id: "slate", scheme: "light", c: { ink950:"#eef0f3",ink900:"#fafbfc",ink800:"#e2e6ec",ink700:"#d6dbe3",ink600:"#c2c9d4",sand100:"#1f242b",sand200:"#2e3640",sand300:"#434c57",sand400:"#56606c",sand500:"#727c89",ember300:"#3a5bb0",ember400:"#4f73cf",ember500:"#39579f",ember600:"#2c4683",clay300:"#f0bf72",clay400:"#e0a23f",clay500:"#bd7f1f",clay600:"#976416",onAccent:"#f3f6fb" }, comment:"Slate & Sky — cool light grey-blue, deep indigo, warm amber" },
  { id: "midnight", scheme: "dark", c: { ink950:"#12160f",ink900:"#1a1f16",ink800:"#232a1d",ink700:"#2f3727",ink600:"#44503a",sand100:"#f0f2e9",sand200:"#dfe3d4",sand300:"#c4cbb5",sand400:"#9aa389",sand500:"#79826a",ember300:"#9fd48a",ember400:"#7fc065",ember500:"#6fb456",ember600:"#5aa544",clay300:"#f0c089",clay400:"#e3a45f",clay500:"#d18a40",clay600:"#b06f2c",onAccent:"#11200c" }, comment:"Midnight Sage — deep charcoal-green, bright sage, warm sand (DARK)" },
  { id: "espresso", scheme: "dark", c: { ink950:"#15110c",ink900:"#1d1812",ink800:"#271f17",ink700:"#33291f",ink600:"#4a3c2c",sand100:"#f5efe3",sand200:"#e6dccb",sand300:"#cdbfa8",sand400:"#a08f76",sand500:"#7d6e58",ember300:"#f0c474",ember400:"#e3aa43",ember500:"#d2962f",ember600:"#c08526",clay300:"#e9a986",clay400:"#d6855b",clay500:"#c06c40",clay600:"#a0552e",onAccent:"#1a130a" }, comment:"Espresso & Gold — deep warm brown, gold, cream (DARK)" },
  { id: "forest", scheme: "dark", c: { ink950:"#0c130f",ink900:"#121b15",ink800:"#19251c",ink700:"#243325",ink600:"#38493a",sand100:"#eaf1ea",sand200:"#d4e0d5",sand300:"#b3c4b4",sand400:"#8a9b8b",sand500:"#6a7a6b",ember300:"#5fd39b",ember400:"#3cc084",ember500:"#2fae75",ember600:"#24985f",clay300:"#f0c685",clay400:"#e2a857",clay500:"#cf8e3a",clay600:"#ad7228",onAccent:"#06160d" }, comment:"Forest Noir — very deep green-black, emerald, warm amber (DARK)" },
];

const baseLookup = (c) => ({
  ink950: c.ink950, sand100: c.sand100, ember400: c.ember400, clay400: c.clay400,
});

function baseVars(c) {
  return [
    `    --color-ink-950: ${c.ink950};`,
    `    --color-ink-900: ${c.ink900};`,
    `    --color-ink-800: ${c.ink800};`,
    `    --color-ink-700: ${c.ink700};`,
    `    --color-ink-600: ${c.ink600};`,
    `    --color-sand-100: ${c.sand100};`,
    `    --color-sand-200: ${c.sand200};`,
    `    --color-sand-300: ${c.sand300};`,
    `    --color-sand-400: ${c.sand400};`,
    `    --color-sand-500: ${c.sand500};`,
    `    --color-ember-300: ${c.ember300};`,
    `    --color-ember-400: ${c.ember400};`,
    `    --color-ember-500: ${c.ember500};`,
    `    --color-ember-600: ${c.ember600};`,
    `    --color-clay-300: ${c.clay300};`,
    `    --color-clay-400: ${c.clay400};`,
    `    --color-clay-500: ${c.clay500};`,
    `    --color-clay-600: ${c.clay600};`,
    `    --color-on-accent: ${c.onAccent};`,
  ].join("\n");
}

function translucentVars(c, indent) {
  const base = baseLookup(c);
  return TRANSLUCENT.map(
    ([name, key, pct]) => `${indent}${name}: ${base[key]}${a(pct)};`,
  ).join("\n");
}

let out = `/* ════════════════════════════════════════════════════════════════════════
   COLOR THEMES  —  GENERATED FILE. Do not edit by hand.
   Edit palettes in scripts/gen-themes.mjs, then run: node scripts/gen-themes.mjs
   ────────────────────────────────────────────────────────────────────────
   The theme picker (components/ThemeSwitcher.tsx) sets data-theme="<id>" on
   <html> and these variables take over instantly — no rebuild needed.

   --color-*  base palette (surfaces=ink, text=sand, accents=ember/clay)
   --t-*      precomputed translucent surfaces (borders, tints, overlay, glow)
              — kept as literal 8-digit hex so the build never folds them.
   ════════════════════════════════════════════════════════════════════════ */

/* Default-theme translucent tokens (apply before any data-theme is set;
   base --color-* defaults live in the @theme block of globals.css). */
:root {
${translucentVars(THEMES.find((t) => t.id === DEFAULT_ID).c, "  ")}
}
`;

for (const t of THEMES) {
  out += `
/* ── ${t.comment} ── */
[data-theme="${t.id}"] {
  color-scheme: ${t.scheme};
${baseVars(t.c)}
${translucentVars(t.c, "  ")}
}
`;
}

writeFileSync(join(__dirname, "..", "app", "themes.css"), out);
console.log(`Wrote app/themes.css (${THEMES.length} themes).`);
