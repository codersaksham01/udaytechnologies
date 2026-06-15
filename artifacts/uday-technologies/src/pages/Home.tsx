import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import OfflineToOnline from "@/components/OfflineToOnline";
import About from "@/components/About";
import Process from "@/components/Process";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <Pricing />
        <OfflineToOnline />
        <About />
        <Process />
        <Founder />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
      <FloatingWhatsApp />
    </>
  );
}
