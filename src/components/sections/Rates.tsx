import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import PillLink from "@/components/PillLink";
import SectionHeading from "@/components/SectionHeading";
import { LabelBall } from "@/components/TennisBall";
import { singleSession } from "@/lib/site";

// Same light blue mosaic heading as "Feel the Pace"; two lines, so more rows and fewer columns
const headingFill = ballMosaicImage(6, 4, hashSeed("hitting-sessions"), "#9ad4ff");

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
        <div className="glass mt-8 rounded-3xl p-6 sm:p-8">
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

      <ul className="space-y-4 lg:-translate-y-[11px]">
        {singleSession.features.map((f) => (
          <li key={f.title} className="glass rounded-2xl p-5 text-[1.0625rem] leading-relaxed">
            <span className="flex items-center gap-2 text-lg font-semibold">
              <LabelBall />
              {f.title}
            </span>
            <span className="mt-1 block">{f.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
