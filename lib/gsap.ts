/**
 * Lazy, memoised loader for GSAP + ScrollTrigger.
 *
 * GSAP is only ever loaded through this function, so it ships as one
 * code-split chunk that downloads after hydration — the page content never
 * waits for it. Every spine component awaits loadGsap() and quietly falls
 * back to a static presentation if it rejects (offline, blocked, …).
 */

export type GsapBundle = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let bundle: Promise<GsapBundle> | null = null;

export function loadGsap(): Promise<GsapBundle> {
  bundle ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
    ([gsapModule, stModule]) => {
      gsapModule.gsap.registerPlugin(stModule.ScrollTrigger);
      return { gsap: gsapModule.gsap, ScrollTrigger: stModule.ScrollTrigger };
    },
  );
  return bundle;
}

/** True when the user asked the OS for reduced motion — we honour it fully. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
