import { useState } from "react";
import { useTheme } from "./new";

const TEAM = [
  {
    partNo: "CH·01", role: "Chairperson", name: "Ch. Name", spec: "Leadership · Strategy · IEEE Liaison",
    skills: ["LEADERSHIP", "STRATEGY", "IEEE", "R&D"],
    isWebmaster: false,
  },
  {
    partNo: "VC·02", role: "Vice Chairperson", name: "VC Name", spec: "Operations · Technical Oversight",
    skills: ["OPERATIONS", "TECHNICAL", "MANAGEMENT"],
    isWebmaster: false,
  },
  {
    partNo: "SE·03", role: "Secretary", name: "Sec Name", spec: "Documentation · Communications · Events",
    skills: ["DOCUMENTATION", "COMMUNICATIONS", "EVENTS"],
    isWebmaster: false,
  },
  {
    partNo: "TR·04", role: "Treasurer", name: "Treas Name", spec: "Financial Planning · Budget Allocation",
    skills: ["FINANCE", "PLANNING", "BUDGET"],
    isWebmaster: false,
  },
  {
    partNo: "WM·05", role: "Webmaster", name: "Krunal", spec: "Full-Stack · AI Systems · Agentic Dev",
    skills: ["FULL-STACK", "AI/ML", "AGENTIC DEV", "REACT", "NODE"],
    isWebmaster: true,
  },
  {
    partNo: "TL·06", role: "Technical Lead", name: "TL Name", spec: "R&D · Hardware · Embedded Systems",
    skills: ["EMBEDDED", "HARDWARE", "PROTOTYPING"],
    isWebmaster: false,
  },
];

const IC_PINS = ["ADC", "SPI", "I2C", "GPIO", "PWR", "GND", "TX", "RX"];

