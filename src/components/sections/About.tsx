import Image from "next/image";
import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import PhotoStack from "@/components/PhotoStack";
import { LabelBall } from "@/components/TennisBall";
import { aboutPhotos, highlights, quickFacts } from "@/lib/site";
import tennisCanadaLogo from "../../../assets/tennis-canada-logo.png";

// The hero heading's mosaic, in light blue shards instead of tennis-ball yellow; one line, so
// fewer rows (seeded, so it's fixed)
const headingFill = ballMosaicImage(8, 2, hashSeed("meet-luke"), "#9ad4ff");
const highlightsFill = ballMosaicImage(10, 2, hashSeed("career-highlights"), "#9ad4ff");

// Award plaques: a two-step walnut frame (fine grain over a warm gradient; the back step a
// shade darker than the front one) around a brushed-gold plate
const GRAIN = [
  "repeating-linear-gradient(94deg, rgb(0 0 0 / 0.1) 0 2px, transparent 2px 7px)",
  "repeating-linear-gradient(87deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 13px)",
];
const WOOD_FRONT = [...GRAIN, "linear-gradient(160deg, #7c4a25, #5b3318 55%, #3e210f)"].join(", ");
const WOOD_BACK = [...GRAIN, "linear-gradient(160deg, #66391b, #4a2812 55%, #321a0a)"].join(", ");
const GOLD = [
  "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.08) 0 1px, transparent 1px 3px)",
  "linear-gradient(135deg, #fcedb6 0%, #e3c574 30%, #f9e8a8 55%, #d2ab58 100%)",
].join(", ");

