import { GOLD, BLACK, COMPANY } from "../data/constants";

export default function LocationMap() {
  // Google Maps embed URL - converts the location into an embeddable map
  // Using the location data from constants with proper encoding for Google Maps embed
  const locationQuery = encodeURIComponent(COMPANY.location);
  const mapsEmbedUrl = `https://www.google.com/maps?q=${locationQuery}&output=embed`;

  return (
    <section
      style={{
        background: BLACK,
        padding: "80px 32px",
      }}
    >
      <div className="max-w-content mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12" style={{ marginBottom: 48 }}>
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>
            Find Us
          </div>
          <h2
            className="reveal font-serif-garuda font-bold"
            style={{ fontSize: "clamp(28px, 4vw, 59px)" }}
          >
            Our <span className="gold-text">Location</span>
          </h2>
        </div>

        {/* Map Container */}
        <div
          className="reveal w-full overflow-hidden rounded-lg"
          style={{
            border: `2px solid ${GOLD}`,
            boxShadow: `0 0 30px rgba(212,175,55,0.15)`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {/* Embedded Google Maps */}
          <iframe
            src={mapsEmbedUrl}
            width="100%"
            height="500"
            style={{
              border: 0,
              display: "block",
              minHeight: "clamp(300px, 60vh, 500px)",
              height: "clamp(300px, 60vh, 500px)",
            }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Garuda Security Services and Consultancy Location"
          />
        </div>

        {/* Location Info Below Map */}
        <div
          className="location-info-box"
          style={{
            marginTop: 48,
            padding: "32px",
            background: "rgba(212,175,55,0.05)",
            borderRadius: 8,
            border: `1px solid rgba(212,175,55,0.1)`,
          }}
        >
          <p
            className="font-serif-garuda font-bold mb-2"
            style={{
              fontSize: "clamp(18px, 2vw, 24px)",
              color: "white",
            }}
          >
            Visit Our Office
          </p>

          <p
            style={{
              color: GOLD,
              fontSize: 14,
              lineHeight: 1.8,
              marginBottom: 16,
              letterSpacing: 0.5,
            }}
          >
            {COMPANY.location}
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={`https://maps.app.goo.gl/ZNT6fwY4AHMZ3Jtu9`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn"
              style={{
                padding: "10px 24px",
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              GET DIRECTIONS
            </a>
            <a
              href={`tel:${COMPANY.phone}`}
              className="cta-btn"
              style={{
                padding: "10px 24px",
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              CALL US
            </a>
          </div>
        </div>

        {/* Additional Info */}
        <div
          className="text-center mt-8"
          style={{
            marginTop: 32,
            color: "rgba(255,255,255,0.5)",
            fontSize: 15  ,
          }}
        >
          <p>
            The map above shows our exact location. You can zoom, pan, and explore the area around our office.
            Contact us for security consultancy and services in your region.
          </p>
        </div>
      </div>
    </section>
  );
}