function TeamCard({ member, idx }: { member: typeof TEAM[0]; idx: number }) {
  const { isDark } = useTheme();
  const [hovered, setHovered] = useState(false);
  const acc = member.isWebmaster ? "#C8960C" : "#006699";

  return (
    <div
      className="reveal"
      style={{
        background: member.isWebmaster
          ? (isDark ? "rgba(200,150,12,0.06)" : "rgba(200,150,12,0.03)")
          : "var(--bg-surface)",
        border: `1px solid ${member.isWebmaster ? "rgba(200,150,12,0.4)" : "var(--border-std)"}`,
        padding: 26,
        position: "relative",
        cursor: "none",
        transition: "transform 300ms var(--ease-vault), box-shadow 300ms, border-color 300ms",
        transform: hovered ? "translateY(-5px)" : "none",
        boxShadow: hovered ? "0 20px 48px rgba(26,20,16,0.12)" : "none",
        transitionDelay: `${idx * 80}ms`,
        backgroundImage: "repeating-linear-gradient(30deg, rgba(26,20,16,0.02) 1px, transparent 1px, transparent 3px)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Blueprint corners */}
      <div className="bp-corner tl" style={{ "--c": acc } as any} />
      <div className="bp-corner br" style={{ "--c": acc } as any} />

      {/* Webmaster badge */}
      {member.isWebmaster && (
        <div style={{
          position: "absolute", top: 10, right: 10,
          fontFamily: "'JetBrains Mono', monospace", fontSize: 7,
          color: "#C8960C", border: "1px solid rgba(200,150,12,0.4)",
          background: "rgba(200,150,12,0.08)", padding: "2px 6px",
          letterSpacing: "0.1em", animation: "active-dev-pulse 1.5s ease-in-out infinite",
        }}>ACTIVE DEV</div>
      )}

      {/* IC header bar */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        borderBottom: "1px solid var(--border-sub)",
        paddingBottom: 10, marginBottom: 14,
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: "0.18em", color: "var(--text-ghost)", textTransform: "uppercase" }}>
          PART NO.
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: acc }}>
          {member.partNo}
        </span>
      </div>

      {/* Role */}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
        letterSpacing: "0.14em", textTransform: "uppercase", color: "#C8960C",
        marginBottom: 4,
      }}>{member.role}</div>

      {/* Name */}
      <div style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 28,
        fontWeight: 600, color: member.isWebmaster ? "#C8960C" : "var(--text-primary)",
        marginBottom: 4,
      }}>{member.name}</div>

      {/* Spec */}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
        color: "var(--text-tert)", marginBottom: 16,
      }}>{member.spec}</div>

      {/* IC Pin diagram SVG */}
      <svg width="100%" height="32" viewBox="0 0 200 32" preserveAspectRatio="xMidYMid meet" style={{ display: "block", marginBottom: 12 }}>
        {/* Central IC body */}
        <rect x="60" y="8" width="80" height="16" fill={`${acc}22`} stroke={acc} strokeWidth="0.8" rx="1"/>
        <text x="100" y="19" textAnchor="middle" fill={acc} fontSize="5" fontFamily="'JetBrains Mono', monospace">{member.partNo}</text>
        {/* Left pins */}
        {IC_PINS.slice(0, 4).map((p, i) => (
          <g key={`lp-${i}`}>
            <rect x={20 + (hovered ? -4 : 0)} y={9 + i * 4} width="36" height="3" fill={`${acc}55`} stroke={`${acc}88`} strokeWidth="0.5" rx="0.5"
              style={{ transition: "x 200ms ease" }}/>
            <text x={22 + (hovered ? -4 : 0)} y={11.5 + i * 4} fill={acc} fontSize="3.5" fontFamily="'JetBrains Mono', monospace"
              style={{ transition: "x 200ms ease" }}>{p}</text>
          </g>
        ))}
        {/* Right pins */}
        {IC_PINS.slice(4).map((p, i) => (
          <g key={`rp-${i}`}>
            <rect x={144 + (hovered ? 4 : 0)} y={9 + i * 4} width="36" height="3" fill={`${acc}55`} stroke={`${acc}88`} strokeWidth="0.5" rx="0.5"
              style={{ transition: "x 200ms ease" }}/>
            <text x={146 + (hovered ? 4 : 0)} y={11.5 + i * 4} fill={acc} fontSize="3.5" fontFamily="'JetBrains Mono', monospace"
              style={{ transition: "x 200ms ease" }}>{p}</text>
          </g>
        ))}
      </svg>

      {/* Skills */}
      <div style={{
        borderTop: "1px solid var(--border-sub)", paddingTop: 12, marginTop: 4,
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
          letterSpacing: "0.16em", color: "var(--text-ghost)", textTransform: "uppercase",
          marginBottom: 8,
        }}>SPECIALIZATIONS</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {member.skills.map((sk) => (
            <span key={sk} style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 8.5,
              letterSpacing: "0.08em",
              color: member.isWebmaster ? "#C8960C" : "#006699",
              border: `1px solid ${member.isWebmaster ? "rgba(200,150,12,0.25)" : "rgba(0,102,153,0.25)"}`,
              background: member.isWebmaster ? "rgba(200,150,12,0.06)" : "rgba(0,102,153,0.05)",
              padding: "3px 8px",
            }}>{sk}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section
      id="team"
      className="drafting-bg"
      style={{ padding: "100px 80px" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div className="section-pill reveal visible">◈ COMPONENT SPECS</div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "var(--text-ghost)" }}>07 /</span>
        </div>
        <div className="reveal visible" style={{ marginBottom: 16 }}>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "var(--text-primary)" }}>THE</div>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "#006699" }}>CORE TEAM</div>
        </div>
        <p className="reveal stagger-2" style={{ fontFamily: "'Sora', sans-serif", fontSize: 14, color: "var(--text-tert)", maxWidth: 480, lineHeight: 1.7, marginBottom: 56 }}>
          Each member is a precision component — specified, rated, and installed to ensure the chapter operates at peak performance.
        </p>
        <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {TEAM.map((m, i) => <TeamCard key={m.partNo} member={m} idx={i} />)}
        </div>
      </div>
    </section>
  );
}