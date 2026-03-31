import { useState } from "react";
import { GOLD, BLACK, COMPANY } from "../data/constants";
import { LEADERSHIP } from "../data/siteData";
import LeadershipModal from "./LeadershipModal";

export default function About() {
  const [selectedLeader, setSelectedLeader] = useState(null);

  const handleLeaderClick = (id) => {
    const leader = LEADERSHIP.find(l => l.id === id);
    if (leader) {
      setSelectedLeader(leader);
    }
  };

  const handleCloseModal = () => {
    setSelectedLeader(null);
  };
  return (
    <section id="about" style={{ background: BLACK, padding: "100px 32px" }}>
      <div className="max-w-content mx-auto">

        {/* Header */}
        <div className="text-center mb-18" style={{ marginBottom: 32 }}>
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>Our Heritage</div>
          <h2
            className="reveal font-serif-garuda font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 59px)" }}
          >
            Leadership &amp; <span className="gold-text">Legacy</span>
          </h2>

          <blockquote>
            <p
              className="font-serif-garuda italic leading-relaxed"
              style={{ fontSize: 17, color: "rgba(255,255,255,0.85)" }}
            >
              "Security is not a product, but a continuous commitment to
              vigilance, discipline, and excellence."
            </p>
          </blockquote>

          <p
            className="reveal mt-4 mx-auto"
            style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, maxWidth: 600, lineHeight: 1.8 }}
          >
            Founded on the principles of military discipline, strategic intelligence,
            and unwavering commitment — Garuda Security stands as India's most
            trusted private security enterprise.
          </p>
        </div>

        {/* ── Founder 1 ────────────────────────────────────────────────── */}
        <div
          className="founder-card founder-card-layout leadership-card-clickable reveal"
          onClick={() => handleLeaderClick("founder")}
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: 48,
            padding: 48,
            alignItems: "flex-start",
            cursor: "pointer",
            transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            borderRadius: "8px",
          }}
        >
          <div className="text-center" style={{ minWidth: 180 }}>
            <div
              className="mx-auto overflow-hidden"
              style={{
                width: 160, height: 160,
                borderRadius: "50%",
                border: `4px solid ${GOLD}`,
                boxShadow: "0 0 40px rgba(212,175,55,0.25)",
                transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <img
                src="/satya.png"
                alt={COMPANY.founder}
                className="w-full h-full object-cover"
                style={{ filter: "grayscale(30%)", transition: "all 0.35s ease" }}
              />
            </div>
            <div
              className="cta-btn inline-block mt-4"
              style={{ fontSize: 17, padding: "6px 16px", textTransform: "none", cursor: "pointer" }}
            >
              Founder
            </div>
          </div>

          <div>
            <h3
              className="font-serif-garuda font-bold mb-1"
              style={{ fontSize: "clamp(22px, 3vw, 36px)", transition: "all 0.3s ease" }}
            >
              {COMPANY.founder}
            </h3>
            <div
              className="font-condensed mb-3"
              style={{ color: GOLD, fontSize: 13, letterSpacing: 3 }}
            >
              {/* (RETD) */}
            </div>

            <div style={{ height: 1, background: "rgba(212,175,55,0.15)", marginBottom: 16 }} />

            <p
              className="text-sm leading-loose"
              style={{ color: "rgba(255,255,255,0.6)", marginBottom: 20, transition: "all 0.3s ease" }}
            >
              With over three decades of distinguished service in the Indian Army,
              Satya brings practical ground based expertise, strategic vision, and uncompromising discipline.
              His core expertise spans deployment of tactical security, strategic intelligence, VIP security and close protection, as well as crowd and crisis management.
              He also has strong experience in industrial and institutional security, combining military precision with a strong sense of civilian responsibility.
            </p>

            <button
              className="leadership-view-profile-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleLeaderClick("founder");
              }}
              style={{
                background: "transparent",
                color: GOLD,
                border: `1px solid ${GOLD}`,
                padding: "10px 20px",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "1px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                borderRadius: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                textTransform: "uppercase",
              }}
            >
              View Profile
              <span style={{ transition: "all 0.3s ease" }}>→</span>
            </button>
          </div>
        </div>

        {/* ── Ops Manager ── update details below when ready ──────────────── */}
        <div
          className="founder-card founder-card-layout leadership-card-clickable reveal"
          onClick={() => handleLeaderClick("ops")}
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: 48,
            padding: 48,
            alignItems: "flex-start",
            marginTop: 0,
            cursor: "pointer",
            transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            borderRadius: "8px",
          }}
        >
          <div className="text-center" style={{ minWidth: 180 }}>
            <div
              className="mx-auto overflow-hidden"
              style={{
                width: 160, height: 160,
                borderRadius: "50%",
                border: `4px solid ${GOLD}`,
                boxShadow: "0 0 40px rgba(212,175,55,0.25)",
                transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <img
                src="/krishna.png"          
                alt="Operations Manager"         
                className="w-full h-full object-cover"
                style={{ filter: "grayscale(30%)", transform: "scale(1.2)", transformOrigin: "center 20%", objectPosition: "center 20%", transition: "all 0.35s ease" }}
              />
            </div>
            <div
              className="cta-btn inline-block mt-4"
              style={{ fontSize: 17, padding: "6px 16px", textTransform: "none", cursor: "pointer" }}
            >
              Ops Manager                     
            </div>
          </div>

          <div>
            <h3
              className="font-serif-garuda font-bold mb-1"
              style={{ fontSize: "clamp(22px, 3vw, 36px)", marginTop: 0, transition: "all 0.3s ease" }}
            >
              Bommana Mohan Krishna
            </h3>
            <div
              className="font-condensed mb-3"
              style={{ color: GOLD, fontSize: 13, letterSpacing: 3 }}
            >
              {/* (RETD)                      */}
            </div>
            <div style={{ height: 1, background: "rgba(212,175,55,0.15)", marginBottom: 16 }} />

            <p
              className="text-sm leading-loose"
              style={{ color: "rgba(255,255,255,0.6)", marginBottom: 20, transition: "all 0.3s ease" }}
            >
              Mr. Mohan Krishna is a highly experienced security professional with over two decades of service in the Indian Army and Central Government Intelligence agencies. He possesses strong expertise in signal communication systems, CCTV surveillance, and tactical intelligence operations. Known for his unwavering discipline, physical fitness, and sharp strategic mindset, he has successfully handled critical and sensitive assignments in demanding environments. His ability to integrate technology with security practices makes him a valuable asset. At Garuda Security Services & Consultancy, he contributes significantly to delivering efficient, reliable, and intelligence-driven security solutions with the highest standards of professionalism and operational excellence.
            </p>

            <button
              className="leadership-view-profile-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleLeaderClick("ops");
              }}
              style={{
                background: "transparent",
                color: GOLD,
                border: `1px solid ${GOLD}`,
                padding: "10px 20px",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "1px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                borderRadius: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                textTransform: "uppercase",
              }}
            >
              View Profile
              <span style={{ transition: "all 0.3s ease" }}>→</span>
            </button>

          </div>
        </div>

        {/* ── Company Profile PDF Section ─────────────────────────────────── */}
        <div className="company-profile-wrapper reveal">
          {/* Premium Accent Bar */}
          <div className="company-profile-accent-bar" />

          {/* Main Container */}
          <div className="company-profile-container">
            {/* Header Section */}
            <div className="company-profile-header">
              <div className="company-profile-title-section">
                <div className="company-profile-icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="19" x2="12" y2="19" />
                  </svg>
                </div>
                <div>
                  <h3 className="company-profile-title">
                    <span className="gold-text">Company</span> Profile
                  </h3>
                  <p className="company-profile-subtitle">
                    View or download our complete company profile
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="company-profile-buttons">
                {/* Download Button */}
                <a
                  href="/company-profile.pdf"
                  download="Garuda-Security-Company-Profile.pdf"
                  className="company-profile-btn-download"
                  title="Download Company Profile PDF"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download</span>
                </a>

                {/* Open in New Tab Button */}
                <button
                  className="company-profile-btn-open"
                  onClick={() => window.open("/company-profile.pdf", "_blank")}
                  title="Open PDF in new tab"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  <span>Open</span>
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="company-profile-description">
              Explore our comprehensive company brochure showcasing Garuda Security Services & Consultancy's vision, expertise, and commitment to delivering world-class security solutions.
            </p>

            {/* PDF Viewer Container */}
            <div className="company-profile-viewer-wrapper">
              <div className="company-profile-viewer">
                <iframe
                  src="/company-profile.pdf"
                  width="100%"
                  height="600"
                  style={{
                    border: "none",
                    display: "block",
                    borderRadius: "inherit",
                  }}
                  title="Garuda Security Company Profile"
                />
              </div>
              {/* Hover Overlay - Clickable CTA */}
              <button
                className="company-profile-overlay"
                onClick={() => window.open("/company-profile.pdf", "_blank")}
                title="Click to open full PDF in new tab"
                aria-label="View full company profile PDF"
              >
                <div className="company-profile-overlay-content">
                  View Full Brochure
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Leadership Modal */}
      {selectedLeader && (
        <LeadershipModal
          leader={selectedLeader}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}