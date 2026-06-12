"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  themes,
  type ThemeId,
} from "@/content/themes";
import type { Locale, ThemePickerContent } from "@/content/types";

/**
 * Floating color-theme picker.
 *
 * Clicking a theme sets `data-theme="<id>"` on <html>, which swaps the CSS
 * variables in app/themes.css and re-themes the whole site instantly. The
 * choice is saved to localStorage and re-applied before paint by the inline
 * script in app/[locale]/layout.tsx (so there's no flash of the wrong theme).
 *
 * Fully decorative to the page content: keyboard accessible, RTL-safe (it
 * uses logical positioning), and the site is completely usable if it's never
 * opened. Lives at the inline-end / bottom corner of the viewport.
 */
export default function ThemeSwitcher({
  locale,
  labels,
}: {
  locale: Locale;
  labels: ThemePickerContent;
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<ThemeId>(DEFAULT_THEME);
  const rootRef = useRef<HTMLDivElement>(null);

  // Sync the highlighted theme with whatever the inline script already applied.
  useEffect(() => {
    const applied = document.documentElement.getAttribute("data-theme");
    if (applied && themes.some((t) => t.id === applied)) {
      setCurrent(applied as ThemeId);
    }
  }, []);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (id: ThemeId) => {
    document.documentElement.setAttribute("data-theme", id);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      /* private mode — theme still applies for this session */
    }
    setCurrent(id);
  };

  return (
    <div
      ref={rootRef}
      className="fixed bottom-4 end-4 z-50 print:hidden sm:bottom-6 sm:end-6"
    >
      {/* The panel */}
      {open && (
        <div
          role="dialog"
          aria-labelledby="theme-panel-title"
          className="card absolute bottom-full end-0 mb-3 w-[17rem] origin-bottom overflow-hidden p-4 shadow-xl"
        >
          <h2 id="theme-panel-title" className="text-sm font-bold text-sand-100">
            {labels.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-sand-400">{labels.hint}</p>

          <ul className="mt-3 max-h-[min(60vh,22rem)] space-y-1 overflow-y-auto">
            {themes.map((theme) => {
              const active = theme.id === current;
              return (
                <li key={theme.id}>
                  <button
                    type="button"
                    onClick={() => pick(theme.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-start transition-colors ${
                      active ? "bg-tint" : "hover:bg-neutral"
                    }`}
                  >
                    {/* Three swatch dots previewing the theme. */}
                    <span aria-hidden="true" className="flex shrink-0 items-center -space-x-1.5 rtl:space-x-reverse">
                      {theme.swatches.map((color, i) => (
                        <span
                          key={i}
                          className="h-4 w-4 rounded-full border border-black/10 ring-1 ring-white/30"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-sand-100">
                        {theme.label[locale]}
                      </span>
                    </span>

                    {/* Current-theme check. */}
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-ember-300 transition-opacity ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M3 8.5l3.5 3.5L13 4.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* The floating toggle button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={labels.buttonLabel}
        title={labels.buttonLabel}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-ink-900 text-sand-100 shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-500"
      >
        <PaletteIcon />
      </button>
    </div>
  );
}

function PaletteIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3a9 9 0 1 0 0 18c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="7.5" cy="11" r="1.2" fill="currentColor" />
      <circle cx="10.5" cy="7.5" r="1.2" fill="currentColor" />
      <circle cx="14.5" cy="7.5" r="1.2" fill="currentColor" />
      <circle cx="17" cy="11" r="1.2" fill="currentColor" />
    </svg>
  );
}
