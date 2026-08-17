import { useState, useEffect, useRef } from "react";
import { useTheme } from "./new";
import OscilloscopeCanvas from "./OscilloscopeCanvas";

function useCountUp(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

function StatCell({ value, suffix, label, unit, pct, delay, color }: {
  value: number; suffix: string; label: string; unit: string; pct: number; delay: number; color: string;
}) {
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 2000, inView);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const segments = 20;

  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        padding: "32px 28px",
        position: "relative",
        cursor: "none",
        transition: "background 300ms",
        transitionDelay: `${delay}ms`,
        borderRight: "1px solid var(--border-sub)",
        background: hovered ? "rgba(0,102,153,0.03)" : "transparent",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ghost number — spec: 240px */}
      <div className="stat-ghost-number" style={{
        position: "absolute",
        top: -20, left: -10,
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 240,
        fontWeight: 600,
        color: "rgba(0,102,153,0.04)",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        zIndex: 0,
      }}>{count}</div>

      {/* Unit label — LED segment style */}
      <div style={{
        display: "inline-block",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 8,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color: "#FFB800",
        background: "#1A1A1A",
        padding: "3px 8px",
        marginBottom: 8,
        position: "relative", zIndex: 1,
      }}>{unit}</div>

      {/* Number — spec: Bebas Neue 96px, color per channel */}
      <div className="stat-number" style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 96,
        fontWeight: 400,
        color: color,
        lineHeight: 1,
        position: "relative", zIndex: 1,
        display: "flex", alignItems: "flex-start",
      }}>
        {count}
        <sup style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 28, color: "#C8960C", marginTop: 8, marginLeft: 4 }}>{suffix}</sup>
      </div>

      {/* Label */}
      <div style={{ fontFamily: "'Sora', sans-serif", fontSize: 13, fontWeight: 500, color: "var(--text-sec)", marginTop: 6, position: "relative", zIndex: 1 }}>
        {label}
      </div>

      {/* VU Meter bar — Nixie tube style */}
      <div style={{ marginTop: 16, height: 3, background: "var(--border-sub)", position: "relative", zIndex: 1, display: "flex", gap: 1 }}>
        {Array.from({ length: segments }).map((_, i) => {
          const filled = inView && (i / segments) < (pct / 100);
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: "100%",
                background: filled ? `linear-gradient(to right, ${color}, ${color}cc)` : "transparent",
                transition: filled ? `background 200ms ${i * 40 + 200}ms ease` : "none",
                boxShadow: filled && i === Math.floor(pct / 100 * segments) - 1 ? `0 0 6px ${color}99` : "none",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function StatsSection() {
  const { isDark } = useTheme();
  const [oscInView, setOscInView] = useState(false);
  const oscRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOscInView(true); }, { threshold: 0.3 });
    if (oscRef.current) obs.observe(oscRef.current);
    return () => obs.disconnect();
  }, []);

  // Stat colors match oscilloscope channel colors per spec
  const stats = [
    { value: 320, suffix: "+", label: "Registered Members", unit: "ENROLLED", pct: 80, color: "#006699" },
    { value: 48, suffix: "+", label: "Events Executed", unit: "EXECUTED", pct: 60, color: "#C8960C" },
    { value: 20, suffix: "", label: "Years Operational", unit: "OPERATIONAL", pct: 95, color: "#2D7A4A" },
    { value: 12, suffix: "+", label: "National Awards", unit: "CERTIFIED", pct: 45, color: "#C4501A" },
  ];

  return (
    <section style={{
      background: "var(--bg-surface)",
      padding: "64px 80px",
      borderTop: "1px solid var(--border-sub)",
      borderBottom: "1px solid var(--border-sub)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Oscilloscope */}
      <div
        ref={oscRef}
        style={{
          marginBottom: 0,
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.3)",
          border: "1px solid var(--border-std)",
        }}
      >
        <OscilloscopeCanvas active={oscInView} />
      </div>

      {/* Stats Grid */}
      <div
        className="stats-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 0,
          borderLeft: "1px solid var(--border-sub)",
          borderBottom: "1px solid var(--border-sub)",
        }}
      >
        {stats.map((s, i) => (
          <StatCell key={s.label} {...s} delay={i * 80} />
        ))}
      </div>

      {/* Trace separator */}
      <div style={{ position: "relative", marginTop: 20, height: 20 }}>
        <svg width="100%" height="20" style={{ display: "block" }}>
          <line
            x1="0" y1="10" x2="100%" y2="10"
            stroke="#006699" strokeWidth="1"
            strokeDasharray="4 8"
            style={{ animation: "connector-flow 1s linear infinite" }}
          />
          {[120, 240, 360, 480, 600, 720, 840, 960].map((x) => (
            <polygon key={x} points={`${x},7 ${x + 4},10 ${x},13 ${x - 4},10`} fill="#C8960C" />
          ))}
        </svg>
      </div>

      {/* PCB silkscreen text per spec */}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "var(--text-ghost)",
        opacity: 0.2, textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 8,
      }}>
        ADYPSOE-STATS-PCB · LAYER: TOP · REV: A
      </div>
    </section>
  );
}