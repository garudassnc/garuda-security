import { GOLD, DARK, BLACK } from "../data/constants";
import { ShieldIcon, Icon } from "./Icons";
import { STATS } from "../data/siteData";
import { useAnimatedCounter } from "../hooks/useAnimatedCounter";

// ── Legacy Band ───────────────────────────────────────────────────────────────
export function LegacyBand() {
  return (
    <section
      className="shield-bg"
      style={{
        background: DARK,
        borderTop: "1px solid rgba(212,175,55,0.1)",
        borderBottom: "1px solid rgba(212,175,55,0.1)",
        padding: "80px 32px",
      }}
    >
      <div className="max-w-content mx-auto text-center">

        {/* Decorative divider */}
        <div className="reveal flex items-center justify-center gap-4 mb-5">
          <div style={{ width: 60, height: 1, background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
          <ShieldIcon size={28} />
          <div style={{ width: 60, height: 1, background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
        </div>

        <h2
          className="reveal font-serif-garuda font-bold leading-tight mb-6"
          style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
        >
          <span className="gold-text">34+ Years</span>
          <br />
          <span className="text-white">of Distinguished Military Service</span>
        </h2>

        <p
          className="reveal mx-auto text-base leading-loose"
          style={{ color: "rgba(255,255,255,0.55)", maxWidth: 700 }}
        >
          Founded by Lt Col B Satyanarayana (Retd), Garuda Security combines
          battlefield-tested discipline with cutting-edge surveillance technology
          to deliver unparalleled protection for India's most valued assets.
        </p>
      </div>
    </section>
  );
}

// ── Stats Strip ───────────────────────────────────────────────────────────────
export function Stats() {
  return (
    <section style={{ background: BLACK, padding: "80px 32px" }}>
      <div
        className="max-w-content mx-auto"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 2,
        }}
      >
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  );
}

// ── Individual Stat Card with Animated Counter ────────────────────────────────
function StatCard({ stat, index }) {
  const { displayValue, elementRef } = useAnimatedCounter(stat.value, 2500);

  return (
    <div
      ref={elementRef}
      className="stat-card reveal"
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="flex justify-center mb-3" style={{ color: GOLD }}>
        <Icon name={stat.iconKey} size={24} />
      </div>
      <div
        className="gold-text font-condensed font-bold leading-none"
        style={{ fontSize: 54, letterSpacing: -1 }}
      >
        {displayValue}
      </div>
      <div
        className="font-condensed uppercase mt-2"
        style={{ fontSize: 12, letterSpacing: 3, color: "rgba(255,255,255,0.45)" }}
      >
        {stat.label}
      </div>
    </div>
  );
}
