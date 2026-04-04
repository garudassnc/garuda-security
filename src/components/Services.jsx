import { GOLD, BLACK } from "../data/constants";
import { Icon } from "./Icons";
import { PERSONNEL_SERVICES, CAPABILITY_CARDS } from "../data/siteData";
import { useRef, useState } from "react";

// ── Personnel Photo Card ──────────────────────────────────────────────────────
function PersonnelCard({ img, title, desc, iconKey, delay }) {
  return (
    <div className="personnel-card reveal" style={{ transitionDelay: `${delay}s` }}>
      <img src={img} alt={title} />
      <div className="personnel-overlay">
        <div style={{ color: GOLD, marginBottom: 6 }}>
          <Icon name={iconKey} size={22} />
        </div>
        <div className="font-condensed font-bold text-xl" style={{ letterSpacing: 1 }}>
          {title}
        </div>
        <div className="personnel-accent" />
        <p className="text-sm mt-2" style={{ color: "rgba(255,255,255,0.65)" }}>
          {desc}
        </p>
      </div>
    </div>
  );
}

// ── Service Modal Component ───────────────────────────────────────────────────
function ServiceModal({ service, onClose }) {
  if (!service) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("service-modal-backdrop")) {
      onClose();
    }
  };

  return (
    <div className="service-modal-backdrop" onClick={handleBackdropClick}>
      <div className="service-modal">
        {/* Close Button */}
        <button
          className="service-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Modal Content */}
        <div className="service-modal-content">
          {/* Image - Displays at the top of the popup */}
          {service.image && (
            <div className="service-modal-image">
              <img src={service.image} alt={service.title} />
            </div>
          )}

          {/* Title */}
          <h3 className="service-modal-title">{service.title}</h3>

          {/* Bullet Points - Point-wise readable format */}
          {service.bulletPoints && Array.isArray(service.bulletPoints) ? (
            <ul className="service-modal-bullet-list">
              {service.bulletPoints.map((point, index) => (
                <li key={index} className="service-modal-bullet-point">
                  {point}
                </li>
              ))}
            </ul>
          ) : (
            <p className="service-modal-description">{service.fullDesc}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Capability Card (icon grid) ───────────────────────────────────────────────
function CapabilityCard({ image, iconKey, title, desc, bulletPoints, fullDesc, delay, onCardClick }) {
  return (
    <div
      className="service-card reveal service-card-interactive"
      style={{ transitionDelay: `${delay}s`, cursor: "pointer" }}
      onClick={() => onCardClick({ image, iconKey, title, desc, bulletPoints, fullDesc })}
    >
      <div className="icon-circle">
        <Icon name={iconKey} size={22} />
      </div>
      <div className="font-condensed font-bold text-base sm:text-lg mb-2" style={{ letterSpacing: 0.5 }}>
        {title}
      </div>
      <p className="text-xs sm:text-sm leading-relaxed break-words w-full px-1" style={{ color: "rgba(255,255,255,0.5)" }}>
        {desc}
      </p>
      <div className="service-card-hover-hint">Click to learn more</div>
    </div>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────
function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <div className="section-label reveal justify-center">{label}</div>
      <h2
        className="reveal font-serif-garuda font-bold"
        style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p className="reveal mt-3 text-xs sm:text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ── Services Section ──────────────────────────────────────────────────────────
export default function Services() {
  const scrollContainerRef = useRef(null);
  const [selectedService, setSelectedService] = useState(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340; // Card width + gap
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll =
        direction === "left"
          ? currentScroll - scrollAmount
          : currentScroll + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const handleCardClick = (service) => {
    setSelectedService(service);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    document.body.style.overflow = "unset";
  };

  return (
    <section id="services" style={{ background: BLACK, padding: "100px 32px" }}>
      <div className="max-w-content mx-auto">

        {/* Personnel Division */}
        <SectionHeader
          label={<span style={{ fontSize: 20 }}>Security Division</span>}
          title='Our <span class="gold-text">Team</span>  of Elite Personnel'
          subtitle="Elite trained professionals with military-grade discipline"
        />

        <div className="personnel-scroll-wrapper">
          <button
            className="personnel-nav-btn personnel-nav-btn-left"
            onClick={() => scroll("left")}
            aria-label="Scroll left through personnel cards"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <div className="personnel-scroll-container" ref={scrollContainerRef}>
            {PERSONNEL_SERVICES.map((p, i) => (
              <PersonnelCard key={p.title} {...p} delay={i * 0.1} />
            ))}
          </div>

          <button
            className="personnel-nav-btn personnel-nav-btn-right"
            onClick={() => scroll("right")}
            aria-label="Scroll right through personnel cards"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>

        {/* Our Capabilities */}
        <SectionHeader
          label={<span style={{ fontSize: 16 }}>What We Offer</span>}
          title='Our <span class="gold-text">Specializations</span>'
          subtitle="Comprehensive security solutions tailored for modern threats"
        />

        <div className="section-label reveal mb-7" style={{ fontSize: 16 }}>Security Personnel Services</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(clamp(150px, 80vw, 180px), 1fr))",
            gap: "clamp(8px, 2vw, 16px)",
          }}
        >
          {CAPABILITY_CARDS.map((c, i) => (
            <CapabilityCard key={c.title} {...c} delay={i * 0.08} onCardClick={handleCardClick} />
          ))}
        </div>

        {/* Service Modal */}
        <ServiceModal service={selectedService} onClose={handleCloseModal} />
      </div>
    </section>
  );
}