// Engraved divider under a plaque's title: a rule either side of a small four-point star
function Flourish() {
  return (
    <div aria-hidden className="mx-auto my-3.5 flex w-3/4 items-center gap-2.5 text-[#3b2708]/60">
      <span className="h-px flex-1 bg-gradient-to-l from-current to-transparent shadow-[0_1px_0_rgba(255,255,255,0.5)]" />
      <svg viewBox="0 0 12 12" className="size-3 fill-current drop-shadow-[0_1px_0_rgba(255,255,255,0.5)]">
        <path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-r from-current to-transparent shadow-[0_1px_0_rgba(255,255,255,0.5)]" />
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* w-fit keeps the mosaic stretched over the words only, as in the hero. Pulled left by
          about what the slant pushes the bottom of the letters right, so their feet line up
          with the paragraph below. */}
      <h2
        className="-ml-[0.18em] w-fit origin-top-left skew-x-[10deg] bg-clip-text font-display text-[2rem] font-bold uppercase leading-none text-transparent sm:text-[3.375rem] lg:text-[4rem]"
        style={{ backgroundImage: headingFill, backgroundSize: "100% 100%" }}
      >
        Meet Luke
      </h2>

      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-12">
        {/* Straight on the court; trim-cap-top lines the first line's capitals up with the top of the
            front photo. On desktop the size scales with the column width (cqi) so the last line sits
            on the bottom of the front photo. */}
        <div className="@container">
          <p className="trim-cap-top text-xl leading-[1.7] sm:text-2xl lg:text-[length:calc(0.55rem+4.375cqi)]">
            I am an active collegiate player (10.6 UTR) with over three years of experience
            coaching at local clubs and running high-performance hitting sessions. Working with
            players of all ages and skill levels, I focus on delivering heavy baseline pace,
            match-speed intensity, and targeted tactical feedback.
          </p>
        </div>

        {/* On desktop it breaks out past the singles line (see .stack-breakout) and is pulled up
            by the heading's height plus the gap below it, so the front photo's top lines up with
            the top of "Meet Luke" */}
        <div className="stack-breakout self-start lg:-mb-52 lg:-translate-x-6 lg:-translate-y-30">
          <PhotoStack photos={aboutPhotos} />
        </div>
      </div>

      {/* Stacked on phones and tablets; one row on desktop, where the labels shrink slightly
          at the narrowest widths so "Certification" fits this wide typeface. On desktop the row
          reaches its boxes' padding (1.25rem) past the content edges, so their text lines up with
          the paragraph above, and the columns are sized so each box's text fits on two lines. */}
      <dl className="mt-16 grid gap-5 lg:mt-20 lg:-mx-5 lg:grid-cols-[1.27fr_1fr_1.15fr] lg:gap-x-3">
        {quickFacts.map((fact) => (
          <div key={fact.label} className="glass relative rounded-2xl px-6 py-5 lg:px-5 transition duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-1px_1px_rgba(0,0,0,0.08),0_26px_50px_-16px_rgba(0,0,0,0.55)]">
            <dt className="flex items-center gap-2.5 text-lg font-semibold uppercase tracking-[0.14em] lg:text-base lg:tracking-[0.02em] xl:text-lg xl:tracking-[0.14em]">
              <LabelBall />
              {fact.label}
            </dt>
            {/* pre-line keeps a value's own line breaks ("Tennis Canada / Certified"), which
                leave room for the Tennis Canada logo beside the text */}
            <dd className="mt-2 whitespace-pre-line text-[1.0625rem] leading-relaxed">{fact.value}</dd>
            {fact.label === "Certification" && (
              <Image
                src={tennisCanadaLogo}
                alt="Tennis Canada"
                className="absolute right-6 bottom-3 size-16 object-contain sm:size-20 lg:right-5 lg:bottom-2 lg:size-18"
              />
            )}
          </div>
        ))}
      </dl>

      {/* Same size as "Feel the Pace" (see .pace-size). Centred over the plaques; slanted about
          its middle so the slant doesn't push it off centre. */}
      <div className="@container pace-size mt-24">
        <h3
          className="mx-auto w-fit origin-center skew-x-[10deg] text-center bg-clip-text font-display text-[length:var(--title-size,min(4.5rem,9.6cqi))] font-bold uppercase leading-none text-transparent"
          style={{ backgroundImage: highlightsFill, backgroundSize: "100% 100%" }}
        >
          Career Highlights
        </h3>
      </div>
      {/* auto-rows-fr: every plaque is as tall as the tallest, so all four match */}
      <div className="mt-12 grid auto-rows-fr gap-6 md:grid-cols-2">
        {highlights.map((group) => (
          // Back frame step: the darker board, its rim catching a little light
          <div
            key={group.category}
            className="p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.5),0_18px_40px_-18px_rgba(0,0,0,0.6)] transition duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.5),0_26px_50px_-16px_rgba(0,0,0,0.65)] sm:p-3"
            style={{ background: WOOD_BACK }}
          >
            {/* Front frame step: lighter wood standing proud of the board (lit top edge, dark
                bottom edge, casting a shadow onto it) */}
            <div
              className="h-full p-3 shadow-[0_3px_6px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-2px_2px_rgba(0,0,0,0.4)] sm:p-4"
              style={{ background: WOOD_FRONT }}
            >
              {/* The gold plate, raised slightly off the wood, with engraved text */}
              <div
                className="@container relative flex h-full flex-col items-center px-5 py-7 text-center text-[#3b2708] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(0,0,0,0.2),0_2px_4px_rgba(0,0,0,0.5)] [text-shadow:0_1px_0_rgba(255,255,255,0.5)] sm:px-7 sm:py-8"
                style={{ background: GOLD }}
              >
                {/* Engraved double rule around the edge of the plate */}
                <span aria-hidden className="absolute inset-2 border border-[#3b2708]/35 shadow-[0_1px_0_rgba(255,255,255,0.5)]" />
                <span aria-hidden className="absolute inset-[0.6875rem] border border-[#3b2708]/20" />

                <p className="font-engraved text-lg font-bold tracking-[0.12em] uppercase sm:text-xl">
                  {group.category}
                </p>
                <Flourish />
                {/* Centred in the space below the divider, since every plaque is as tall as
                    the tallest */}
                {/* Sized to the plate (cqi) so each achievement fits on one line: the longest
                    that should (~16.3em, "Canadian National Finalist (Fischer U18)") just fits */}
                <ul className="my-auto space-y-1.5 font-award text-[length:min(1.5rem,6.1cqi)] font-semibold leading-snug text-balance lining-nums">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
