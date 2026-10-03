import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";

// Sits in the service boxes: the two-column header leaves the centre service line clear.
export default function InAction() {
  return (
    <>
      <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-24">
        <SectionHeading eyebrow="Luke in Action" title="Feel the Pace" />
        <p className="text-lg">
          Live rallies at college-level speed. This is the ball you&apos;ll be training against.
        </p>
      </div>

      {/* TODO: Luke's rally clip (self-hosted <video>) or an Instagram / TikTok / YouTube embed */}
      <Placeholder
        dark
        label="Rally video or social embed goes here"
        className="mt-10 aspect-video w-full shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]"
      />
    </>
  );
}
