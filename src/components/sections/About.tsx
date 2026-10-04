import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import PhotoStack from "@/components/PhotoStack";
import { LabelBall } from "@/components/TennisBall";
import { aboutPhotos, highlights, quickFacts } from "@/lib/site";

// The hero heading's mosaic, in light blue shards instead of tennis-ball yellow; one line, so
// fewer rows (seeded, so it's fixed)
const headingFill = ballMosaicImage(8, 2, hashSeed("meet-luke"), "#9ad4ff");

export default function About() {
  return (
    <>
      {/* w-fit keeps the mosaic stretched over the words only, as in the hero. Pulled left by
          about what the slant pushes the bottom of the letters right, so their feet line up
          with the paragraph below. */}
      <h2
        className="-ml-[0.18em] w-fit origin-top-left skew-x-[10deg] bg-clip-text font-display text-4xl font-bold uppercase leading-none text-transparent sm:text-6xl lg:text-7xl"
        style={{ backgroundImage: headingFill, backgroundSize: "100% 100%" }}
      >
        Meet Luke
      </h2>

      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-12">
        {/* Straight on the court; trim-cap-top lines the first line's capitals up with the top of the
            front photo. On desktop the size scales with the column width (cqi) so the paragraph stays
            about as tall as the photo, which grows with the column too. */}
        <div className="@container">
          <p className="trim-cap-top text-xl leading-[1.7] sm:text-2xl lg:text-[length:calc(0.19rem+6.4cqi)]">
            I am an active collegiate player (10.6 UTR) with over three years of experience
            coaching at local clubs and running high-performance hitting sessions. Working with
            players of all ages and skill levels, I focus on delivering heavy baseline pace,
            match-speed intensity, and targeted tactical feedback.
          </p>
        </div>

        {/* Top-aligned with the bio; on desktop it breaks out past the singles line (see .stack-breakout) */}
        <div className="stack-breakout self-start">
          <PhotoStack photos={aboutPhotos} />
        </div>
      </div>

      {/* Stacked on phones and tablets; one row on desktop, where the labels shrink slightly
          at the narrowest widths so "Certification" fits this wide typeface */}
      <dl className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-3">
        {quickFacts.map((fact) => (
          <div key={fact.label} className="glass rounded-2xl px-6 py-5">
            <dt className="flex items-center gap-2.5 text-base font-semibold uppercase tracking-[0.14em] lg:text-sm lg:tracking-[0.02em] xl:text-base xl:tracking-[0.14em]">
              <LabelBall />
              {fact.label}
            </dt>
            <dd className="mt-2 text-base leading-relaxed">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-24 font-display text-2xl font-bold uppercase sm:text-3xl">
        Selected Career Highlights
      </h3>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {highlights.map((group) => (
          <div key={group.category} className="glass rounded-2xl p-6 sm:p-7">
            <p className="flex items-center gap-2.5 text-lg font-semibold">
              <LabelBall />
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
