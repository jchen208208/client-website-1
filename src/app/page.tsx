import Backdrop from "@/components/Backdrop";
import { CourtZone, Net } from "@/components/Court";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/components/sections/About";
import Book from "@/components/sections/Book";
import Hero from "@/components/sections/Hero";
import InAction from "@/components/sections/InAction";
import Rates from "@/components/sections/Rates";
import Testimonials from "@/components/sections/Testimonials";

// Scrolling the page walks the length of the court:
// run-off → back court → service boxes → net → service boxes → back court → run-off
export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip">
      <Backdrop />
      <Header />
      <main className="flex-1">
        <CourtZone id="top" className="pt-24 pb-20 lg:pb-28" contentClassName="px-[4%] lg:px-[calc(var(--u)*2)]">
          <Hero />
        </CourtZone>
        <CourtZone
          id="about"
          sidelines
          top="baseline"
          bottom="service"
          className="scroll-mt-24 pt-12 pb-14 lg:pt-16 lg:pb-16"
        >
          <About />
        </CourtZone>
        <CourtZone id="in-action" sidelines centerLine className="pt-0 pb-6 lg:pt-2 lg:pb-8">
          <InAction />
        </CourtZone>
        <Net />
        <CourtZone id="rates" sidelines centerLine className="pt-5 pb-12 lg:pt-6 lg:pb-14">
          <Rates />
        </CourtZone>
        <CourtZone id="book" sidelines top="service" bottom="baseline" className="pt-14 pb-20 lg:pt-20 lg:pb-28">
          <Book />
        </CourtZone>
        <CourtZone id="testimonials">
          <Testimonials />
        </CourtZone>
      </main>
      <Footer />
    </div>
  );
}
