import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Services from "@/components/sections/Services";
import Automation from "@/components/sections/Automation";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Cursor from "@/components/ui/Cursor";

export default function Home() {
  return (
    <>
      {/* First-visit intro (CSS only, shown when the boot script sets html.intro) */}
      <div className="intro-curtain" aria-hidden="true">
        <svg viewBox="0 0 64 64">
          <path className="mark-n" d="M18 48V16l28 32V16" />
          <path className="mark-t" d="M8 32h48" />
        </svg>
      </div>
      <div className="warp" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <Automation />
        <Process />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
      <SmoothScroll />
      <Cursor />
    </>
  );
}
