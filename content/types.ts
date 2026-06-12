/**
 * Shape of all editable site content.
 *
 * Every word visible on the website lives in `content/ar.ts` (Arabic) and
 * `content/en.ts` (English), both typed by this interface — so if you edit
 * one language, TypeScript will remind you which fields exist in the other.
 */

export type Locale = "ar" | "en";

export interface NavContent {
  /** Labels for the sticky header navigation. Each links to a section id. */
  links: { label: string; href: string }[];
  /** Text on the header CTA button. */
  cta: string;
  /** Label of the language-switch button (shows the OTHER language name). */
  languageToggle: string;
  /** Accessible label for the mobile menu button. */
  menuLabel: string;
}

export interface HeroContent {
  /** Small line above the headline (e.g. who this is for). */
  eyebrow: string;
  /** The big headline. Use `\n` to force a line break. */
  headline: string;
  /** One-line promise under the headline. */
  promise: string;
  /** Primary call-to-action button text. */
  cta: string;
  /** Secondary, lower-commitment link (scrolls to the method). */
  secondaryCta: string;
  /** Tiny reassurance line under the CTA (e.g. "Free — no obligation"). */
  ctaNote: string;
}

export interface ProblemContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** The things they've already tried that didn't stick. */
  tried: { title: string; text: string }[];
  /** The empathetic "this is where you are now" closing paragraph. */
  reality: string;
  /** The turn: one hopeful line that bridges into the method. */
  turn: string;
}

export interface ApproachContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** The 5 stages, in order. Kept high-level on purpose. */
  stages: { name: string; text: string }[];
  /** The two framing principles shown as a highlight. */
  principles: { title: string; text: string }[];
}

export interface CredibilityContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** Headline stats. `value` is the big number, `label` the description. */
  stats: { value: string; label: string }[];
  /**
   * Short research note. Keep the "[citation]" placeholder until you add
   * a real reference — do not invent study names or numbers.
   */
  researchNote: string;
  /** Honest framing about doctors/physios (never attack them). */
  honestNote: string;
}

export interface StoryContent {
  eyebrow: string;
  title: string;
  /** Story paragraphs, rendered in order. */
  paragraphs: string[];
  /** Short pull-quote rendered large beside the story. */
  pullQuote: string;
}

export interface Testimonial {
  /**
   * PLACEHOLDER — replace with a real client (with their permission).
   * `name` example: "Ahmed, 34, office worker".
   */
  name: string;
  /** Where they started: what they'd tried, how scared they were. */
  before: string;
  /** The outcome: back to gym / lifting kids / pain-free in X weeks. */
  after: string;
  /** Short quote shown prominently on the card. */
  quote: string;
  /** Longer story revealed under "read more". */
  story: string;
  /**
   * Optional client photo. Put the image in /public/testimonials/ and set
   * e.g. "/testimonials/ahmed.jpg". Leave undefined to show initials.
   */
  photo?: string;
  /**
   * Optional video testimonial. Set to a YouTube EMBED url
   * (e.g. "https://www.youtube.com/embed/VIDEO_ID") to show a video slot
   * on the card. Leave undefined to hide it.
   */
  videoUrl?: string;
}

export interface TestimonialsContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** Labels for the before → after framing on each card. */
  beforeLabel: string;
  afterLabel: string;
  readMoreLabel: string;
  /** Note shown on placeholder cards (delete when real content is in). */
  placeholderNote: string;
  videoPlaceholderLabel: string;
  items: Testimonial[];
  cta: string;
  /** Accessible labels for the mobile carousel buttons. */
  prevLabel: string;
  nextLabel: string;
}

export interface BookingContent {
  eyebrow: string;
  title: string;
  intro: string;
  /** Bullet points: what happens on the call. */
  expectations: string[];
  /** "The call is free" reassurance line. */
  freeNote: string;
  /** Fallback button text if the embed is blocked/slow. */
  openInNewTab: string;
  /** Accessible title for the Calendly iframe. */
  iframeTitle: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQContent {
  eyebrow: string;
  title: string;
  items: FAQItem[];
}

export interface FooterContent {
  /** Short one-line description under the brand name. */
  tagline: string;
  contactTitle: string;
  followTitle: string;
  /** The medical disclaimer. Required — do not remove. */
  disclaimerTitle: string;
  disclaimer: string;
  rights: string;
}

export interface FinalCTAContent {
  title: string;
  text: string;
  cta: string;
}

export interface SpineContent {
  /** Accessible name of the spine progress rail (a <nav> landmark). */
  railLabel: string;
  /**
   * Stops on the spine progress rail, top (hero) to bottom (FAQ).
   * Each links to a section id and lights up as the visitor passes it.
   */
  nodes: { href: string; label: string }[];
  /** Labels shown inside the five lumbar vertebrae (Stage 1 → L1 … Stage 5 → L5). */
  vertebraLabels: string[];
  /** Caption under the lumbar spine figure in the approach section. */
  lumbarCaption: string;
  /** Caption under the sacrum ("the foundation") figure in the credibility section. */
  sacrumCaption: string;
}

export interface SEOContent {
  /** <title> of the page (also used for Open Graph). */
  title: string;
  /** Meta description (also used for Open Graph). */
  description: string;
  /** Open Graph site name. */
  siteName: string;
}

export interface SiteContent {
  /** Brand name as shown in the header & footer. */
  brand: string;
  seo: SEOContent;
  nav: NavContent;
  hero: HeroContent;
  problem: ProblemContent;
  approach: ApproachContent;
  credibility: CredibilityContent;
  story: StoryContent;
  testimonials: TestimonialsContent;
  booking: BookingContent;
  faq: FAQContent;
  finalCta: FinalCTAContent;
  /** Labels for the decorative "scroll down the spine" experience. */
  spine: SpineContent;
  footer: FooterContent;
}
