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

### The spine scroll system

The page reads as a journey **down a human spine** — pain at the top,
strength at the bottom. It is a *progressive enhancement*: the content is
identical with it on or off.

| Piece | Where | What it does |
| ----- | ----- | ------------ |
| Progress rail | `components/spine/SpineRail.tsx` | Thin fixed track on the inline-start edge (mirrors in RTL). Fills red→gold as you scroll; a glowing node travels down it. On `md+` each stop is a clickable link to its section; on phones it's a slim non-interactive indicator. |
| Cervical segment | `components/spine/DecorativeSpine.tsx` (in `Hero`) | Tense top of the spine with a pulsing red node at C1. |
| Thoracic segment | same (in `Problem`) | Guarded, tight, dim column (wide screens only). |
| **Lumbar journey** | `components/spine/LumbarJourney.tsx` (in `Approach`) | The centerpiece: Stage 1→L1 … Stage 5→L5. On desktop a lumbar figure pins gently (CSS `position: sticky` — scrolling is never hijacked) while the stage cards scroll past; each card lights its vertebra, colors running inflamed-red→gold. A node travels the cord, scrubbed to scroll. On mobile every card has its own mini-vertebra badge that lights the same way. |
| Sacrum | `DecorativeSpine` (in `Credibility`) | "The foundation" — calm gold base; the stats count up on reveal (`CountUpStat.tsx`). |
| SVG primitive | `components/spine/SpineColumn.tsx` | Every vertebra is its own `<g class="vtb">` with its target color in `--v-color`; lighting one up is just toggling the `is-lit` class. The cord draws in via `stroke-dashoffset` (`pathLength=1`). |

**Tuning it:**

- **Colors** — the pain→strength stops live in `components/spine/palette.ts`
  (built from the tokens in `globals.css`; `--color-inflamed-*` is the
  restrained red used only at the top).
- **Rail stops & labels** — `spine.nodes` in `content/ar.ts` / `content/en.ts`;
  vertebra labels and figure captions are in the same `spine` block.
- **When a stage lights up** — the `start: "top 62%"` line in
  `LumbarJourney.tsx` (lower % = lights later).
- **Draw-in feel** — durations/eases in `DecorativeSpine.tsx`.

**Guarantees (by design):**

- `prefers-reduced-motion`: no spine animation at all — figures render fully
  drawn and lit, the traveling nodes are hidden, and the site falls back to
  its static reveals. (The rail still tracks scroll position 1:1, like a
  scrollbar — no autonomous motion.)
- **No JS**: every figure server-renders in its calm final state; nothing
  is hidden behind JavaScript.
- **Performance**: GSAP + ScrollTrigger load as one lazy code-split chunk
  after hydration (the rail itself is plain rAF, so it works instantly);
  all per-frame updates are transform / clip-path / stroke-dashoffset.
- **Accessibility**: every figure is `aria-hidden` decoration; the rail is a
  labelled `<nav>` whose links are real anchors; stat count-ups keep the
  real value for screen readers.

### Design tokens

Colors live at the top of `app/globals.css` (`@theme` block):
`ink` (dark backgrounds), `sand` (warm text), `ember` (amber accent).
Change a hex value there and the whole site follows.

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
