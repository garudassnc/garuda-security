import { DARK, GOLD } from "../data/constants";
import { Icon } from "./Icons";
import { INDUSTRIES } from "../data/siteData";
import { useState } from "react";

// ── Industry Modal Component ──────────────────────────────────────────────────
function IndustryModal({ industry, onClose }) {
  if (!industry) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("industry-modal-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="industry-modal-backdrop" onClick={handleBackdropClick}>
      <div className="industry-modal">
        {/* Close Button */}
        <button
          className="industry-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Modal Content */}
        <div className="industry-modal-content">
          {/* Image - Displays at the top of the popup */}
          {industry.image && (
            <div className="industry-modal-image">
              <img src={industry.image} alt={industry.label} />
            </div>
          )}

          {/* Title */}
          <h3 className="industry-modal-title">{industry.label}</h3>

          {/* Description */}
          <p className="industry-modal-description">{industry.fullDesc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Industries() {
  const [selectedIndustry, setSelectedIndustry] = useState(null);

  const handleCardClick = (industry) => {
    setSelectedIndustry(industry);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setSelectedIndustry(null);
    document.body.style.overflow = "unset";
  };

  return (
    <section style={{ background: DARK, padding: "100px 32px" }}>
      <div className="max-w-content mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>Sectors</div>
          <h2
            className="reveal font-serif-garuda font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
          >
            Industries We <span className="gold-text">Protect</span>
          </h2>
          <p className="reveal mt-3 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            Trusted security partner across diverse sectors
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 4,
          }}
        >
          {INDUSTRIES.map((ind, i) => (
            <div
              key={ind.label}
              className="industry-card reveal industry-card-interactive"
              style={{ transitionDelay: `${i * 0.08}s`, cursor: "pointer" }}
              onClick={() => handleCardClick(ind)}
            >
              <div className="industry-icon-wrap">
                <Icon name={ind.iconKey} size={28} />
              </div>
              <div
                className="font-condensed font-semibold"
                style={{ fontSize: 15, letterSpacing: 1, color: "rgba(255,255,255,0.85)" }}
              >
                {ind.label}
              </div>
              <div className="industry-card-hover-hint">Click to learn more</div>
            </div>
          ))}
        </div>

        {/* Industry Modal */}
        <IndustryModal industry={selectedIndustry} onClose={handleCloseModal} />
      </div>
    </section>
  );
}
