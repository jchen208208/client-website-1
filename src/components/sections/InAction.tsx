import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import SectionHeading from "@/components/SectionHeading";

const VIDEO_ID = "98xrwzdyiXY";

// Same light blue mosaic heading as "Hitting Sessions": two lines
const headingFill = ballMosaicImage(6, 4, hashSeed("feel-the-pace"), "#9ad4ff");

// One TV foot: a leg angled out from under the screen, ending in a flat pad.
// Drawn for the left side; `flip` mirrors it for the right.
function TvFoot({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 60 40" className={`h-full w-auto ${flip ? "-scale-x-100" : ""}`}>
      <path d="M38 0h14L20 35H6z" fill="#1a1a1a" stroke="rgb(255 255 255 / 0.12)" />
      <rect x="0" y="33" width="28" height="7" rx="3.5" fill="#1a1a1a" stroke="rgb(255 255 255 / 0.12)" />
    </svg>
  );
}

// Sits in the service boxes: on desktop the heading (the same size as "Career Highlights", on
// two lines) sits in the left box and the paragraph, one sentence per line, in the right (see
// .service-box-right). The paragraph is centred between the service line above and the TV
// below: the row starts 0.5rem under the line (the zone's pt-2) and the TV is 3.5rem under the
// row (mt-14), so it's centred in the row and nudged 1.5rem down.
export default function InAction() {
  return (
    <>
      <div className="grid items-end gap-6 lg:grid-cols-2">
        <SectionHeading
          eyebrow="Luke in Action"
          title={
            <>
              Feel the
              <br />
              Pace
            </>
          }
          fill={headingFill}
          className="pace-size pace-heading relative top-3.5 -ml-2"
        />
        <p className="glass service-box-right rounded-3xl relative top-7 p-6 font-display text-xl font-bold lg:top-6 lg:self-center lg:text-[1.09375rem]">
          Live rallies at college-level speed. <br className="max-lg:hidden" />
          This is the pace you&apos;ll be training against.
        </p>
      </div>

      {/* A TV on its stand, showing the match broadcast. The LIVE bug sits in the bezel,
          not over the picture, so YouTube's controls and its bottom-right "watch on
          YouTube" logo stay clickable. */}
      <div className="singles-breakout mt-14">
        <div className="relative z-10 rounded-[1.5rem] bg-ink p-2 pb-4 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10 sm:rounded-[2rem] sm:p-3.5 sm:pb-6">
          <div
            aria-hidden
            className="flex items-center gap-2.5 px-1.5 pb-2 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white sm:pb-3 sm:text-xs"
          >
            <span className="flex items-center gap-1.5 rounded-sm bg-red-600 px-2 py-0.5">
              <span className="size-1.5 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
              Live
            </span>
            <span className="text-white/55">Centre Court</span>
          </div>

          {/* The clip is 4:3, so the screen is too: no black bars beside the picture */}
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
            title="Luke in action — live rally"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block aspect-[4/3] w-full rounded-lg bg-black sm:rounded-xl"
          />

          {/* Power light in the bottom bezel */}
          <span
            aria-hidden
            className="absolute bottom-1.5 right-5 size-1 rounded-full bg-red-500 shadow-[0_0_6px_rgb(239_68_68)] sm:bottom-2.5 sm:right-8 sm:size-1.5"
          />
        </div>

        {/* Stand: two splayed feet coming out from under the bottom bezel */}
        <div aria-hidden className="relative mx-[12%] -mt-1 flex h-8 justify-between sm:h-12">
          <TvFoot />
          <TvFoot flip />
        </div>
      </div>
    </>
  );
}
