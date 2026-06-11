/**
 * ─────────────────────────────────────────────────────────────────────────
 *  GLOBAL SITE SETTINGS — edit these first.
 * ─────────────────────────────────────────────────────────────────────────
 * Everything here is shared between the Arabic and English versions.
 * Language-specific text lives in `content/ar.ts` and `content/en.ts`.
 */

export const siteConfig = {
  /**
   * ➤ YOUR CALENDLY LINK — replace the placeholder below with your real
   *   scheduling link, e.g. "https://calendly.com/your-name/free-consultation"
   */
  calendlyUrl: "https://calendly.com/CALENDLY_URL",

  /**
   * ➤ YOUR DOMAIN — used for SEO tags (canonical URLs, Open Graph, sitemap).
   *   Replace with your real domain once you have one, e.g. "https://example.com".
   *   The site works fine before you do this; search previews just look better after.
   */
  siteUrl: "https://YOUR-DOMAIN.com",

  /** ➤ Contact details shown in the footer. */
  contact: {
    email: "hello@example.com", // ← replace with your email
    whatsapp: "+971500000000", // ← replace with your WhatsApp number (international format)
    location: { ar: "دبي، الإمارات", en: "Dubai, UAE" },
  },

  /**
   * ➤ Social links shown in the footer. Replace the placeholder URLs.
   *   Remove any entry you don't use — the footer adapts automatically.
   */
  socials: [
    { name: "Instagram", url: "https://instagram.com/YOUR_HANDLE" },
    { name: "YouTube", url: "https://youtube.com/@YOUR_HANDLE" },
    { name: "TikTok", url: "https://tiktok.com/@YOUR_HANDLE" },
  ],

  /**
   * ➤ HEADLINE STATS — the numbers used across the site (credibility section
   *   and the social-proof strip above the testimonials). Edit once, updates
   *   everywhere. Labels for these live in the language files.
   */
  stats: {
    clientsCoached: "300+",
    weeksToPainFree: { ar: "6–8", en: "6–8" },
    surgeryCases: "1",
  },
} as const;
