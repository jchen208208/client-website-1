import Placeholder from "@/components/Placeholder";
import { highlights, quickFacts } from "@/lib/site";

export default function About() {
  return (
    <>
      <h2 className="origin-top-left skew-x-[10deg] font-display text-4xl font-bold uppercase leading-none sm:text-6xl lg:text-7xl">
        Meet Luke
      </h2>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p className="glass rounded-3xl p-6 text-lg leading-relaxed sm:p-7">
            I am an active collegiate player (~10.6 UTR) with over three years of experience
            coaching at local clubs and running high-performance hitting sessions. Working with
            players of all ages and skill levels, I focus on delivering heavy baseline pace,
            match-speed intensity, and targeted tactical feedback.
          </p>

          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="glass rounded-2xl p-4">
                <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                  <span aria-hidden className="size-2 rounded-full bg-ball" />
                  {fact.label}
                </dt>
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

      <h3 className="mt-16 font-display text-xl font-bold uppercase">
        Selected Career Highlights
      </h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((group) => (
          <div key={group.category} className="glass rounded-2xl p-5">
            <p className="font-semibold">{group.category}</p>
            <ul className="mt-2 space-y-1 text-sm">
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
