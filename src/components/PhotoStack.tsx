"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Photo = { label: string; src?: string | StaticImageData; alt?: string };

const TOSS_MS = 700;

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
// A racket brings that side's photo forward, while the front one is tossed out the other way
// and tucked in behind the pile (keyframes `toss-left` / `toss-right` in globals.css).
export default function PhotoStack({ photos }: { photos: Photo[] }) {
  const [front, setFront] = useState(0);
  const [toss, setToss] = useState<{ card: number; dir: "left" | "right" } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const n = photos.length;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (step: 1 | -1) => {
    if (toss || n < 2) return; // let the current toss finish first
    // Right racket → the right-hand photo comes forward, so the front one exits left
    setToss({ card: front, dir: step === 1 ? "left" : "right" });
    setFront((front + step + n) % n);
    // Normally cleared by onAnimationEnd; this backstop covers reduced motion (no animation runs)
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToss(null), TOSS_MS + 200);
  };

  const slotFor = (i: number) => {
    const rank = (i - front + n) % n;
    if (rank === 0) return SLOTS.front;
    if (rank === 1) return SLOTS.right;
    if (rank === n - 1) return SLOTS.left;
    return SLOTS.back;
  };

  return (
    <div className="relative mx-auto w-full max-w-md px-9 sm:max-w-xl sm:px-11 lg:mr-0 lg:max-w-[34rem]">
      {/* Polaroid proportions: 3:4 portrait photo, thin borders, deep bottom strip (card is 1.47× taller than wide) */}
      <div className="relative aspect-[100/147]">
        {photos.map((photo, i) => {
          const s = slotFor(i);
          const tossing = toss?.card === i;
          return (
            <figure
              key={photo.label}
              aria-hidden={i !== front}
              // will-change keeps each card on its own GPU layer, so it isn't re-rasterised
              // (and briefly jagged) when an animation ends
              className="photo-card absolute inset-0 flex flex-col bg-[#fbfbf8] px-[5%] pt-[5%] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform backface-hidden"
              style={
                {
                  "--slot": s.transform,
                  transform: s.transform,
                  zIndex: s.z,
                  // Easing is set per keyframe in globals.css
                  animation: tossing ? `toss-${toss.dir} ${TOSS_MS}ms` : undefined,
                } as CSSProperties
              }
              onAnimationEnd={tossing ? () => setToss(null) : undefined}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[linear-gradient(160deg,#28503a,#10241a)]">
                {photo.src ? (
                  <Image
                    src={photo.src}
                    alt={photo.alt ?? photo.label}
                    fill
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 490px, 80vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center p-6 text-center text-white/80">
                    {photo.label}
                  </div>
                )}
              </div>
              {/* Caption on the polaroid's deep bottom strip */}
              {photo.src && (
                <figcaption className="flex flex-1 items-center justify-center text-center text-sm text-neutral-700 sm:text-base">
                  {photo.label}
                </figcaption>
              )}
            </figure>
          );
        })}

        {/* Rackets: head toward the pile, handle tip pointing outward. They overlap the
            pile's edge a little and swing up on hover. */}
        <div className="absolute inset-y-0 -left-20 z-50 flex items-center sm:-left-28 lg:-left-[8.25rem]">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="group rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-ball"
          >
            <Racket
              handle="left"
              className="w-24 origin-left transition-transform duration-300 group-hover:-rotate-12 group-active:rotate-6 sm:w-32 lg:w-36"
            />
          </button>
        </div>
        <div className="absolute inset-y-0 -right-20 z-50 flex items-center sm:-right-28 lg:-right-[8.25rem]">
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="group rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-ball"
          >
            <Racket
              handle="right"
              className="w-24 origin-right transition-transform duration-300 group-hover:rotate-12 group-active:-rotate-6 sm:w-32 lg:w-36"
            />
          </button>
        </div>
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

const MAINS = [8, 13, 18, 23, 28, 33, 38, 43, 48, 53];
const CROSSES = [10, 14.8, 19.6, 24.4, 29.2, 34, 38.8, 43.6];

// Red racket drawn with its handle to the right; mirrored when the handle should point left.
// The head takes about half the length, like a real racket.
function Racket({ handle, className = "" }: { handle: "left" | "right"; className?: string }) {
  const clipId = `racket-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 110 52"
      aria-hidden
      className={`block h-auto drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <ellipse cx="30" cy="26" rx="24.5" ry="18.5" />
        </clipPath>
      </defs>
      <g transform={handle === "left" ? "matrix(-1 0 0 1 110 0)" : undefined}>
        {/* String bed */}
        <ellipse cx="30" cy="26" rx="24.5" ry="18.5" fill="#fff" fillOpacity="0.15" />
        <g clipPath={`url(#${clipId})`} stroke="#fff" strokeOpacity="0.85" strokeWidth="0.9">
          {MAINS.map((x) => (
            <line key={`m${x}`} x1={x} y1="4" x2={x} y2="48" />
          ))}
          {CROSSES.map((y) => (
            <line key={`c${y}`} x1="3" y1={y} x2="57" y2={y} />
          ))}
        </g>
        {/* Frame, throat and shaft */}
        <ellipse cx="30" cy="26" rx="27" ry="21" fill="none" stroke="#e11d2e" strokeWidth="5" />
        <path
          d="M54.4 17 C61 21.5 64 23.5 68 24.5 M54.4 35 C61 30.5 64 28.5 68 27.5"
          fill="none"
          stroke="#e11d2e"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <rect x="66" y="23" width="10" height="6" rx="1" fill="#e11d2e" />
        {/* Grip with wrap lines, and the butt cap at the handle tip */}
        <rect x="75" y="22" width="28" height="8" rx="2" fill="#9f1220" />
        <path
          d="M78 30 L82 22 M84 30 L88 22 M90 30 L94 22 M96 30 L100 22"
          stroke="#fff"
          strokeOpacity="0.3"
          strokeWidth="1.2"
        />
        <rect x="102" y="20.5" width="5" height="11" rx="2" fill="#e11d2e" />
      </g>
    </svg>
  );
}
