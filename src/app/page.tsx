import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Programs from "@/sections/Programs";
import Agenda from "@/sections/Agenda";
import Gallery from "@/sections/Gallery";
import Organization from "@/sections/Organization";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Agenda />
        <Gallery />
        <Organization />
      </main>
      <Footer />
    </>
  );
}
