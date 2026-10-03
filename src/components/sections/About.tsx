import PhotoStack from "@/components/PhotoStack";
import { aboutPhotos, highlights, quickFacts } from "@/lib/site";

export default function About() {
  return (
    <>
      <h2 className="origin-top-left skew-x-[10deg] font-display text-4xl font-bold uppercase leading-none sm:text-6xl lg:text-7xl">
        Meet Luke
      </h2>

      <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="glass rounded-3xl p-7 text-lg leading-[1.8] sm:p-8">
            I am an active collegiate player (~10.6 UTR) with over three years of experience
            coaching at local clubs and running high-performance hitting sessions. Working with
            players of all ages and skill levels, I focus on delivering heavy baseline pace,
            match-speed intensity, and targeted tactical feedback.
          </p>

          {/* One per row: three across was too cramped in this wide typeface */}
          <dl className="mt-8 grid gap-5">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="glass rounded-2xl px-6 py-5">
                <dt className="flex items-center gap-2.5 text-base font-semibold uppercase tracking-[0.14em]">
                  <span aria-hidden className="size-2.5 rounded-full bg-ball" />
                  {fact.label}
                </dt>
                <dd className="mt-2 text-base leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Top-aligned with the bio card; on desktop it breaks out past the singles line (see .stack-breakout) */}
        <div className="stack-breakout self-start">
          <PhotoStack photos={aboutPhotos} />
        </div>
      </div>

      <h3 className="mt-24 font-display text-2xl font-bold uppercase sm:text-3xl">
        Selected Career Highlights
      </h3>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {highlights.map((group) => (
          <div key={group.category} className="glass rounded-2xl p-6 sm:p-7">
            <p className="flex items-center gap-2.5 text-lg font-semibold">
              <span aria-hidden className="size-2.5 rounded-full bg-ball" />
              {group.category}
            </p>
            <ul className="mt-4 space-y-2.5 text-base leading-relaxed">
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
