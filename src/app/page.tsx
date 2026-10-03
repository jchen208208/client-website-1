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
    <>
      <Header />
      <main className="flex-1 overflow-x-clip">
        <CourtZone id="top" wide className="pt-24 pb-20 lg:pb-28">
          <Hero />
        </CourtZone>
        <CourtZone id="about" sidelines top="baseline" bottom="service">
          <About />
        </CourtZone>
        <CourtZone id="in-action" sidelines centerLine>
          <InAction />
        </CourtZone>
        <Net />
        <CourtZone id="rates" sidelines centerLine>
          <Rates />
        </CourtZone>
        <CourtZone id="book" sidelines top="service" bottom="baseline">
          <Book />
        </CourtZone>
        <CourtZone id="testimonials">
          <Testimonials />
        </CourtZone>
      </main>
      <Footer />
    </>
  );
}
