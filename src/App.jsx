import "./styles/globals.css";

import GlobalWatermark      from "./components/GlobalWatermark";
import { useReveal }     from "./hooks/useReveal";
import Navbar            from "./components/Navbar";
import Hero              from "./components/Hero";
import { LegacyBand, Stats } from "./components/LegacyBand";
import Services          from "./components/Services";
import Technology        from "./components/Technology";
import About             from "./components/About";
import Industries        from "./components/Industries";
import VideoSection      from "./components/VideoSection";
import Recruitment      from "./components/Recruitment";
import Contact           from "./components/Contact";
import LocationMap      from "./components/LocationMap";
import Footer            from "./components/Footer";
import WhatsAppButton    from "./components/WhatsAppButton";

export default function App() {
  // Initialises scroll-reveal IntersectionObserver once on mount
  useReveal();

  return (
    <>
      <GlobalWatermark />

      <Navbar />

      <main style={{ position: "relative", zIndex: 10 }}>
        <Hero />
        <LegacyBand />
        <Stats />
        <Services />
        <Technology />
        <Industries />
        <VideoSection />
        <About />
        <Recruitment />
        <Contact />
        <LocationMap />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
