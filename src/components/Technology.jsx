import { GOLD, DARK } from "../data/constants";
import { Icon } from "./Icons";
import { TECH_SERVICES } from "../data/siteData";
import { useState } from "react";

// ── Tech Service Modal Component ──────────────────────────────────────────────
function TechServiceModal({ service, onClose }) {
  if (!service) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("tech-modal-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="tech-modal-backdrop" onClick={handleBackdropClick}>
      <div className="tech-modal">
        {/* Close Button */}
        <button
          className="tech-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Modal Content */}
        <div className="tech-modal-content">
          {/* Images Container */}
          {service.image || service.images ? (
            <div className="tech-modal-images">
              {service.image && (
                <div className="tech-modal-image">
                  <img src={service.image} alt={service.title} />
                </div>
              )}
              {service.images && Array.isArray(service.images) && (
                <div className="tech-modal-images-grid">
                  {service.images.map((img, idx) => (
                    <div key={idx} className="tech-modal-image">
                      <img src={img} alt={`${service.title} ${idx + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="tech-modal-icon">
              <Icon name={service.iconKey} size={40} />
            </div>
          )}

          {/* Title */}
          <h3 className="tech-modal-title">{service.title}</h3>

          {/* Description */}
          <p className="tech-modal-description">{service.fullDesc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Technology() {
  const [selectedService, setSelectedService] = useState(null);

  const handleCardClick = (service) => {
    setSelectedService(service);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    document.body.style.overflow = "unset";
  };

  return (
    <section id="technology" style={{ background: DARK, padding: "100px 32px" }}>
      <div className="max-w-content mx-auto">

        {/* Header */}
        <div className="text-center mb-18" style={{ marginBottom: 72 }}>
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>Technology Division</div>
          <h2
            className="reveal font-serif-garuda font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
          >
            Advanced <span className="gold-text">Surveillance</span> Technology
          </h2>
          <p className="reveal mt-3 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            Military-grade AI-powered monitoring systems
          </p>
        </div>

        {/* Feature image banner */}
        <div
          className="reveal-scale relative overflow-hidden mb-16"
          style={{ border: "1px solid rgba(212,175,55,0.15)" }}
        >
          <img
            src="/camera.png"
            alt="Surveillance Command Center"
            className="w-full object-cover"
            style={{
              height: "clamp(280px, 40vw, 520px)",
              filter: "brightness(0.55) saturate(0.7)",
            }}
          />
          {/* Vignette overlay */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, rgba(11,11,11,0.6), transparent, rgba(11,11,11,0.6))" }}
          />
          {/* Caption */}
          <div
            className="absolute flex justify-between items-end flex-wrap gap-4"
            style={{ bottom: 32, left: 40, right: 40 }}
          >
            <div>
              <div
                className="gold-text font-condensed mb-2"
                style={{ fontSize: 13, letterSpacing: 3 }}
              >
                COMMAND &amp; CONTROL
              </div>
              <div
                className="font-serif-garuda font-bold text-white"
                style={{ fontSize: "clamp(20px, 3vw, 36px)" }}
              >
                Real-Time Intelligence Platform
              </div>
            </div>
            <a href="#contact" className="cta-btn whitespace-nowrap">
              LEARN MORE
            </a>
          </div>
        </div>

        {/* Tech services grid */}
        <div className="section-label reveal mb-7" style={{ fontSize: 16 }}>Technology Services</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 4,
          }}
        >
          {TECH_SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="tech-card reveal tech-card-interactive"
              style={{ transitionDelay: `${i * 0.09}s`, cursor: "pointer" }}
              onClick={() => handleCardClick(s)}
            >
              <div style={{ color: GOLD, marginBottom: 14 }}>
                <Icon name={s.iconKey} size={24} />
              </div>
              <div
                className="font-condensed font-bold mb-1"
                style={{ fontSize: 18, letterSpacing: 1 }}
              >
                {s.title}
              </div>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                {s.desc}
              </p>
              <div className="tech-card-accent" />
              <div className="tech-card-hover-hint">Click to learn more</div>
            </div>
          ))}
        </div>

        {/* Tech Service Modal */}
        <TechServiceModal service={selectedService} onClose={handleCloseModal} />
      </div>
    </section>
  );
}
