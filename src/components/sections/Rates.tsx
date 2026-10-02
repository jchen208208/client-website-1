import SectionHeading from "@/components/SectionHeading";
import { singleSession } from "@/lib/site";

// Layout follows the "Tennis with Aidan" pricing card Luke referenced.
export default function Rates() {
  return (
    <section id="rates" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Session Rates" title="Hitting Sessions" className="text-center" />

        <div className="mt-12 grid gap-10 rounded-2xl border-2 border-ink bg-white p-6 sm:p-10 md:grid-cols-[1fr_auto]">
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{singleSession.title}</h3>
            <ul className="mt-6 space-y-5">
              {singleSession.features.map((f) => (
                <li key={f.title} className="leading-relaxed text-muted">
                  <span className="font-semibold text-ink">{f.title}:</span> {f.body}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            <p className="font-display text-5xl font-extrabold sm:text-6xl">
              ${singleSession.price}
              <span className="text-2xl font-bold text-muted">/hr</span>
            </p>
            <a
              href="#book"
              className="border-2 border-ink bg-white px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] shadow-[5px_5px_0_0_var(--color-ink)] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--color-ink)]"
            >
              Book a Hit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
