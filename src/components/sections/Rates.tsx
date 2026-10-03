import PillLink from "@/components/PillLink";
import SectionHeading from "@/components/SectionHeading";
import { singleSession } from "@/lib/site";

// Sits in the service boxes: two columns either side of the centre service line.
// Content follows the "Tennis with Aidan" pricing card Luke referenced.
export default function Rates() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
      <div>
        <SectionHeading eyebrow="Session Rates" title="Hitting Sessions" />
        <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-tight">
          {singleSession.title}
        </h3>
        <p className="mt-2 font-display text-7xl font-bold tracking-tight">
          ${singleSession.price}
          <span className="text-2xl font-semibold">/hr</span>
        </p>
        <div className="mt-6">
          <PillLink href="#book" variant="light">
            Book a Hit
          </PillLink>
        </div>
      </div>

      <ul className="space-y-6 lg:pt-10">
        {singleSession.features.map((f) => (
          <li key={f.title} className="border-l-[3px] border-ball pl-4 leading-relaxed">
            <span className="block font-semibold">{f.title}</span>
            {f.body}
          </li>
        ))}
      </ul>
    </div>
  );
}
