# Back-Pain Coaching Website

A bilingual (Arabic-first 🇦🇪 / English) marketing & booking site for an
injury-management coaching business, built with **Next.js (App Router) +
TypeScript + Tailwind CSS** and ready to deploy on **Vercel**.

- `/ar` — Arabic version (default; `/` redirects here), full RTL layout
- `/en` — English version (LTR)

---

## 1. Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000> — you'll be redirected to the Arabic site at
`/ar`. The English site is at `/en`.

To create a production build:

```bash
npm run build
npm start
```

---

## 2. Where to edit your content (the important part)

**All editable text lives in the `content/` folder.** You never need to
touch a component to change copy.

| File             | What's inside                                                       |
| ---------------- | ------------------------------------------------------------------- |
| `content/site.ts` | **Global settings**: Calendly URL, domain, email, WhatsApp, social links, and your headline **stats** (300+ clients, 6–8 weeks, 1 surgery case). Edit a stat once here and it updates everywhere. |
| `content/ar.ts`   | Every Arabic word on the site (headlines, sections, testimonials, FAQ, disclaimer). |
| `content/en.ts`   | Every English word on the site.                                     |
| `content/types.ts`| The typed structure of the content (with comments explaining each field). |

If you remove or rename a field in one language, TypeScript will point out
exactly what needs fixing in the other — the two languages can never drift
out of sync silently.

### ➤ Your Calendly URL (required before launch)

Open **`content/site.ts`** and replace the placeholder:

```ts
calendlyUrl: "https://calendly.com/CALENDLY_URL",
// e.g. → "https://calendly.com/your-name/free-consultation"
```

That single value powers the embedded booking widget **and** the
"open in a new tab" fallback link.

### ➤ Your domain (for SEO)

Also in `content/site.ts`, replace:

```ts
siteUrl: "https://YOUR-DOMAIN.com",
```

This feeds the canonical URLs, Open Graph tags, `sitemap.xml` and
`robots.txt`. The site works before you set it — search/social previews
just look better after.

### ➤ Contact & social links

Still in `content/site.ts`: set your email, WhatsApp number
(international format), and replace the placeholder social URLs. Delete
any social entry you don't use — the footer adapts.

---

## 3. Replacing the placeholder testimonials

The five testimonial cards in `content/ar.ts` / `content/en.ts`
(`testimonials.items`) are **fictional samples** so you can see the
design — each card displays a visible *"Sample placeholder"* badge.

For each real client (with their permission):

1. Replace `name`, `before`, `after`, `quote` and `story` in **both**
   language files.
2. **Optional photo:** drop an image into `public/testimonials/` and set
   `photo: "/testimonials/filename.jpg"` on the card.
3. **Optional video:** set `videoUrl: "https://www.youtube.com/embed/VIDEO_ID"`
   (note: the *embed* URL, not the watch URL). The video slot appears on
   the card automatically.

