import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import OfflineToOnline from "@/components/OfflineToOnline";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import About from "@/components/About";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ContactIsland from "@/components/ContactIsland";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TechStack />
        <SectionDivider label="Services" />
        <Services />
        <SectionDivider label="Pricing" />
        <Pricing />
        <SectionDivider />
        <OfflineToOnline />
        <SectionDivider label="How we work" />
        <Process />
        <SectionDivider label="Why us" />
        <WhyUs />
        <SectionDivider label="About" />
        <About />
        <Founder />
        <SectionDivider label="Testimonials" />
        <Testimonials />
        <SectionDivider label="FAQ" />
        <FAQ />
        <SectionDivider label="Contact" />
        <Contact />
        <Footer />
      </main>
      <ContactIsland />
    </>
  );
}
