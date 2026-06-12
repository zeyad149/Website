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

### Design tokens (the palette)

The site uses a **light, warm "wellness / longevity" palette** — cream
surfaces, deep charcoal-green text, a sage/olive-green primary accent and a
terracotta secondary accent. All colors live in one place: the `@theme`
block at the top of `app/globals.css`. Change a hex value there and the
whole site follows.

| Token family | Role | Notes |
| ------------ | ---- | ----- |
| `ink-*`    | Surfaces (cream → near-white) | `ink-950` = page background, `ink-900` = cards. |
| `sand-*`   | Text (deep charcoal-green)    | `sand-100` = strongest (headings) → `sand-500` = faintest. |
| `ember-*`  | Primary accent (sage green)   | `ember-300` is tuned dark enough to read as text on cream; `ember-400` is a vivid sage for tints/borders; `ember-600` is the button base. |
| `clay-*`   | Secondary accent (terracotta) | Used for the highlighted hero words; readable warm orange. |

> The token families are named after the original dark theme (`ink`/`sand`),
> but now hold the light-palette values — so every existing utility class
> keeps working. If you want a different mood, the fastest lever is the four
> `ember-*` (green) and `clay-*` (terracotta) values.

A couple of spots also reference these colors directly and are worth knowing
about if you re-theme: the **favicon** (`app/icon.svg`), the browser
address-bar tint (`themeColor` in `app/[locale]/layout.tsx`), and the
**Calendly embed** colors (passed in the iframe URL in
`components/Booking.tsx`).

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
