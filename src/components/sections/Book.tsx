import BookingForm from "@/components/BookingForm";
import SectionHeading from "@/components/SectionHeading";

export default function Book() {
  return (
    <>
      <SectionHeading eyebrow="Book a Hit" title="Ready to Level Up?" />
      <p className="mt-4 max-w-xl text-lg">
        Send a request and Luke will reach out to lock in a time.
      </p>
      <div className="mt-10">
        <BookingForm />
      </div>
    </>
  );
}
