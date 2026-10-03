import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";
import { highlights, quickFacts } from "@/lib/site";

export default function About() {
  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <SectionHeading eyebrow="About Me" title="Meet Luke" />
          <p className="mt-6 text-lg leading-relaxed">
            I am an active collegiate player (~10.6 UTR) with over three years of experience
            coaching at local clubs and running high-performance hitting sessions. Working with
            players of all ages and skill levels, I focus on delivering heavy baseline pace,
            match-speed intensity, and targeted tactical feedback.
          </p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="border-t-2 border-ball pt-3">
                <dt className="text-xs font-semibold uppercase tracking-[0.16em]">{fact.label}</dt>
                <dd className="mt-1.5 text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* TODO: accomplishment photos from Luke */}
        <div className="grid grid-cols-2 gap-3 self-start">
          <Placeholder label="Portrait / action photo" className="col-span-2 aspect-[4/3]" />
          <Placeholder label="Trophy / award photo" className="aspect-square" />
          <Placeholder label="Team BC photo" className="aspect-square" />
        </div>
      </div>

      <h3 className="mt-16 font-display text-2xl font-bold uppercase tracking-tight">
        Selected Career Highlights
      </h3>
      <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((group) => (
          <div key={group.category} className="border-l-[3px] border-ball pl-4">
            <p className="font-semibold">{group.category}</p>
            <ul className="mt-1.5 space-y-1 text-sm">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
