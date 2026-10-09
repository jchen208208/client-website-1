import { ballMosaicImage, hashSeed } from "@/components/Mosaic";
import SectionHeading from "@/components/SectionHeading";
import TestimonialSlider from "@/components/TestimonialSlider";
import { testimonials } from "@/lib/site";

// Tennis-ball yellow mosaic heading, as in the hero; one line, so fewer rows
const headingFill = ballMosaicImage(10, 2, hashSeed("client-testimonials"));

// Sits in the run-off past the far baseline, clear of the court lines, so it's centred.
// Laid out like the "Tennis with Aidan" testimonials: one quote at a time in a slider.
export default function Testimonials() {
  return (
    <>
      {/* Centred as a block, with the eyebrow on the title's left edge: the grid's one column
          is as wide as the title. Smaller than the default size so the one-line title fits. */}
      <SectionHeading
        eyebrow="What Players Say"
        title="Client Testimonials"
        fill={headingFill}
        className="grid justify-center justify-items-start [--title-size:min(4.5rem,6.4cqi)]"
      />
      <TestimonialSlider testimonials={testimonials} className="mt-12" />
    </>
  );
}
