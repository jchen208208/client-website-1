import PillLink from "@/components/PillLink";
import SectionHeading from "@/components/SectionHeading";
import { LabelBall } from "@/components/TennisBall";
import { singleSession } from "@/lib/site";

// Sits in the service boxes: two columns either side of the centre service line.
// Content follows the "Tennis with Aidan" pricing card Luke referenced.
export default function Rates() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
      <div>
        <SectionHeading eyebrow="Session Rates" title="Hitting Sessions" />
        <div className="glass mt-8 rounded-3xl p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold uppercase">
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

      <ul className="space-y-4 lg:pt-10">
        {singleSession.features.map((f) => (
          <li key={f.title} className="glass rounded-2xl p-5 leading-relaxed">
            <span className="flex items-center gap-2 font-semibold">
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
