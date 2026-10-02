import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";

export default function InAction() {
  return (
    <section id="in-action" className="bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Luke in Action"
          title="Feel the Pace"
          className="[&_p]:text-ball"
        />
        <p className="mt-4 max-w-2xl text-white/70">
          Live rallies at college-level speed. This is the ball you&apos;ll be training against.
        </p>

        {/* TODO: Luke's rally clip (self-hosted <video>) or an Instagram / TikTok / YouTube embed */}
        <Placeholder
          dark
          label="Rally video or social embed goes here"
          className="mt-10 aspect-video w-full"
        />
      </div>
    </section>
  );
}
