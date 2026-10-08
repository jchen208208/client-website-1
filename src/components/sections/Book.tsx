import BookingForm from "@/components/BookingForm";
import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import SectionHeading from "@/components/SectionHeading";

// Same light blue mosaic heading as "Hitting Sessions": two lines
const headingFill = ballMosaicImage(6, 4, hashSeed("ready-to-level-up"), "#9ad4ff");

export default function Book() {
  return (
    <>
      <SectionHeading
        eyebrow="Book a Hit"
        title={
          <>
            Ready to
            <br />
            Level Up?
          </>
        }
        fill={headingFill}
        className="pace-size ml-2"
      />
      <p className="mt-4 max-w-xl text-lg">
        Send a request and Luke will reach out to lock in a time.
      </p>
      <div className="mt-10">
        <BookingForm />
      </div>
    </>
  );
}
