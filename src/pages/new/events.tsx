import { useState } from "react";
import { useTheme } from "./new";

const EVENTS = [
  {
    date: "APR 2025", title: "TechFest 2025", type: "SYMPOSIUM", status: "LIVE",
    desc: "Annual mega tech festival featuring hackathons, workshops, paper presentations, and expert talks.",
  },
  {
    date: "JAN 2025", title: "AI/ML Workshop Series", type: "WORKSHOP", status: "PAST",
    desc: "Intensive hands-on workshop covering ML pipelines, neural architecture design, and production deployment.",
  },
  {
    date: "DEC 2024", title: "SIH 2024 Grand Finals", type: "HACKATHON", status: "PAST",
    desc: "Team Barak 6 represented ADYPSOE at IIT Kharagpur — top 0.5% of 100,000+ participants nationwide.",
  },
  {
    date: "OCT 2024", title: "IEEE Day 2024", type: "EVENT", status: "PAST",
    desc: "Global celebration featuring technical quizzes, industry panels, and the annual leadership ceremony.",
  },
  {
    date: "AUG 2024", title: "PCB Design Masterclass", type: "WORKSHOP", status: "PAST",
    desc: "End-to-end PCB design: schematic capture, layout, fabrication workflow, and design rule verification.",
  },
];

const TYPE_COLORS: Record<string, string> = {
  SYMPOSIUM: "#006699",
  WORKSHOP: "#C8960C",
  HACKATHON: "#2D7A4A",
  EVENT: "#7A6D5E",
};

function EventCard({ ev, idx }: { ev: typeof EVENTS[0]; idx: number }) {
  const { isDark } = useTheme();
  const isLeft = idx % 2 === 0;
  const [hovered, setHovered] = useState(false);
  const typeColor = TYPE_COLORS[ev.type] || "#7A6D5E";

  const cardContent = (
    <div
      className="events-card"
      style={{
        border: `1px solid ${hovered ? "rgba(0,102,153,0.35)" : "var(--border-sub)"}`,
        padding: "24px 26px",
        position: "relative",
        maxWidth: 420,
        cursor: "none",
        transition: "transform 300ms var(--ease-vault), border-color 300ms, background 300ms",
        transform: hovered ? (isLeft ? "translateX(6px)" : "translateX(-6px)") : "none",
        background: hovered ? (isDark ? "var(--bg-deep)" : "#F7F3EB") : "var(--bg-surface)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="bp-corner tl" /><div className="bp-corner br" />
      {/* Type badge */}
      <span style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
        textTransform: "uppercase", letterSpacing: "0.15em",
        color: typeColor, background: `${typeColor}1a`,
        border: `1px solid ${typeColor}4d`, padding: "2px 8px",
        marginRight: 8, display: "inline-block", marginBottom: 8,
        animation: ev.type === "SYMPOSIUM" ? "active-dev-pulse 1.5s ease-in-out infinite" : "none",
      }}>{ev.type}</span>
      {ev.status === "LIVE" && (
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 8,
          color: "#C4501A", border: "1px solid rgba(196,80,26,0.4)",
          background: "rgba(196,80,26,0.08)", padding: "2px 8px",
          animation: "active-dev-pulse 1.5s ease-in-out infinite",
        }}>UPCOMING</span>
      )}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
        letterSpacing: "0.18em", color: "#006699", textTransform: "uppercase", marginBottom: 8, marginTop: 8,
      }}>{ev.date}</div>
      <div style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: 28,
        fontWeight: 600, color: "var(--text-primary)", letterSpacing: "0.02em", marginBottom: 10,
      }}>{ev.title}</div>
      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 12.5, color: "var(--text-tert)", lineHeight: 1.65 }}>{ev.desc}</div>
    </div>
  );

  return (
    <div
      className="reveal events-timeline-item"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 64px 1fr",
        alignItems: "center",
        marginBottom: 56,
        transitionDelay: `${idx * 80}ms`,
      }}
    >
      {/* Left content */}
      <div style={{ paddingRight: 24, display: "flex", justifyContent: "flex-end" }}>
        {isLeft ? cardContent : null}
      </div>

      {/* Center node */}
      <div className="events-center-node" style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
        <div style={{
          width: 16, height: 16,
          background: ev.status === "LIVE" ? "#2D7A4A" : "var(--bg-master)",
          border: `2px solid ${ev.status === "LIVE" ? "#2D7A4A" : "#006699"}`,
          transform: "rotate(45deg)",
          position: "relative", zIndex: 2,
          boxShadow: ev.status === "LIVE" ? "0 0 16px rgba(45,122,74,0.5)" : "none",
        }}>
          {ev.status === "LIVE" && (
            <div style={{
              position: "absolute",
              top: "50%", left: "50%",
              width: 24, height: 24,
              border: "1.5px solid #2D7A4A",
              borderRadius: "50%",
              animation: "node-ring 1.5s ease-out infinite",
            }} />
          )}
        </div>
      </div>

      {/* Right content */}
      <div style={{ paddingLeft: 24 }}>
        {!isLeft ? cardContent : null}
      </div>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section
      id="events"
      className="drafting-bg"
      style={{ padding: "100px 80px", position: "relative", overflow: "hidden" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div className="section-pill reveal visible">≋ ACTIVITY LOG</div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "var(--text-ghost)" }}>05 /</span>
        </div>
        <div className="reveal visible" style={{ marginBottom: 16 }}>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "var(--text-primary)" }}>EVENTS &</div>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "#C8960C" }}>PROGRAMS</div>
        </div>
        <div style={{ height: 56 }} />

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Center line */}
          <div className="events-center-line" style={{
            position: "absolute", left: "50%", top: 0, bottom: 0,
            width: 1,
            background: "linear-gradient(to bottom, transparent, #006699 8%, #006699 92%, transparent)",
            transform: "translateX(-50%)",
          }}>
            {/* Travelling pulse */}
            <div style={{
              position: "absolute",
              left: -1, width: 3, height: 20,
              background: "rgba(0,102,153,0.8)",
              borderRadius: 2,
              animation: "timeline-pulse 4s linear infinite",
            }} />
          </div>

          {EVENTS.map((ev, i) => <EventCard key={ev.title} ev={ev} idx={i} />)}
        </div>
      </div>
    </section>
  );
}