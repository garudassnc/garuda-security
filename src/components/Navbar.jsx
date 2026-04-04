import { useState, useEffect } from "react";
import GarudaLogo from "./GarudaLogo";
import { MenuIcon, XIcon } from "./Icons";
import { GOLD, COMPANY } from "../data/constants";

const NAV_LINKS = ["Services", "Technology", "About", "Recruitment", "Contact"];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle ESC key to close menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Lock/unlock body scroll when menu opens
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* ── Main nav bar ───────────────────────────────────────────────── */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="flex items-center justify-between max-w-content mx-auto px-8">

          {/* Logo */}
          <a href="#home" className="flex items-center no-underline leading-none">
            <GarudaLogo height={scrolled ? 48 : 56} />
          </a>

          {/* Desktop links */}
          <div className="hide-mobile flex items-center gap-10">
            {NAV_LINKS.map((link) =>
              link === "Contact" ? (
                <a key={link} href="#contact" className="cta-btn" style={{ color: "#000" }}>
                  {link}
                </a>
              ) : (
                <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
                  {link}
                </a>
              )
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="show-mobile bg-transparent border-none cursor-pointer p-1"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {/* ── Mobile overlay backdrop ─────────────────────────────────────── */}
      <div
        onClick={closeMenu}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.6)",
          zIndex: 40,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.3s",
        }}
      />

      {/* ── Mobile slide-in menu ────────────────────────────────────────── */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            closeMenu();
          }}
          className="mobile-menu-close"
          aria-label="Close navigation menu"
          type="button"
        >
          <XIcon />
        </button>

        <div className="flex flex-col gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={closeMenu}
              className="font-condensed text-base sm:text-xl font-semibold uppercase no-underline break-words"
              style={{
                letterSpacing: 3,
                color: link === "Contact" ? GOLD : "rgba(255,255,255,0.85)",
              }}
            >
              {link}
            </a>
          ))}
        </div>

        <div
          className="mt-auto pt-6"
          style={{ borderTop: "1px solid rgba(212,175,55,0.2)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: 1 }}>
            {COMPANY.phone}
          </p>
        </div>
      </div>
    </>
  );
}
