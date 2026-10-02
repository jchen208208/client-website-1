import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/components/sections/About";
import Book from "@/components/sections/Book";
import Hero from "@/components/sections/Hero";
import InAction from "@/components/sections/InAction";
import Rates from "@/components/sections/Rates";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <InAction />
        <Rates />
        <Book />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
