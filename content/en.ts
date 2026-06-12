import type { SiteContent } from "./types";
import { siteConfig } from "./site";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ENGLISH CONTENT — every visible word of the English site lives here.
 *  Edit freely; the layout adapts automatically.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const en: SiteContent = {
  // ← Your brand name (shown in the header & footer) — change to yours
  brand: "The Back Coach",

  seo: {
    title: "The Back Coach | Disc & Lower-Back Pain Coaching — No Surgery",
    description:
      "Online coaching specialised in disc and lower-back pain. Learn to move without fear and get your life back — from a coach who fixed his own back without surgery. Book a free consultation call.",
    siteName: "The Back Coach",
  },

  nav: {
    links: [
      { label: "The Problem", href: "#problem" },
      { label: "My Approach", href: "#approach" },
      { label: "My Story", href: "#story" },
      { label: "Client Results", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Book your free call",
    languageToggle: "العربية",
    menuLabel: "Open menu",
  },

  hero: {
    eyebrow: "Online coaching for disc & lower-back pain",
    headline: "Stop fearing your back.\nGet your life back.",
    promise:
      "I help you beat disc and lower-back pain and return to the gym, your kids, and your normal life — without surgery, one safe step at a time.",
    cta: "Book a free consultation call",
    secondaryCta: "See how it works",
    ctaNote: "The call is completely free — no obligation whatsoever.",
  },

  problem: {
    eyebrow: "I know where you are right now",
    title: "You've tried everything… and you're still afraid to bend over",
    intro:
      "If you've found this page, you're probably not at the start of this journey. You're in the middle of it — tired, frustrated, and starting to lose hope.",
    tried: [
      {
        title: "Physiotherapy sessions",
        text: "Relief during the session… then the pain came back exactly as it was, or worse.",
      },
      {
        title: "Painkillers",
        text: "They silence the pain for a few hours — but they never teach your body to move safely again.",
      },
      {
        title: "Injections",
        text: "Promises of fast relief, until you realise the underlying problem hasn't moved an inch.",
      },
      {
        title: "Massage & rest",
        text: "The more you rest, the weaker your back gets — and the more you fear even the simplest movement.",
      },
    ],
    reality:
      "So now you think twice before bending down to tie your shoes. You're scared to pick up your child. You avoid the gym you used to love. And maybe someone told you surgery might be your only option — piling fear on top of fear.",
    turn: "Here's the truth: your body isn't “broken.” It just needs someone to teach it — calmly, with a plan — that movement is safe again.",
  },

  approach: {
    eyebrow: "My approach",
    title: "Five stages: pain-free first… then we build strength",
    intro:
      "No magic fixes, no random exercises off the internet. A clear method we move through together, stage by stage, at the pace your body accepts.",
    stages: [
      {
        name: "Assess",
        text: "We measure your current ranges of motion and how well you control your hips and trunk — so we know exactly where to start. No guessing.",
      },
      {
        name: "Correct",
        text: "Targeted mobility and stability work that releases stiffness and builds a safe base — always inside the range that doesn't provoke your pain.",
      },
      {
        name: "Master movement",
        text: "We re-teach your body proper movement patterns — how to bend, lift, sit and stand — until they become your new default.",
      },
      {
        name: "Load the range",
        text: "We add weight and resistance inside the ranges you fully control, turning your back from a weak point into a strong one.",
      },
      {
        name: "Rebuild workload",
        text: "We progressively raise your training volume until you're back to everything you used to do — the gym, playing with your kids, your life — with full confidence.",
      },
    ],
    principles: [
      {
        title: "Pain-free first… then load",
        text: "We don't chase “hard” exercises from day one. We secure pain-free movement first, then build strength on top of it.",
      },
      {
        title: "Teach your nervous system that movement is safe",
        text: "Fear keeps muscles guarded and pain alive. When your body trusts movement again, real progress begins.",
      },
    ],
  },

  credibility: {
    eyebrow: "Why this works",
    title: "Numbers from real experience, not a textbook",
    intro:
      "This isn't a theory I read somewhere — it's the result of years of work with people who were exactly where you are now.",
    stats: [
      {
        value: siteConfig.stats.clientsCoached,
        label: "clients coached through back and disc pain",
      },
      {
        value: `${siteConfig.stats.weeksToPainFree.en} weeks`,
        label: "average time to a pain-free life",
      },
      {
        value: siteConfig.stats.surgeryCases,
        label: "single client ever who ended up needing surgery",
      },
    ],
    researchNote:
      "And by the way — you're not a rare case. Research shows disc changes are remarkably common even in people with no pain at all, and many disc herniations resolve on their own over time. [citation]",
    honestNote:
      "To be clear: I'm not against doctors or physiotherapists — they're cautious because their job is to protect you. My job is different: I'm here to train you — to take you from “protected” to “strong.”",
  },

  story: {
    eyebrow: "My story",
    title: "I was where you are… and today my back is stronger than before the injury",
    paragraphs: [
      "Years ago, I was the person afraid to bend over. A real disc injury, MRI scans, and medical opinions hinting that surgery might be in my future. I tried the sessions, the painkillers, the rest — and every time, I ended up back at square one.",
      "At some point I decided to stop waiting for a ready-made fix and started researching for myself: anatomy, movement mechanics, pain science, and the experiences of everyone who had walked this road before me. I experimented on myself, got things wrong, adjusted, and tried again.",
      "The result? I returned to training, lifted heavier than ever before, and now live without fear — no surgery. Over time, my experience became a clear five-stage method, tested with hundreds of people who started exactly where I did.",
      "I'm not a doctor or a physiotherapist, and I'll never claim to be. I'm a coach who lived this problem from the inside and came out with a road map — and that road map is what I offer you.",
    ],
    pullQuote: "My back wasn't fixed by a ready-made cure — it was fixed by a plan, patience, and understanding.",
  },

  testimonials: {
    eyebrow: "Client results",
    title: "Real people who got their life back",
    intro:
      "Every story here started with the same fear you're feeling right now — and ended with a normal, pain-free life.",
    beforeLabel: "Before",
    afterLabel: "After",
    readMoreLabel: "Read the full story",
    placeholderNote: "Sample placeholder — to be replaced with a real client story",
    videoPlaceholderLabel: "Reserved slot for a client video testimonial",
    /*
     * ⚠️ Every card below is a PLACEHOLDER — these are NOT real clients.
     * Replace them with your actual client stories (with their permission),
     * then remove the placeholder badge (see README).
     */
    items: [
      {
        name: "Ahmed, 34, office worker",
        before:
          "Two years of physio sessions and painkillers. Afraid to pick up his daughter; told surgery was “on the table.”",
        after: "Pain-free in 7 weeks — lifts his daughter without a second thought.",
        quote: "“First time in two years I bent down without doing the maths first.”",
        story:
          "Ahmed had tried everything before he reached me: sessions, injections, back braces. What hurt most wasn't the disc — it was that he'd stopped carrying his daughter for fear of “one wrong move.” We started with a simple assessment, then weeks of corrective work, then gradual loading. In week seven he sent me a video lifting her over his head.",
        // photo: "/testimonials/ahmed.jpg",   ← add a client photo here (optional)
        // videoUrl: "https://www.youtube.com/embed/VIDEO_ID", ← testimonial video (optional)
      },
      {
        name: "Sara, 29, mother of two",
        before:
          "Lower-back pain since her second delivery. Massage and rest changed nothing; constantly scared of carrying her kids.",
        after: "Carrying both kids and walking daily again within 6 weeks.",
        quote: "“Turns out the problem was never my back… it was my fear of it.”",
        story:
          "Sara was convinced her back was “finished” after childbirth. Everything she'd tried revolved around rest — nobody had taught her how to move again. We built trunk and hip stability, then trained proper lifting patterns using her real daily movements: picking up a child, leaning over the crib, grocery bags. Today she calls her back “the strongest part of me.”",
      },
      {
        name: "Khaled, 41, gym-goer",
        before:
          "Herniated a disc on a deadlift. Quit the gym for a full year, terrified of re-injury.",
        after: "Back to deadlifting — heavier than before the injury — in 10 weeks.",
        quote: "“I came back to the bar… and the fear didn't come back with me.”",
        story:
          "Khaled didn't need another person telling him “don't lift” — he'd heard it plenty. He needed a plan to get back to the bar safely. We started inside his pain-free range, rebuilt the hinge from zero, and added weight centimetre by centimetre. His last video: a deadlift heavier than any number he'd hit before the injury.",
      },
      {
        name: "Mariam, 38, business owner",
        before:
          "Long desk hours, chronic pain, and two injections that changed nothing. She was running meetings standing up because sitting hurt too much.",
        after: "Full pain-free workdays within 8 weeks — and travelling without worry.",
        quote: "“I thought my job was the problem. Turns out my body just wasn't ready for it.”",
        story:
          "Mariam believed the fix was a more expensive chair or a standing desk. The truth: her body had lost the capacity to tolerate long sitting. We built a short routine that fit her packed calendar — assessment, a few minutes of corrective work a day, then progressive loading. Today she flies to conferences without planning around her back.",
      },
      {
        name: "Youssef, 25, runner",
        before:
          "Disc pain stopped him running for six months. Tried injections and rest; was told to “forget the marathon.”",
        after: "Finished his first pain-free 10K after 9 weeks on the program.",
        quote: "“They told me to forget running. Today I run more than before the injury.”",
        story:
          "For Youssef, the hardest part wasn't the pain — it was the idea that his identity as an athlete was over at 25. We rebuilt his base: hip control, trunk stability, then a measured, gradual return to running. After his first race back he sent me a photo of the medal with one word under it: “Back.”",
      },
    ],
    cta: "Book your free consultation",
    prevLabel: "Previous testimonial",
    nextLabel: "Next testimonial",
  },

  booking: {
    eyebrow: "The first step",
    title: "Book your free consultation call",
    intro:
      "A calm, honest call between the two of us — I hear your full story and tell you frankly whether my method fits your situation or not.",
    expectations: [
      "You tell me your story: what you've tried, and what scares you today.",
      "I explain how the five stages apply to your specific situation.",
      "You leave the call with clear next steps — whether we work together or not.",
    ],
    freeNote: "The call is 100% free — no obligation, and no pressure to continue.",
    openInNewTab: "Open the booking page in a new tab",
    iframeTitle: "Free consultation call booking form",
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions on your mind right now",
    items: [
      {
        question: "Is this safe for my condition?",
        answer:
          "Safety is the foundation of the entire method, not an add-on. We never add load before securing pain-free movement, and every stage is built on mastering the one before it — at the pace your body accepts, not the pace of a pre-made schedule. And if our first call suggests your situation needs a medical opinion first, I'll tell you that honestly.",
      },
      {
        question: "I've tried everything before you… why would this work?",
        answer:
          "Because most of what you've tried treated the symptom: a session that soothes, a pill that numbs, an injection that calms. None of them trained your body to move properly and then rebuilt its capacity step by step. That's exactly what we do here — and it's the piece that was missing from everything you've tried.",
      },
      {
        question: "Do I need a diagnosis or an MRI before we start?",
        answer:
          "Not necessarily. We start from a practical assessment of your movement and current capacity, because the plan is built on what your body can do today — not on a scan alone. If you already have reports or imaging, great — I'll review them to understand the full picture. And if anything in your case suggests you should be medically checked first, I'll ask you to see a doctor before we begin.",
      },
      {
        question: "How long until I feel better?",
        answer:
          "On average, my clients reach a pain-free life in 6 to 8 weeks, and many feel a clear difference within the first two. But to be honest with you: every body is different — how long you've had the injury, your fitness level, and your consistency all matter. What I promise you is a clear path where you know exactly where you stand every single week.",
      },
      {
        question: "Is this medical treatment?",
        answer:
          "No — and I make this point with complete clarity, always. I'm a coach, not a doctor or physiotherapist. What I provide is coaching and movement education — not diagnosis, not medical treatment, and not a substitute for either. I work with you as someone who lived this exact problem and came out of it with a proven method. If you ever need a medical opinion along the way, I'll be the first to tell you to get one.",
      },
    ],
  },

  spine: {
    railLabel: "Your journey down the spine",
    nodes: [
      { href: "#hero", label: "The start" },
      { href: "#problem", label: "The problem" },
      { href: "#approach", label: "My approach" },
      { href: "#credibility", label: "The foundation" },
      { href: "#story", label: "My story" },
      { href: "#testimonials", label: "Client results" },
      { href: "#booking", label: "Book your call" },
      { href: "#faq", label: "FAQ" },
    ],
    vertebraLabels: ["L1", "L2", "L3", "L4", "L5"],
    lumbarCaption: "The lumbar vertebrae L1–L5 — where strength is rebuilt, one vertebra at a time.",
    sacrumCaption: "The sacrum — the foundation everything rests on.",
  },

  finalCta: {
    title: "Your first step doesn't take much courage — just one call",
    text: "One free call could be the difference between another year of fear… and getting your life back.",
    cta: "Book your free call now",
  },

  footer: {
    tagline: "Online coaching for disc & lower-back pain — from Dubai to anywhere in the world.",
    contactTitle: "Get in touch",
    followTitle: "Follow me",
    disclaimerTitle: "Important note",
    disclaimer:
      "This website and everything it offers is a coaching and movement-education service, not a medical service. I am not a doctor or physiotherapist, and nothing here is a diagnosis, medical treatment, or a substitute for professional medical advice. Consult your doctor before starting any training program, especially if you have an existing medical condition.",
    rights: "All rights reserved",
  },
};
