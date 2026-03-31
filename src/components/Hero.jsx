import { ArrowRightIcon } from "./Icons";
import { GOLD } from "../data/constants";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Background layers — kept as custom CSS classes (unchanged) */}
      <div className="hero-bg-image" />
      <div className="hero-overlay" />
      <div className="hero-pattern" />
      <div className="hero-gold-line" />

      {/* Content */}
      <div
        className="relative w-full max-w-content mx-auto"
        style={{ zIndex: 10, padding: "130px 42px 80px" }}
      >
        <div style={{ maxWidth: "100%" }}>

          {/* Main Heading — Structured 3-Line Layout */}
          <div className="hero-heading-wrapper animate-fadeUp">
            {/* Line 1: Garuda Security Services (single line, non-breaking) */}
            <div className="hero-heading-line-1">
              GARUDA SECURITY SERVICES
            </div>

            {/* Line 2: Ampersand (perfectly centered) */}
            <div className="hero-heading-ampersand">
              &amp;
            </div>

            {/* Line 3: Consultancy (centered below &) */}
            <div className="hero-heading-line-3">
              CONSULTANCY
            </div>
          </div>

          {/* Subheading */}
          <h2
            className="hero-subheading font-serif-garuda animate-fadeUp delay-200"
            style={{
              fontSize: "clamp(20px, 4vw, 36px)",
              color: GOLD,
              fontWeight: 600,
            }}
          >
            Military Discipline and Intelligent Surveillance
          </h2>

          {/* Description */}
          <p
            className="hero-description animate-fadeUp delay-400"
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "clamp(16px, 2vw, 10px)",
              lineHeight: 1.7,
            }}
          >
            Leveraging 34+ years of Indian Army leadership to deliver advanced security solutions.
          </p>

          {/* CTA buttons */}
          <div
            className="hero-buttons animate-fadeUp delay-600"
          >
            <a
              href="#contact"
              className="cta-btn flex items-center gap-2 hover:shadow-lg transition-all"
              style={{
                padding: "14px 32px",
                fontSize: "clamp(12px, 1.5vw, 13px)",
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              REQUEST PRIVATE CONSULTATION
              <ArrowRightIcon />
            </a>
            <a
              href="#services"
              className="cta-btn-outline flex items-center gap-2 hover:shadow-lg transition-all"
              style={{
                padding: "14px 32px",
                fontSize: "clamp(12px, 1.5vw, 13px)",
                fontWeight: 600,
                letterSpacing: 1,
                color: GOLD,
                border: `2px solid ${GOLD}`,
              }}
            >
              EXPLORE OUR CAPABILITIES
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator animate-fadeIn delay-800">
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span
          className="font-condensed uppercase"
          style={{ fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.4)" }}
        >
          Scroll
        </span>
      </div>
    </section>
  );
}
