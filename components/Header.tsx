"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale, SiteContent } from "@/content/types";
import { otherLocale } from "@/lib/locale";

type HeaderProps = {
  locale: Locale;
  t: SiteContent;
};

/**
 * Sticky header: transparent over the hero, gains a blurred dark backdrop
 * once the page scrolls. Includes desktop nav, a mobile menu, the language
 * toggle and the booking CTA. Fully RTL-aware (logical properties only).
 */
export default function Header({ locale, t }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when a link inside it is clicked.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-sand-100/10 bg-ink-950/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
        {/* Brand */}
        <a
          href="#main"
          className="flex items-center gap-2 text-lg font-bold text-sand-100"
        >
          <BrandMark />
          <span>{t.brand}</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label={t.brand} className="hidden items-center gap-6 lg:flex">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sand-300 transition-colors hover:text-ember-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language toggle — links to the same page in the other language */}
          <Link
            href={`/${otherLocale(locale)}`}
            lang={otherLocale(locale)}
            className="rounded-full border border-sand-100/20 px-3.5 py-1.5 text-sm font-semibold text-sand-200 transition-colors hover:border-ember-400 hover:text-ember-300"
          >
            {t.nav.languageToggle}
          </Link>

          <a href="#booking" className="btn-primary hidden !px-5 !py-2 text-sm md:inline-flex">
            {t.nav.cta}
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-100/20 text-sand-100 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t.nav.menuLabel}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path
                  d="M3 3l12 12M15 3L3 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 4.5h14M2 9h14M2 13.5h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t.nav.menuLabel}
          className="border-t border-sand-100/10 bg-ink-950/95 px-4 pb-6 pt-3 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block border-b border-sand-100/5 py-3.5 text-base font-medium text-sand-200 transition-colors hover:text-ember-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#booking" onClick={closeMenu} className="btn-primary mt-5 w-full">
            {t.nav.cta}
          </a>
        </nav>
      )}
    </header>
  );
}

/** Small spine-inspired logo mark. */
function BrandMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-ink-800" />
      <rect x="24" y="10" width="16" height="9" rx="4.5" className="fill-ember-400" opacity="0.45" />
      <rect x="22" y="23" width="20" height="9" rx="4.5" className="fill-ember-400" opacity="0.7" />
      <rect x="20" y="36" width="24" height="9" rx="4.5" className="fill-ember-400" opacity="0.9" />
      <rect x="18" y="49" width="28" height="9" rx="4.5" className="fill-ember-400" />
    </svg>
  );
}
