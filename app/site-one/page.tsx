import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Careers from "@/components/Careers";
import Footer from "@/components/Footer";
import DesignSwitch from "@/components/DesignSwitch";

export default function SiteOneHome() {
  return (
    <>
      <DesignSwitch current="one" />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Careers />
      </main>

      <Footer />
    </>
  );
}
