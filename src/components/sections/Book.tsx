import BookingForm from "@/components/BookingForm";
import SectionHeading from "@/components/SectionHeading";

export default function Book() {
  return (
    <section id="book" className="bg-brand py-20 text-white sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Book a Hit"
          title="Ready to Level Up? Message Luke"
          className="text-center [&_p]:text-ball"
        />
        <p className="mx-auto mt-4 max-w-xl text-center text-white/75">
          Send a request and Luke will reach out to lock in a time.
        </p>
        <div className="mt-10">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
