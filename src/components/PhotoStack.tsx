"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Photo = { label: string; src?: string; alt?: string };

const TOSS_MS = 650;

// Every slot uses the same transform functions so transitions interpolate cleanly
const slot = (x: number, y: number, rotate: number, scale: number) =>
  `translate(${x}%, ${y}%) rotate(${rotate}deg) scale(${scale})`;

const SLOTS = {
  front: { transform: slot(0, 0, 0, 1), z: 30 },
  right: { transform: slot(16, 0, 7, 0.9), z: 20 },
  left: { transform: slot(-16, 0, -7, 0.9), z: 20 },
  back: { transform: slot(0, 3, 0, 0.84), z: 10 },
};

// A pile of photos: one in front, the next peeking out on the right and the previous on the left.
// An arrow brings that side's photo forward, while the front one is tossed out the other way
// and tucked in behind the pile (keyframes `toss-left` / `toss-right` in globals.css).
export default function PhotoStack({ photos }: { photos: Photo[] }) {
  const [front, setFront] = useState(0);
  const [toss, setToss] = useState<{ card: number; dir: "left" | "right" } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const n = photos.length;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (step: 1 | -1) => {
    if (toss || n < 2) return; // let the current toss finish first
    // Right arrow → the right-hand photo comes forward, so the front one exits left
    setToss({ card: front, dir: step === 1 ? "left" : "right" });
    setFront((front + step + n) % n);
    timer.current = window.setTimeout(() => setToss(null), TOSS_MS);
  };

  const slotFor = (i: number) => {
    const rank = (i - front + n) % n;
    if (rank === 0) return SLOTS.front;
    if (rank === 1) return SLOTS.right;
    if (rank === n - 1) return SLOTS.left;
    return SLOTS.back;
  };

  return (
    <div className="relative mx-auto w-full max-w-md px-9 sm:max-w-lg sm:px-11 lg:mr-0 lg:max-w-[36rem]">
      {/* Polaroid proportions: square photo, thin borders, deep bottom strip (card is ~1.17× taller than wide) */}
      <div className="relative aspect-[100/117]">
        {photos.map((photo, i) => {
          const s = slotFor(i);
          const tossing = toss?.card === i;
          return (
            <figure
              key={photo.label}
              aria-hidden={i !== front}
              className="photo-card absolute inset-0 bg-[#fbfbf8] px-[5%] pt-[5%] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={
                {
                  "--slot": s.transform,
                  transform: s.transform,
                  zIndex: s.z,
                  animation: tossing
                    ? `toss-${toss.dir} ${TOSS_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`
                    : undefined,
                } as CSSProperties
              }
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[linear-gradient(160deg,#28503a,#10241a)]">
                {photo.src ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt ?? photo.label}
                    fill
                    sizes="(min-width: 1024px) 490px, (min-width: 640px) 420px, 80vw"
                    className="object-cover"
                  />
                ) : (
                  <figcaption className="flex size-full items-center justify-center p-6 text-center text-white/80">
                    {photo.label}
                  </figcaption>
                )}
              </div>
            </figure>
          );
        })}
      </div>

      <div className="absolute inset-y-0 left-0 z-40 flex items-center">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="glass grid size-11 place-items-center rounded-full transition hover:bg-white/15 sm:size-12"
        >
          <Chevron direction="left" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 z-40 flex items-center">
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="glass grid size-11 place-items-center rounded-full transition hover:bg-white/15 sm:size-12"
        >
          <Chevron direction="right" />
        </button>
      </div>

      <div aria-hidden className="mt-6 flex justify-center gap-2">
        {photos.map((photo, i) => (
          <span
            key={photo.label}
            className={`h-2 rounded-full transition-all duration-300 ${i === front ? "w-6 bg-ball" : "w-2 bg-white/50"}`}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Photo {front + 1} of {n}: {photos[front].alt ?? photos[front].label}
      </p>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}
