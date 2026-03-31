import { GOLD, BLACK } from "../data/constants";

export default function Recruitment() {
  // Google Form URL for recruitment applications
  const googleFormUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSf4SXgP4Qux4f8eMNhElkRXW2trBGGpOFGP1UDx3KVl4so0cg/viewform?usp=dialog";

  return (
    <section
      id="recruitment"
      style={{
        background: BLACK,
        padding: "80px 32px",
      }}
    >
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12" style={{ marginBottom: 48 }}>
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>
            Join Our Team
          </div>
          <h2
            className="reveal font-serif-garuda font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 59px)" }}
          >
            Recruitment of Security <span className="gold-text">Guards</span>
          </h2>
        </div>

        {/* Recruitment Card Container */}
        <div
          className="reveal"
          style={{
            maxWidth: 700,
            margin: "0 auto",
            padding: "48px 40px",
            background: `linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0.03) 100%)`,
            border: `2px solid ${GOLD}`,
            borderRadius: 12,
            boxShadow: `0 0 40px rgba(212,175,55,0.1), inset 0 0 20px rgba(212,175,55,0.05)`,
          }}
        >
          {/* Card Content */}
          <div className="text-center">
            {/* Icon/Graphic */}
            <div style={{ marginBottom: 24 }}>
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                style={{ margin: "0 auto", opacity: 0.8 }}
              >
                <circle cx="30" cy="15" r="8" stroke={GOLD} strokeWidth="2" fill="none" />
                <path
                  d="M15 28C15 23.58 21.72 20 30 20C38.28 20 45 23.58 45 28V35H15V28Z"
                  stroke={GOLD}
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M20 35V45C20 50.52 24.47 55 30 55C35.53 55 40 50.52 40 45V35"
                  stroke={GOLD}
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>

            {/* Description */}
            <p
              className="font-serif-garuda font-bold mb-4"
              style={{
                fontSize: "clamp(18px, 2.5vw, 26px)",
                color: "white",
                marginBottom: 20,
              }}
            >
              We're Hiring Dedicated Security Professionals
            </p>

            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: 1.8,
                marginBottom: 32,
              }}
            >
              Are you looking for a rewarding career in security? Garuda Security Services is
              actively recruiting skilled and dedicated security guards. Join our team and be
              part of a professional organization committed to excellence and integrity.
            </p>

            {/* Key Highlights */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 32,
                fontSize: 13,
                color: GOLD,
              }}
            >
              <div style={{ padding: 12 }}>
                <p style={{ marginBottom: 4 }}>✓ Competitive Salary</p>
              </div>
              <div style={{ padding: 12 }}>
                <p style={{ marginBottom: 4 }}>✓ Professional Training</p>
              </div>
              <div style={{ padding: 12 }}>
                <p style={{ marginBottom: 4 }}>✓ Career Growth</p>
              </div>
              <div style={{ padding: 12 }}>
                <p style={{ marginBottom: 4 }}>✓ Benefits Package</p>
              </div>
            </div>

            {/* Apply Button */}
            <a
              href={googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn reveal"
              style={{
                display: "inline-block",
                padding: "14px 40px",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.3s ease",
                letterSpacing: 1,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 8px 24px rgba(212,175,55,0.3)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              APPLY NOW
            </a>
          </div>
        </div>

        {/* Additional Info */}
        <div
          className="text-center mt-12"
          style={{
            marginTop: 48,
            color: "rgba(255,255,255,0.5)",
            fontSize: 15,
          }}
        >
          <p>
            Fill out the application form to apply. Our recruitment team will review your
            application and contact you within 5-7 business days.
          </p>
        </div>
      </div>
    </section>
  );
}
