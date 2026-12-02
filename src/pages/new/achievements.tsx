import { useState } from "react";
import { useTheme } from "./new";

const ACHIEVEMENTS = [
  {
    title: "SIH 2025 Grand Finalist",
    desc: "Team Barak 6 — top 0.5% of 100,000+ participants. Represented ADYPSOE at IIT Kharagpur national finals.",
    icon: "⬡", accent: "#006699", year: "2025",
  },
  {
    title: "Best Student Branch",
    desc: "Recognized as the most active and impactful IEEE Student Branch in the Bombay Section for consecutive years.",
    icon: "⚙", accent: "#C8960C", year: "2024",
  },
  {
    title: "Region 10 Excellence",
    desc: "Awarded IEEE Region 10 (Asia-Pacific) recognition for outstanding technical activities and member engagement.",
    icon: "◎", accent: "#2D7A4A", year: "2024",
  },
  {
    title: "IEEE Xplore Publication",
    desc: "Multiple research papers published in IEEE Xplore Digital Library across domains including AI, IoT, and Power Systems.",
    icon: "📄", accent: "#8B5CF6", year: "2023",
  },
];

function AchievementCard({ ach, idx }: { ach: typeof ACHIEVEMENTS[0]; idx: number }) {
  const { isDark } = useTheme();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="reveal"
      style={{
        background: isDark ? "var(--bg-deep)" : "#F7F3EB",
        border: `1px solid ${hovered ? `${ach.accent}55` : "var(--border-sub)"}`,
        padding: "28px 24px",
        position: "relative",
        cursor: "none",
        transition: "transform 400ms var(--ease-vault), box-shadow 400ms, border-color 300ms",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered ? `0 24px 56px rgba(26,20,16,0.12), 0 0 0 1px ${ach.accent}22` : "none",
        transitionDelay: `${idx * 80}ms`,
        overflow: "hidden",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="bp-corner tl" />
      <div className="bp-corner br" />

      {/* Year watermark */}
      <div style={{
        position: "absolute", top: -10, right: 8,
        fontFamily: "'Cormorant Garamond', serif", fontSize: 120, fontWeight: 700,
        color: `${ach.accent}${hovered ? "18" : "0a"}`, lineHeight: 1, userSelect: "none", pointerEvents: "none",
        transition: "color 300ms",
      }}>{ach.year}</div>

      {/* Icon */}
      <div style={{
        fontSize: 36, marginBottom: 16,
        filter: `drop-shadow(0 0 8px ${ach.accent}44)`,
        animation: `domain-float 5s ${idx * 0.8}s ease-in-out infinite`,
        display: "inline-block", position: "relative", zIndex: 1,
      }}>{ach.icon}</div>

      {/* Accent bar */}
      <div style={{
        width: 32, height: 2, background: ach.accent, marginBottom: 14,
        transform: hovered ? "scaleX(2)" : "scaleX(1)",
        transformOrigin: "left", transition: "transform 400ms var(--ease-vault)",
      }} />

      {/* Title */}
      <div style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600,
        color: "var(--text-primary)", marginBottom: 10, lineHeight: 1.2, position: "relative", zIndex: 1,
      }}>{ach.title}</div>

      {/* Description */}
      <div style={{
        fontFamily: "'Sora', sans-serif", fontSize: 12, color: "var(--text-tert)",
        lineHeight: 1.65, position: "relative", zIndex: 1,
      }}>{ach.desc}</div>

      {/* Bottom accent line */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(to right, ${ach.accent}, ${ach.accent}44)`,
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left", transition: "transform 400ms var(--ease-vault)",
      }} />
    </div>
  );
}

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      style={{
        background: "var(--bg-surface)",
        padding: "100px 80px",
        borderTop: "1px solid var(--border-sub)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div className="section-pill reveal visible">🏆 TROPHY HOLODECK</div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "var(--text-ghost)" }}>06 /</span>
        </div>
        <div className="reveal visible" style={{ marginBottom: 16 }}>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "var(--text-primary)" }}>OUR</div>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "#C8960C" }}>ACHIEVEMENTS</div>
        </div>
        <p className="reveal stagger-2" style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "var(--text-tert)", maxWidth: 520, lineHeight: 1.7, marginTop: 20, marginBottom: 56 }}>
          Every award is a proof of concept — validated, tested, and certified by the highest engineering authorities.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="achievements-grid">
          {ACHIEVEMENTS.map((ach, i) => (
            <AchievementCard key={ach.title} ach={ach} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
