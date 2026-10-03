import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";

// Sits in the service boxes: the two-column header leaves the centre service line clear.
export default function InAction() {
  return (
    <>
      <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-24">
        <SectionHeading eyebrow="Luke in Action" title="Feel the Pace" />
        <p className="glass rounded-3xl p-6 text-lg">
          Live rallies at college-level speed. This is the ball you&apos;ll be training against.
        </p>
      </div>

      {/* TODO: Luke's rally clip (self-hosted <video>) or an Instagram / TikTok / YouTube embed */}
      <div className="glass mt-10 rounded-[2rem] p-2 sm:p-3">
        <Placeholder
          dark
          label="Rally video or social embed goes here"
          className="aspect-video w-full rounded-[1.5rem]"
        />
      </div>
    </>
  );
}
