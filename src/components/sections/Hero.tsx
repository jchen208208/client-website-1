import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import PillLink from "@/components/PillLink";
import TennisBall from "@/components/TennisBall";

// White letters with tennis-ball shards, the same mosaic as the court (seeded, so it's fixed)
const heroFill = ballMosaicImage(7, 4, hashSeed("hero"));

// Sits in the run-off above the baseline, straight on the court.
// TODO: Luke's photo (ideally a cutout with a transparent background so the court shows around him)
export default function Hero() {
  return (
    <div className="flex min-h-[calc(100svh-11rem)] flex-col justify-center pt-16 lg:pt-28 [--hero-size:clamp(2rem,5.5vw,5.75rem)]">
      {/* Slanted with the tops leaning left, anchored top-left so it stays on its left edge.
          w-fit keeps the mosaic stretched over the words only, not the full row. */}
      <h1
        className="w-fit origin-top-left skew-x-[10deg] bg-clip-text font-display text-[length:var(--hero-size)] font-extrabold uppercase leading-[0.95] text-transparent drop-shadow-[0_6px_24px_rgba(0,0,0,0.18)]"
        style={{ backgroundImage: heroFill, backgroundSize: "100% 100%" }}
      >
        Level Up
        <br />
        Your
        <br />
        Tennis
        {/* Tennis-ball full stop on the baseline, skewed back upright so it stays round */}
        <TennisBall className="ml-[0.12em] inline-block size-[0.26em] -skew-x-[10deg] align-baseline" />
      </h1>

      {/* Indented to line up with the top-left corner of "TENNIS", which the slant pushes
          right by ~0.34× the heading size (measured; scales with the heading) */}
      <div className="mt-10 ml-[calc(var(--hero-size)*0.34)] max-w-2xl">
        <p className="text-lg leading-snug drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)] sm:text-xl lg:text-2xl">
          Build consistency and sharpen your match play with Luke, a varsity college player
          and Tennis Canada certified coach.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <PillLink href="#book">
            Book a Hit
          </PillLink>
          <a
            href="#in-action"
            className="glass rounded-full px-8 py-4 text-base transition hover:bg-white/15 sm:text-lg"
          >
            Watch Luke in Action
          </a>
        </div>
      </div>
    </div>
  );
}