When all cards hold real stories, remove the badge by deleting this block
in `components/TestimonialCarousel.tsx` (it's marked with a comment):

```tsx
{/* Placeholder badge — remove once this card holds a real client story ... */}
<p className="mb-4 inline-flex ...">{labels.placeholderNote}</p>
```

### The research citation

The credibility section contains a `[citation]` placeholder in
`credibility.researchNote` (both language files). Replace it with the
reference you choose — no study names or numbers were invented for you.

---

## 4. Deploy to Vercel

1. Push this repository to GitHub (already done if you're reading this on GitHub).
2. Go to [vercel.com/new](https://vercel.com/new), import the repository,
   and click **Deploy** — Vercel auto-detects Next.js; no configuration needed.
3. After the first deploy, add your custom domain under
   **Project → Settings → Domains**, then update `siteUrl` in
   `content/site.ts` and push again.

Every push to the production branch redeploys automatically.

---

## 5. Project structure

```
app/
  [locale]/layout.tsx   Fonts, <html lang/dir>, SEO metadata (per language)
  [locale]/page.tsx     Assembles the page from sections
  globals.css           Design tokens (colors/fonts) + shared styles
  sitemap.ts robots.ts  SEO files (driven by siteUrl)
components/             One file per section (Hero, Problem, Approach, …)
content/                ★ ALL editable text & settings live here
lib/locale.ts           Tiny locale helpers
```

### Color themes (the palette + the live theme picker)

The site's active theme is **Clay & Linen (طيني وكتاني)** — warm linen
surfaces, terracotta primary accent, sage-green secondary.

It ships with **10 swappable color themes** and a built-in picker: a
floating palette button that recolors the whole site **instantly** so you
can compare looks live. The picker is currently **switched off** for
visitors — flip `showThemePicker` to `true` in `content/site.ts` whenever
you want to browse themes again, and back to `false` for production.

**How it works.** Each theme is a set of CSS variables. The picker sets
`data-theme="<id>"` on `<html>` and those variables take over. Because
Tailwind v4 compiles colors to CSS-variable references, this re-themes
everything (text, surfaces, accents, borders, tints, glows) live. While the
picker is enabled, the choice is saved in the browser (localStorage) and
restored before paint; with the picker off, everyone gets the default.

| What | Where |
| ---- | ----- |
| Picker on/off switch | `showThemePicker` in `content/site.ts` |
| The 10 palettes (the actual colors) | `app/themes.css` — **generated**, don't hand-edit |
| Palette source (edit here, then regenerate) | `scripts/gen-themes.mjs` (incl. `DEFAULT_ID`) → run `npm run gen:themes` |
| The picker menu (names, preview swatches) | `content/themes.ts` (incl. `DEFAULT_THEME`) |
| Default theme's base tokens | `@theme` block in `app/globals.css` |
| Picker UI text (button label, heading) | `themePicker` in `content/ar.ts` / `content/en.ts` |

**Token roles** (identical in every theme): `ink-*` = surfaces
(`ink-950` page, `ink-900` cards), `sand-*` = text (`sand-100` strongest →
`sand-500` faintest), `ember-*` = primary accent (`ember-600` button base,
`ember-300` accent text), `clay-*` = secondary accent. There are also
`--t-*` tokens for translucent surfaces (borders, tints, the frosted header,
glows) — these are precomputed per theme by the generator so the build can't
freeze them.

**To tweak a theme or change the default:**

1. Edit the palette in `scripts/gen-themes.mjs` (each theme is one object of
   hex values), then run `npm run gen:themes` to rewrite `app/themes.css`.
2. To change the default theme: set `DEFAULT_ID` in `scripts/gen-themes.mjs`
   and `DEFAULT_THEME` in `content/themes.ts`, run `npm run gen:themes`,
   and mirror that theme's base colors in the `@theme` block of
   `app/globals.css` (so it shows before JavaScript runs).
3. To rename a theme or change its preview dots, edit `content/themes.ts`.

A few spots reference colors directly and aren't part of the live theming
(they match the default theme): the **favicon** (`app/icon.svg`), the browser
address-bar tint (`themeColor` in `app/[locale]/layout.tsx`), and the
**Calendly embed** colors (in `components/Booking.tsx`). Update those if you
change the default.

> Note: the token families are named after the site's original dark theme
> (`ink`/`sand`), but they're purely role-based now (surface / text / accent),
> so every theme — light or dark — uses the same names.

### RTL support

The Arabic site renders fully right-to-left via `<html dir="rtl">`. All
components use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `start-*`,
`text-start`, …) so the layout mirrors automatically — if you add new
markup, keep using logical utilities instead of `ml-*` / `left-*`.

---

## 6. A note on positioning (already reflected in the copy)

The site consistently presents the service as **coaching, not medical
care**: no diagnostic or treatment claims, an explicit "Is this medical
treatment?" FAQ, and a medical disclaimer in the footer. Please keep the
disclaimer and that FAQ item when editing content.
