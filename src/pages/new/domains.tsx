import { useState } from "react";
import { useTheme } from "./new";

const DOMAINS = [
  {
    abbr: "CS", name: "Computer Society", icon: "⬡", accent: "#006699",
    desc: "Exploring the frontiers of computing, software engineering, AI/ML, and next-gen architectures.",
    subspecs: "AI/ML · SYSTEMS · CLOUD · SECURITY",
    bg: "repeating-linear-gradient(45deg, rgba(0,102,153,0.04) 0px, rgba(0,102,153,0.04) 1px, transparent 1px, transparent 10px)",
  },
  {
    abbr: "RAS", name: "Robotics & Automation", icon: "◈", accent: "#C8960C",
    desc: "Autonomous systems, mechatronics, industrial robotics, and intelligent control systems.",
    subspecs: "AUTONOMOUS · MECHATRONICS · CONTROL",
    bg: "repeating-linear-gradient(-45deg, rgba(200,150,12,0.04) 0px, rgba(200,150,12,0.04) 1px, transparent 1px, transparent 8px)",
  },
  {
    abbr: "PES", name: "Power & Energy", icon: "◇", accent: "#2D7A4A",
    desc: "Sustainable energy systems, smart grids, power electronics, and renewable integration.",
    subspecs: "SMART GRID · RENEWABLES · POWER SYS",
    bg: "repeating-radial-gradient(circle at 50% 50%, rgba(45,122,74,0.04) 0px, rgba(45,122,74,0.04) 1px, transparent 1px, transparent 20px)",
  },
  {
    abbr: "SPS", name: "Signal Processing", icon: "≋", accent: "#C4501A",
    desc: "DSP, communications, image processing, radar systems, and advanced signal analysis.",
    subspecs: "DSP · COMMUNICATIONS · IMAGING",
    bg: "repeating-linear-gradient(90deg, rgba(196,80,26,0.04) 0px, rgba(196,80,26,0.04) 2px, transparent 2px, transparent 14px)",
  },
  {
    abbr: "WIE", name: "Women in Engineering", icon: "✦", accent: "#8B5CF6",
    desc: "Empowering women in STEM through mentorship, leadership workshops, and networking events.",
    subspecs: "LEADERSHIP · MENTORSHIP · STEM",
    bg: "radial-gradient(circle at 20% 20%, rgba(139,92,246,0.04) 0px, transparent 50%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.03) 0px, transparent 40%)",
  },
  {
    abbr: "IAS", name: "Industry Applications", icon: "⬟", accent: "#0891B2",
    desc: "Bridging academia and industry through applied research, internships, and enterprise projects.",
    subspecs: "APPLIED RESEARCH · ENTERPRISE · IOT",
    bg: "radial-gradient(circle at 10px 10px, rgba(8,145,178,0.04) 1px, transparent 1px), radial-gradient(circle at 30px 30px, rgba(8,145,178,0.03) 1px, transparent 1px)",
  },
];

function DomainCard({ domain, idx }: { domain: typeof DOMAINS[0]; idx: number }) {
  const { isDark } = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="reveal"
      style={{
        background: isDark ? "var(--bg-surface)" : "#F7F3EB",
        padding: "32px 28px",
        position: "relative",
        overflow: "hidden",
        cursor: "none",
        transition: "transform 300ms var(--ease-vault), box-shadow 300ms",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 16px 48px rgba(26,20,16,0.10)" : "none",
        transitionDelay: `${idx * 80}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: domain.bg, opacity: 1, pointerEvents: "none" }} />

      {/* Blueprint corners */}
      <div className="bp-corner tl" style={{ "--c": domain.accent } as any} />
      <div className="bp-corner br" style={{ "--c": domain.accent } as any} />

      {/* ID watermark */}
      <div style={{
        position: "absolute", top: 16, right: 20,
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 64, fontWeight: 700,
        color: domain.accent,
        opacity: hovered ? 0.22 : 0.1,
        transition: "opacity 300ms",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
      }}>{domain.abbr}</div>

      {/* Pulse dot */}
      <div className="ping" style={{
        position: "absolute", top: 12, right: 12,
        width: 6, height: 6, borderRadius: "50%",
        background: domain.accent,
        animationDelay: `${idx * 0.4}s`,
      }} />

      {/* Icon */}
      <div style={{
        fontSize: 28, color: domain.accent,
        filter: `drop-shadow(0 0 6px ${domain.accent}66)`,
        animation: `domain-float 4s ${idx * 0.6}s ease-in-out infinite`,
        display: "inline-block",
        marginBottom: 12,
        position: "relative", zIndex: 1,
      }}>{domain.icon}</div>

      {/* Abbr */}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase",
        color: domain.accent, marginBottom: 6,
        position: "relative", zIndex: 1,
      }}>{domain.abbr}</div>

      {/* Name */}
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 24, fontWeight: 600, color: "var(--text-primary)",
        marginBottom: 8, position: "relative", zIndex: 1,
      }}>{domain.name}</div>

      {/* Desc */}
      <div style={{
        fontFamily: "'Sora', sans-serif",
        fontSize: 12.5, color: "var(--text-tert)", lineHeight: 1.6,
        marginBottom: 12, position: "relative", zIndex: 1,
      }}>{domain.desc}</div>

      {/* Subspecialties */}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase",
        color: domain.accent + "b3",
        position: "relative", zIndex: 1,
      }}>{domain.subspecs}</div>

      {/* Bottom accent line */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        height: 2,
        background: domain.accent,
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left",
        transition: "transform 400ms var(--ease-vault)",
      }} />
    </div>
  );
}

export default function DomainsSection() {
  return (
    <section
      id="domains"
      className="drafting-bg"
      style={{ padding: "100px 80px" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div className="section-pill reveal visible">⬟ TECHNICAL CHAPTERS</div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "var(--text-ghost)" }}>04 /</span>
          </div>
          <div className="reveal visible">
            <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "var(--text-primary)" }}>OUR</div>
            <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "#006699" }}>DOMAINS</div>
          </div>
          <p className="reveal stagger-2" style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "var(--text-tert)", maxWidth: 520, lineHeight: 1.7, marginTop: 20 }}>
            Six specialized technical societies, each a circuit branch of the larger IEEE organism — powering innovation in every direction.
          </p>
        </div>

        {/* Grid */}
        <div
          className="domains-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            background: "var(--border-sub)",
            border: "1px solid var(--border-sub)",
          }}
        >
          {DOMAINS.map((d, i) => (
            <DomainCard key={d.abbr} domain={d} idx={i} />
          ))}
        </div>

        {/* Trace connector footer */}
        <div style={{ marginTop: 0 }}>
          <svg width="100%" height="20" style={{ display: "block", marginTop: 16 }}>
            <line
              x1="0" y1="10" x2="100%" y2="10"
              stroke="#006699" strokeWidth="1"
              strokeDasharray="4 8"
              style={{ animation: "trace-flow 1.5s linear infinite" }}
            />
            {[160, 320, 480, 640, 800, 960].map((x) => (
              <circle key={x} cx={x} cy="10" r="3" fill="#006699" opacity="0.5" />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
