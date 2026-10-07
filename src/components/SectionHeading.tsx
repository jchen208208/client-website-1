import type { ReactNode } from "react";
import { LabelBall } from "@/components/TennisBall";

export default function SectionHeading({
  eyebrow,
  title,
  className = "",
  fill,
}: {
  eyebrow: string;
  /** Can include <br /> where a filled title should break onto its next line */
  title: ReactNode;
  className?: string;
  /** A mosaic (see ballMosaicImage) clipped into a larger, slanted title, as on "Meet Luke" */
  fill?: string;
}) {
  return (
    <div className={`${fill ? "@container" : ""} ${className}`}>
      <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
        <LabelBall />
        {eyebrow}
      </p>
      {fill ? (
        // Pulled left by about what the slant pushes the feet of the letters right, so they
        // line up with the eyebrow. Never wraps (only breaks at a <br /> in the title): sized
        // to the column (cqi), capped at 7xl.
        // 9.6cqi suits titles up to ~10.3em wide in this face ("Feel the Pace" is ~10.1em).
        <h2
          className="mt-4 -ml-[0.18em] w-fit origin-top-left skew-x-[10deg] whitespace-nowrap bg-clip-text font-display text-[length:var(--title-size,min(4.5rem,9.6cqi))] font-bold uppercase leading-none text-transparent"
          style={{ backgroundImage: fill, backgroundSize: "100% 100%" }}
        >
          {title}
        </h2>
      ) : (
        <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-none sm:text-5xl">
          {title}
        </h2>
      )}
    </div>
  );
}
