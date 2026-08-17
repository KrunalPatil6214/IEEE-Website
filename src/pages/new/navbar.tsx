import { useState, useEffect } from "react";
import { useTheme } from "./new";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const links = ["About", "Domains", "Events", "Achievements", "Team", "Contact"];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveLink(id.toLowerCase());
    setMenuOpen(false);
  };

  const navBg = isDark
    ? scrolled ? "rgba(18,16,16,0.92)" : "transparent"
    : scrolled ? "rgba(247,243,235,0.92)" : "transparent";

  const borderBot = scrolled ? `1px solid ${isDark ? "rgba(247,243,235,0.08)" : "rgba(26,20,16,0.10)"}` : "none";

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          height: 64,
          zIndex: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 40px",
          background: navBg,
          backdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
          borderBottom: borderBot,
          transition: "background 400ms, backdrop-filter 400ms, border-bottom 400ms",
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "6px 14px",
            border: "1px solid var(--border-ieee)",
            background: "rgba(0,102,153,0.05)",
            display: "flex",
            gap: 0,
            alignItems: "center",
            cursor: "none",
            position: "relative",
            transition: "border-color 300ms",
          }}
        >
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 17, color: "#006699", paddingRight: 10 }}>
            IEEE
          </span>
          <div style={{ width: 1, height: 28, background: isDark ? "rgba(247,243,235,0.12)" : "rgba(26,20,16,0.12)", marginRight: 10 }} />
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8.5, fontWeight: 500, letterSpacing: "0.15em", color: "var(--text-sec)", textTransform: "uppercase" }}>ADYPSOE</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 7, color: "var(--text-tert)", letterSpacing: "0.08em" }}>Student Branch</div>
          </div>
        </div>

        {/* Nav links — desktop */}
        <div className="nav-links" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {links.map((l) => (
            <button
              key={l}
              className={`nav-link ${activeLink === l.toLowerCase() ? "active" : ""}`}
              style={{ background: "none", border: "none", cursor: "none" }}
              onClick={() => scrollTo(l)}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="nav-controls" style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* DIP Switch — Dark/Light Mode */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: "0.12em", color: "var(--text-ghost)" }}>
              {isDark ? "DARK" : "LITE"}
            </span>
            <div className="dip-switch" onClick={toggleTheme}>
              <div className={`dip-knob ${isDark ? "left" : "right"}`} />
            </div>
          </div>

          {/* Join Button — hidden on mobile */}
          <button className="join-btn join-btn-desktop" onClick={() => scrollTo("contact")}>
            JOIN IEEE →
            <span className="jc tl" /><span className="jc tr" />
            <span className="jc bl" /><span className="jc br" />
          </button>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {links.map((l) => (
          <button
            key={l}
            className={`nav-link ${activeLink === l.toLowerCase() ? "active" : ""}`}
            style={{
              background: "none", border: "none", cursor: "none",
              fontSize: 14, letterSpacing: "0.2em",
            }}
            onClick={() => scrollTo(l)}
          >
            {l}
          </button>
        ))}
      </div>
    </>
  );
}