import { ballMosaicImage, GREEN_SHADES, hashSeed, shadeMosaicImage } from "@/components/Mosaic";
import PillLink from "@/components/PillLink";
import SectionHeading from "@/components/SectionHeading";
import { LabelBall } from "@/components/TennisBall";
import { singleSession } from "@/lib/site";

// Same light blue mosaic heading as "Feel the Pace"; two lines, so more rows and fewer columns
const headingFill = ballMosaicImage(6, 4, hashSeed("hitting-sessions"), "#9ad4ff");

// Scoreboard tiles: painted white frame, Wimbledon-green enamel face, flip-board digit
const SB_FRAME = "linear-gradient(160deg, #fbfbf6, #e4e6dc 55%, #c9ccc0)";
// Each tile gets its own shard layout; a wide, short face, fewer, larger shards
const sbFace = (seed: string) =>
  [
    "repeating-linear-gradient(0deg, rgb(0 0 0 / 0.07) 0 1px, transparent 1px 4px)",
    "linear-gradient(180deg, rgb(255 255 255 / 0.1), transparent 40%)",
    shadeMosaicImage(4, 2, hashSeed(seed), GREEN_SHADES),
  ].join(", ");
const SB_FACES = ["0", "1", "2", "3"].map((n) => sbFace(`scoreboard-${n}`));
const SB_RIVET = "radial-gradient(circle at 35% 30%, #f4f4ee, #8a8d82 70%)";
const SB_DIGIT = "linear-gradient(180deg, #2a2a2a, #121212 50%, #1c1c1c 50%, #0c0c0c)";
const TENNIS_SCORES = ["0", "15", "30", "40"];

// Sits in the service boxes: two columns either side of the centre service line.
// Content follows the "Tennis with Aidan" pricing card Luke referenced.
export default function Rates() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
      <div>
        {/* Same size as "Feel the Pace" (see .pace-size), on two lines so it fits in the left
            service box */}
        <SectionHeading
          eyebrow="Session Rates"
          title={
            <>
              Hitting
              <br />
              Sessions
            </>
          }
          fill={headingFill}
          className="pace-size ml-2"
        />
        <div className="glass sticky top-28 mt-12 rounded-3xl p-6 sm:p-8">
          <h3 className="font-display text-[1.375rem] font-bold uppercase">
            {singleSession.title}
          </h3>
          <p className="mt-3 font-display text-6xl font-bold">
            ${singleSession.price}
            <span className="text-2xl font-semibold">/hr</span>
          </p>
          <div className="mt-6">
            <PillLink href="#book">
              Book a Hit
            </PillLink>
          </div>
        </div>
      </div>

      {/* Across the right service box (the grid's column gap is gap-24) */}
      <ul className="service-box-right grid auto-rows-fr gap-4 [--col-gap:6rem] lg:-translate-y-[0.6875rem]">
        {singleSession.features.map((f, i) => (
          <li
            key={f.title}
            className="group p-1.5 text-white transition duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-[0_26px_50px_-16px_rgba(0,0,0,0.65)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),inset_0_-1px_0_rgba(0,0,0,0.25),0_18px_40px_-18px_rgba(0,0,0,0.6)]"
            style={{ background: SB_FRAME }}
          >
            <div
              className="relative flex h-full items-center gap-4 px-5 py-5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.12)]"
              style={{ background: SB_FACES[i], backgroundSize: "auto, auto, 100% 100%" }}
            >
              {/* Corner rivets */}
              {["left-1.5 top-1.5", "right-1.5 top-1.5", "left-1.5 bottom-1.5", "right-1.5 bottom-1.5"].map(
                (pos) => (
                  <span
                    key={pos}
                    aria-hidden
                    className={`absolute ${pos} size-1.5 rounded-full`}
                    style={{ background: SB_RIVET }}
                  />
                ),
              )}
              {/* Flip-board digit */}
              <span
                aria-hidden
                className="relative flex h-14 w-16 shrink-0 items-center justify-center font-display text-3xl font-bold tabular-nums shadow-[0_2px_4px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)] motion-safe:group-hover:animate-[flip-digit_0.6s_ease-in-out]"
                style={{ background: SB_DIGIT }}
              >
                {TENNIS_SCORES[i]}
                <span className="absolute inset-x-0 top-1/2 h-px bg-black/70 shadow-[0_1px_0_rgba(255,255,255,0.12)]" />
              </span>
              <div className="text-[1.25rem] leading-snug">
                <span className="flex items-center gap-2 font-display text-[1.125rem] font-bold uppercase tracking-wide sm:whitespace-nowrap">
                  <LabelBall />
                  {f.title}
                </span>
                <span className="mt-1 block text-white/85">{f.body}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
