import SectionHeading from "@/components/SectionHeading";

// TODO: real testimonials from Luke's clients
const testimonials = [
  { quote: "Client testimonial goes here.", name: "Client name", detail: "Junior player" },
  { quote: "Client testimonial goes here.", name: "Client name", detail: "Adult competitor" },
  { quote: "Client testimonial goes here.", name: "Client name", detail: "Parent" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Client Testimonials" title="What Players Say" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col rounded-2xl border border-line bg-white p-6">
              <blockquote className="flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="text-muted"> · {t.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
