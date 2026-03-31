import { useState, useEffect, useRef } from "react";
import { GOLD, COMPANY } from "../data/constants";
import GarudaLogo from "./GarudaLogo";
import { PhoneIcon, MailIcon, MapPinIcon } from "./Icons";
import { FOOTER_LINKS } from "../data/siteData";

const CONTACT_ROWS = [
  { icon: <PhoneIcon size={14} />, value: COMPANY.phone    },
  { icon: <MailIcon  size={14} />, value: COMPANY.email    },
  { icon: <MapPinIcon size={14}/>, value: COMPANY.location },
];

// Premium Signature Bar Component
const SignatureBar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const wrapperRef = useRef(null);

  const handleMouseEnter = () => setIsExpanded(true);
  const handleMouseLeave = () => setIsExpanded(false);
  const handleTap = () => setIsExpanded(!isExpanded);

  // Scroll detection with Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Keep observing for re-trigger on scroll back
        }
      },
      { threshold: 0.1 }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }

    return () => {
      if (wrapperRef.current) {
        observer.unobserve(wrapperRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={wrapperRef}
      className="signature-bar-wrapper"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
      }}
    >
      {/* Elegant gradient top border */}
      <div
        style={{
          height: "2px",
          background: `linear-gradient(90deg, 
            rgba(212,175,55,0) 0%, 
            rgba(212,175,55,0.6) 25%,
            rgba(212,175,55,0.8) 50%, 
            rgba(212,175,55,0.6) 75%,
            rgba(212,175,55,0) 100%)`,
          boxShadow: "0 0 16px rgba(212,175,55,0.3)",
        }}
      />

      {/* Main signature bar */}
      <div
        className="signature-bar"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleTap}
        style={{
          background: "rgba(0, 0, 0, 0.4)",
          backdropFilter: "blur(8px)",
          padding: "14px 32px",
          cursor: "pointer",
          transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          height: isExpanded ? "auto" : "48px",
          display: "flex",
          alignItems: isExpanded ? "flex-start" : "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Compact View */}
        <div
          style={{
            opacity: isExpanded ? 0 : 1,
            transform: isExpanded ? "translateY(-10px)" : "translateY(0)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
            pointerEvents: isExpanded ? "none" : "auto",
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              color: "rgba(255, 255, 255, 0.65)",
              margin: 0,
              letterSpacing: "0.3px",
              fontWeight: 400,
            }}
          >
            <span style={{ color: "rgba(255, 255, 255, 0.75)" }}>
              Built with precision by Vishnu Sai Nakkina
            </span>
            <span style={{ color: "rgba(212, 175, 55, 0.5)", margin: "0 8px" }}>•</span>
            <span style={{ color: "rgba(255, 255, 255, 0.75)" }}>
              Designed by Vamsi Krishna Bommana
            </span>
          </p>
        </div>

        {/* Expanded View */}
        <div
          style={{
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
            pointerEvents: isExpanded ? "auto" : "none",
            width: "100%",
            textAlign: "center",
            paddingTop: isExpanded ? "8px" : "0",
            paddingBottom: isExpanded ? "8px" : "0",
          }}
        >
          <div style={{ marginBottom: "8px" }}>
            <p
              style={{
                fontSize: "12px",
                margin: "0 0 4px 0",
                color: "rgba(255, 255, 255, 0.7)",
                letterSpacing: "0.2px",
              }}
            >
              <span style={{ fontWeight: 600, color: "rgba(255, 255, 255, 0.85)" }}>
                Vishnu Sai Nakkina
              </span>
              <span style={{ color: "rgba(212, 175, 55, 0.5)", margin: "0 6px" }}>—</span>
              <span style={{ color: "rgba(255, 255, 255, 0.65)" }}>
                Full Stack Developer
              </span>
            </p>
            <a
              href="mailto:vishnusainakkina@gmail.com"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: "11px",
                color: GOLD,
                textDecoration: "none",
                transition: "opacity 0.3s ease",
                display: "inline-block",
                borderBottom: `1px solid ${GOLD}`,
              }}
              onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.target.style.opacity = "1")}
            >
              vishnusainakkina@gmail.com
            </a>
          </div>

          <div>
            <p
              style={{
                fontSize: "12px",
                margin: "0 0 4px 0",
                color: "rgba(255, 255, 255, 0.7)",
                letterSpacing: "0.2px",
              }}
            >
              <span style={{ fontWeight: 600, color: "rgba(255, 255, 255, 0.85)" }}>
                Vamsi Krishna Bommana
              </span>
              <span style={{ color: "rgba(212, 175, 55, 0.5)", margin: "0 6px" }}>—</span>
              <span style={{ color: "rgba(255, 255, 255, 0.65)" }}>
                Designer & Planner
              </span>
            </p>
            <a
              href="mailto:vamsironaldo78@gmail.com"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: "11px",
                color: GOLD,
                textDecoration: "none",
                transition: "opacity 0.3s ease",
                display: "inline-block",
                borderBottom: `1px solid ${GOLD}`,
              }}
              onMouseEnter={(e) => (e.target.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.target.style.opacity = "1")}
            >
              vamsironaldo78@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Responsive CSS */}
      <style>{`
        @media (max-width: 640px) {
          .signature-bar {
            padding: 12px 20px !important;
            height: auto;
          }

          .signature-bar p {
            font-size: 11px !important;
            white-space: normal !important;
          }

          .signature-bar > div {
            max-width: 100%;
          }

          .signature-bar > div:first-child {
            display: block !important;
          }
        }

        @media (max-width: 480px) {
          .signature-bar {
            padding: 10px 16px !important;
          }

          .signature-bar p {
            font-size: 10px !important;
          }

          .signature-bar a {
            font-size: 10px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(212,175,55,0.1)",
        padding: "60px 32px 32px",
      }}
    >
      <div className="max-w-content mx-auto">
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 32,
            marginBottom: 48,
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ marginBottom: 20, lineHeight: 0 }}>
              <GarudaLogo height={72} />
            </div>
            <p
              className="text-sm leading-loose"
              style={{ color: "rgba(255,255,255,0.4)", maxWidth: 260 }}
            >
              Elite security solutions backed by 34+ years of Indian Army
              leadership and cutting-edge surveillance technology.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div
              className="font-condensed uppercase mb-6"
              style={{ fontSize: 12, letterSpacing: 3, color: GOLD }}
            >
              Quick Links
            </div>
            {FOOTER_LINKS.map(({ label, href }) => (
              <div key={label} style={{ marginBottom: 14 }}>
                <a
                  href={href}
                  className="text-sm no-underline transition-colors"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                  onMouseEnter={(e) => (e.target.style.color = GOLD)}
                  onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
                >
                  {label}
                </a>
              </div>
            ))}
          </div>

          {/* Contact info */}
          <div>
            <div
              className="font-condensed uppercase mb-6"
              style={{ fontSize: 12, letterSpacing: 3, color: GOLD }}
            >
              Contact
            </div>
            {CONTACT_ROWS.map(({ icon, value }) => (
              <div
                key={value}
                className="flex gap-2 items-start text-sm mb-3"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                <span style={{ color: GOLD, flexShrink: 0, marginTop: 2 }}>{icon}</span>
                {value}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex justify-between items-center flex-wrap gap-3 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            © 2026 {COMPANY.name}. All rights reserved.
          </p>
          <span
            className="font-condensed uppercase"
            style={{ fontSize: 11, letterSpacing: 3, color: "rgba(212,175,55,0.5)" }}
          >
            Securing What Matters Most
          </span>
        </div>
      </div>

      {/* Premium Signature Bar - Full Width */}
      <SignatureBar />
    </footer>
  );
}
