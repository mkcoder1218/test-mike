import { Hero } from "./components/landing/Hero";
import { HowItWorks } from "./components/landing/HowItWorks";
import { NavBar } from "./components/landing/NavBar";
import { Partners } from "./components/landing/Partners";
import { PhoneShowcase } from "./components/landing/PhoneShowcase";
import { About } from "./components/landing/About";
import { FeatureStrip } from "./components/landing/FeatureStrip";
import { WhyChoose } from "./components/landing/WhyChoose";
import { Testimonials } from "./components/landing/Testimonials";
import { Contact } from "./components/landing/Contact";
import { Footer } from "./components/landing/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-[radial-gradient(1200px_circle_at_30%_25%,rgba(163,230,53,0.55),transparent_45%),radial-gradient(900px_circle_at_85%_15%,rgba(134,239,172,0.65),transparent_40%),linear-gradient(to_bottom,#eafff0,#d9ffd8)]">
      <div className="flex flex-1 flex-col">
        <NavBar />
        <main className="flex-1">
          <Hero />
          <PhoneShowcase />
          <Partners />
          <HowItWorks />
          <FeatureStrip />
          <About />
          <WhyChoose />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
