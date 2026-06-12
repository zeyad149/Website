"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { SiteContent, Testimonial } from "@/content/types";

/**
 * Testimonial cards.
 *  - Mobile: a swipeable, snap-scrolling carousel with arrows + dots.
 *  - Desktop (md+): a regular responsive grid.
 * Direction-agnostic: works identically in RTL (Arabic) and LTR (English).
 */
export default function TestimonialCarousel({ t }: { t: SiteContent }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const items = t.testimonials.items;

  /* Track which card is centered (mobile only). Uses viewport coordinates
     via getBoundingClientRect so it works in both RTL and LTR. */
  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const rect = (child as HTMLElement).getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setActive(best);
  }, []);

  /* Scroll a card into the center of the carousel. DOM order = reading
     order, so "next" is simply index + 1 in either language. */
  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, []);

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-3"
      >
        {items.map((item) => (
          <li
            key={item.name}
            className="w-[86%] max-w-sm shrink-0 snap-center md:w-auto md:max-w-none"
          >
            <TestimonialCard item={item} t={t} />
          </li>
        ))}
      </ul>

      {/* Mobile carousel controls */}
      <div className="mt-5 flex items-center justify-center gap-4 md:hidden">
        <CarouselButton
          label={t.testimonials.prevLabel}
          disabled={active === 0}
          onClick={() => goTo(active - 1)}
          direction="prev"
        />
        <div className="flex items-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`${i + 1} / ${items.length}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-ember-400" : "w-2 bg-sand-100/25"
              }`}
            />
          ))}
        </div>
        <CarouselButton
          label={t.testimonials.nextLabel}
          disabled={active === items.length - 1}
          onClick={() => goTo(active + 1)}
          direction="next"
        />
      </div>
    </div>
  );
}

function CarouselButton({
  label,
  onClick,
  disabled,
  direction,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  direction: "prev" | "next";
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-sand-100/20 text-sand-200 transition-colors hover:border-ember-400 hover:text-ember-300 disabled:opacity-30"
    >
      {/* Chevron flips automatically in RTL via -scale-x-100. */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className={`rtl:-scale-x-100 ${direction === "prev" ? "" : "rotate-180"}`}
      >
        <path
          d="M10 3L5 8l5 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function TestimonialCard({ item, t }: { item: Testimonial; t: SiteContent }) {
  const labels = t.testimonials;

  return (
    <article className="card flex h-full flex-col p-6 sm:p-7">
      {/* Placeholder badge — remove once this card holds a real client
          story (see "Replacing the testimonials" in the README). */}
      <p className="mb-4 inline-flex self-start rounded-full bg-sand-100/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-sand-400">
        {labels.placeholderNote}
      </p>

      {/* Client identity: photo (or initials placeholder) + name/role */}
      <div className="flex items-center gap-3">
        {item.photo ? (
          <Image
            src={item.photo}
            alt={item.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ember-400/40 bg-ember-400/10 text-lg font-bold text-ember-300"
          >
            {item.name.trim().charAt(0)}
          </span>
        )}
        <h3 className="font-bold text-sand-100">{item.name}</h3>
      </div>

      {/* The short quote */}
      <blockquote className="mt-5">
        <p className="text-lg font-semibold leading-relaxed text-sand-100">
          {item.quote}
        </p>
      </blockquote>

      {/* Before → after framing */}
      <div className="mt-5 space-y-3 border-t border-sand-100/10 pt-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sand-500">
            {labels.beforeLabel}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-sand-300">
            {item.before}
          </p>
        </div>
        <div className="rounded-xl bg-ember-400/8 p-3">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ember-300">
            {/* Forward arrow — flips automatically in RTL. */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="rtl:-scale-x-100"
            >
              <path
                d="M2 7h10m0 0L8 3m4 4l-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {labels.afterLabel}
          </p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-ember-300">
            {item.after}
          </p>
        </div>
      </div>

      {/* The longer story, tucked behind "read more" */}
      <details className="group mt-4">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-ember-300 transition-colors hover:text-ember-400 [&::-webkit-details-marker]:hidden">
          {labels.readMoreLabel}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-300 group-open:rotate-180"
          >
            <path
              d="M2 4l4 4 4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </summary>
        <p className="mt-3 text-sm leading-relaxed text-sand-300">
          {item.story}
        </p>
      </details>

      {/* Optional video testimonial slot — appears once `videoUrl` is set
          on this card in the content file. */}
      {item.videoUrl ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-sand-100/10">
          <iframe
            src={item.videoUrl}
            title={`${labels.videoPlaceholderLabel} — ${item.name}`}
            className="aspect-video w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : null}
    </article>
  );
}
