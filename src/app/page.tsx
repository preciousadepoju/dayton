import UtilityBar from "@/components/UtilityBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import Services from "@/components/Services";
import History from "@/components/History";
import WhyChoose from "@/components/WhyChoose";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Process from "@/components/Process";
import Financing from "@/components/Financing";
import ServiceAreas from "@/components/ServiceAreas";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import DemoFlag from "@/components/DemoFlag";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="absolute left-3.5 top-[-60px] z-[100] rounded-[3px] bg-ink px-4 py-2.5 text-f1 text-paper transition-[top] focus:top-3.5"
      >
        Skip to content
      </a>

      <UtilityBar />
      <Navbar />

      <main id="main">
        <div id="top" />
        <Hero />
        <Credibility />
        <Services />
        <History />
        <WhyChoose />
        <Gallery />
        <Reviews />
        <Process />
        <Financing />
        <ServiceAreas />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <DemoFlag />
    </>
  );
}
