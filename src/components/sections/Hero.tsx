export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-dark text-white"
    >
      {/* TODO: replace with Luke's photo, e.g.
          <Image src="/images/hero.jpg" alt="Luke hitting a forehand" fill priority className="object-cover object-right" /> */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,#2d7a47_0%,#153f23_55%,#0d2716_100%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 items-center justify-center md:flex">
        <span className="rounded-lg border-2 border-dashed border-white/25 px-6 py-3 text-sm text-white/50">
          Hero photo of Luke
        </span>
      </div>
      {/* Left-side scrim so the headline stays readable over the photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6">
        <div className="max-w-xl">
          <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Level Up
            <br />
            Your <span className="text-ball">Tennis</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/85 sm:text-xl">
            Build consistency and sharpen your match play with Luke, a varsity college player
            and Tennis Canada certified coach.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="rounded-full bg-ball px-6 py-3 font-semibold text-ink transition hover:brightness-95"
            >
              Book a Hit
            </a>
            <a
              href="#in-action"
              className="rounded-full border border-white/50 px-6 py-3 font-semibold transition hover:bg-white/10"
            >
              Watch Luke in Action
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
