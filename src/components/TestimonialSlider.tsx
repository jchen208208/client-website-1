"use client";

import { useRef, useState } from "react";

type Testimonial = { quote: string; name?: string };

// How far (px) a swipe has to travel sideways to change quotes
const SWIPE_PX = 40;

// One quote at a time on a glass panel, fading from one to the next: arrows either side (below
// the quote on phones, around the dots), dots to jump straight to a quote, plus the arrow keys
// and swiping. Every quote sits in the same grid cell, so the panel is as tall as the longest
// one and doesn't jump in height between them.
export default function TestimonialSlider({
  testimonials,
  className = "",
}: {
  testimonials: Testimonial[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const n = testimonials.length;

  const go = (step: 1 | -1) => setActive((i) => (i + step + n) % n);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        // Mostly sideways, so a vertical scroll over the panel doesn't change quotes
        if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(t.clientY - start.y)) {
          go(dx < 0 ? 1 : -1);
        }
      }}
      className={`glass mx-auto max-w-5xl rounded-3xl px-6 pt-9 pb-5 text-center sm:px-24 sm:pt-12 sm:pb-8 ${className}`}
    >
      <span aria-hidden className="block h-10 font-display text-8xl font-bold leading-none text-ball">
        “
      </span>

      <div aria-live="polite" className="mt-4 grid">
        {testimonials.map((t, i) => (
          <figure
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            className={`[grid-area:1/1] self-center transition-[opacity,translate,visibility] duration-500 ease-out motion-reduce:transition-none ${
              i === active ? "visible opacity-100" : "invisible translate-y-2 opacity-0"
            }`}
          >
            <blockquote className="font-display text-lg font-bold leading-snug sm:text-xl lg:text-2xl">
              {t.quote}
            </blockquote>
            {t.name && (
              <figcaption className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-white/85">
                {t.name}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <ArrowButton dir="prev" onClick={() => go(-1)} />
        <div className="flex">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === active}
              className="group rounded-full p-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ball"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-ball" : "w-2 bg-white/50 group-hover:bg-white/80"
                }`}
              />
            </button>
          ))}
        </div>
        <ArrowButton dir="next" onClick={() => go(1)} />
      </div>
    </div>
  );
}

// Round chevron button; from sm it moves out to that side of the panel, centred on its height
function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous testimonial" : "Next testimonial"}
      className={`grid size-11 shrink-0 place-items-center rounded-full border border-white/45 bg-white/10 outline-none transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-ball sm:absolute sm:top-1/2 sm:-translate-y-1/2 ${
        dir === "prev" ? "sm:left-6" : "sm:right-6"
      }`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}
