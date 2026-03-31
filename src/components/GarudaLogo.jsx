import { LOGO_URL } from "../data/constants";

/**
 * GarudaLogo
 * Renders the official Garuda Security logo from /public/logo.png.
 * Place Garuda_Final_Logo.png in your /public folder renamed to logo.png.
 * mix-blend-mode: lighten makes the black background invisible on dark surfaces.
 */
export default function GarudaLogo({ height = 100 }) {
  return (
    <img
      src="/logo.png"
      alt="Garuda Security Services and Consultancy Logo"
      style={{
        height: "110px",
        width: "auto",
        display: "block",
        objectFit: "contain",
        flexShrink: 0,
        transition: "height 0.4s ease",
        mixBlendMode: "lighten",
      }}
      loading="eager"
      decoding="async"
    />
  );
}