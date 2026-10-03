import SectionHeading from "@/components/SectionHeading";

// TODO: real testimonials from Luke's clients
const testimonials = [
  { quote: "Client testimonial goes here.", name: "Client name", detail: "Junior player" },
  { quote: "Client testimonial goes here.", name: "Client name", detail: "Adult competitor" },
  { quote: "Client testimonial goes here.", name: "Client name", detail: "Parent" },
];

export default function Testimonials() {
  return (
    <>
      <SectionHeading eyebrow="Client Testimonials" title="What Players Say" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure key={i} className="glass flex flex-col rounded-3xl p-6">
            <span aria-hidden className="font-display text-6xl leading-none text-ball">“</span>
            <blockquote className="mt-2 flex-1 text-xl leading-relaxed">{t.quote}</blockquote>
            <figcaption className="mt-6 border-t border-white/30 pt-3 text-sm">
              <span className="font-semibold">{t.name}</span> · {t.detail}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
