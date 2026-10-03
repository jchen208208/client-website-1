import PillLink from "@/components/PillLink";

export default function Hero() {
  return (
    <div className="relative flex min-h-[78svh] items-end overflow-hidden rounded-[1.75rem] bg-[#16351f] p-6 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] sm:p-12">
      {/* TODO: replace with Luke's photo, e.g.
          <Image src="/images/hero.jpg" alt="Luke hitting a forehand" fill priority className="object-cover object-right" /> */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,#2f6b45_0%,#16351f_60%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 items-center justify-center md:flex">
        <span className="rounded-lg border-2 border-dashed border-white/25 px-6 py-3 text-sm text-white/50">
          Hero photo of Luke
        </span>
      </div>
      {/* Left-side scrim so the headline stays readable over the photo */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

      <div className="relative max-w-2xl">
        <h1 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
          Level Up
          <br />
          Your Tennis
        </h1>
        <p className="mt-6 max-w-md text-base text-white/85 sm:text-lg">
          Build consistency and sharpen your match play with Luke, a varsity college player
          and Tennis Canada certified coach.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PillLink href="#book" variant="light">
            Book a Hit
          </PillLink>
          <a
            href="#in-action"
            className="rounded-full border border-white/40 px-5 py-3 text-sm font-medium transition hover:bg-white/10"
          >
            Watch Luke in Action
          </a>
        </div>
      </div>
    </div>
  );
}
