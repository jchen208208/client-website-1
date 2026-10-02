import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";
import { highlights, quickFacts } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading eyebrow="About Me" title="Meet Luke" />
          <p className="mt-6 text-lg leading-relaxed text-muted">
            I am an active collegiate player (~10.6 UTR) with over three years of experience
            coaching at local clubs and running high-performance hitting sessions. Working with
            players of all ages and skill levels, I focus on delivering heavy baseline pace,
            match-speed intensity, and targeted tactical feedback.
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-xl border border-line bg-white p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-12 font-display text-xl font-bold">Selected Career Highlights</h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {highlights.map((group) => (
              <div key={group.category} className="border-l-4 border-brand pl-4">
                <p className="font-semibold">{group.category}</p>
                <ul className="mt-1.5 space-y-1 text-sm text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* TODO: accomplishment photos from Luke */}
        <div className="grid grid-cols-2 gap-4 self-start">
          <Placeholder label="Portrait / action photo" className="col-span-2 aspect-[4/3]" />
          <Placeholder label="Trophy / award photo" className="aspect-square" />
          <Placeholder label="Team BC photo" className="aspect-square" />
        </div>
      </div>
    </section>
  );
}
