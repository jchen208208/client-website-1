import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import SectionHeading from "@/components/SectionHeading";
import TestimonialSlider from "@/components/TestimonialSlider";
import { testimonials } from "@/lib/site";

// Same light blue mosaic heading as "Hitting Sessions": two lines
const headingFill = ballMosaicImage(6, 4, hashSeed("client-testimonials"), "#9ad4ff");

// Sits in the run-off past the far baseline, clear of the court lines, so it's centred.
// Laid out like the "Tennis with Aidan" testimonials: one quote at a time in a slider.
export default function Testimonials() {
  return (
    <>
      <SectionHeading
        eyebrow="What Players Say"
        title={
          <>
            Client
            <br />
            Testimonials
          </>
        }
        fill={headingFill}
        className="flex flex-col items-center text-center"
      />
      <TestimonialSlider testimonials={testimonials} className="mt-12" />
    </>
  );
}
