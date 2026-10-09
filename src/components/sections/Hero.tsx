import Image from "next/image";
import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import PillLink from "@/components/PillLink";
import TennisBall from "@/components/TennisBall";
import lukeCutout from "../../../assets/img1-cutout.png";
import serveCutout from "../../../assets/action-shot3-cutout.png";
import forehandCutout from "../../../assets/action-shot2-cutout.png";

// White letters with tennis-ball shards, the same mosaic as the court (seeded, so it's fixed)
const heroFill = ballMosaicImage(7, 4, hashSeed("hero"));

// Softens the planted shoe on the baseline (the bottom ~5% of the cutout, where the photo crops
// it) down to about a third strength
const shoeFade = "linear-gradient(to bottom, black 92%, rgb(0 0 0 / 0.35))";

// Sits in the run-off above the baseline, straight on the court. Luke is a cutout (img1 with
// its background removed) so the court shows around him.
export default function Hero() {
  return (
    <div className="grid min-h-[calc(100svh-11rem)] grid-cols-[minmax(0,1fr)] gap-x-8 lg:min-h-[calc(var(--view-h)-11rem)] lg:grid-cols-[auto_minmax(auto,1fr)] [--hero-size:clamp(2.5rem,7vw,7.5rem)] lg:[--hero-size:calc(var(--u)*7)]">
      <div className="flex flex-col justify-center pt-8 lg:pt-12">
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
          <p className="text-lg leading-snug drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)] sm:text-xl">
            Build consistency and sharpen your match play with Luke, a&nbsp;varsity college player
            and Tennis Canada certified coach.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <PillLink href="#book">
              Book a Hit
            </PillLink>
            <a
              href="#in-action"
              className="glass rounded-full px-9 py-[1.125rem] text-lg transition hover:bg-white/15 sm:text-xl"
            >
              Watch Luke in Action
            </a>
          </div>
        </div>
      </div>

      {/* The negative bottom margins match the section's bottom padding (pb-20 lg:pb-28 in
          page.tsx), so the bottom of the photo, where his left foot is cropped, lands on the
          baseline drawn at the top of the next zone. On desktop he's a full design viewport tall
          (--view-h): the section's min height (--view-h - 11rem) plus its pt-24 and pb-28 puts
          the baseline 2rem below the viewport bottom, so his top sits 2rem from the top and the
          racket tip is level with the nav's Book a Hit button. The -mt-16 keeps him from stretching the section. His
          column takes whatever width the text leaves, and mx-auto centres him in it (then nudged
          2.25rem right, or 3.25rem on desktop).
          Two more cutouts (action-shot3 and action-shot2) sit behind him, smaller and lifted off
          the baseline so they read as further back (the serve a bit bigger than the forehand),
          each leaning out to its own side. They're absolute so they don't widen the column;
          page.tsx clips any horizontal overflow. */}
      <div
        className="relative isolate mx-auto mt-12 -mb-20 h-[min(80svh,40rem)] max-w-full self-end drop-shadow-[0_18px_30px_rgba(0,0,0,0.3)] lg:-mt-16 lg:-mb-28 lg:h-(--view-h) translate-x-9 lg:translate-x-13"
        style={{ aspectRatio: `${lukeCutout.width} / ${lukeCutout.height}` }}
      >
        <Image
          src={serveCutout}
          alt=""
          sizes="(min-width: 1024px) 26vw, 60vw"
          className="absolute right-[54%] bottom-[10%] -z-10 h-[84%] w-auto max-w-none origin-bottom -translate-x-3 -rotate-[14deg] brightness-115"
        />
        <Image
          src={forehandCutout}
          alt=""
          sizes="(min-width: 1024px) 16vw, 35vw"
          className="absolute bottom-[10%] left-[58%] -z-10 h-[68%] w-auto max-w-none origin-bottom rotate-[13deg] brightness-115"
        />
        <Image
          src={lukeCutout}
          alt="Luke hitting a forehand"
          preload
          sizes="(min-width: 1024px) 36vw, 96vw"
          className="h-auto w-full translate-x-10 brightness-115"
          style={{ maskImage: shoeFade }}
        />
      </div>
    </div>
  );
}
