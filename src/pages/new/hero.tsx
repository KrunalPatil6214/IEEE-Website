import { useState, useEffect } from "react";
import { useTheme } from "./new";

// Hoisted outside component per React best practices
const TYPE_LINES = [
  "Pioneering Technology. Building Tomorrow.",
  "320+ Engineers. One Mission.",
  "IEEE Region 10. ADYPSOE. Pimpri-Chinchwad.",
];

function PCBIllustration() {
  return (
    <div className="hero-pcb" style={{
      width: "100%", height: 520,
      perspective: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        animation: "float-pcb 6s ease-in-out infinite",
        filter: "drop-shadow(0 20px 60px rgba(0,102,153,0.18)) drop-shadow(0 4px 16px rgba(0,102,153,0.12))",
      }}>
        <svg width="440" height="380" viewBox="0 0 440 380" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* PCB Board */}
          <path d="M20 20 L420 20 L420 360 L20 360 Z" fill="var(--bg-surface)" stroke="#006699" strokeWidth="2"/>
          {/* Chamfered corners */}
          <path d="M20 20 L40 20 M420 20 L400 20 M20 360 L40 360 M420 360 L400 360
                   M20 20 L20 40 M420 20 L420 40 M20 360 L20 340 M420 360 L420 340" stroke="#006699" strokeWidth="1.5"/>
          
          {/* Mounting holes */}
          {[[35,35],[405,35],[35,345],[405,345]].map(([x,y],i) => (
            <g key={`mh-${i}`}>
              <circle cx={x} cy={y} r="8" fill="var(--bg-deep)" stroke="var(--text-ghost)" strokeWidth="1"/>
              <circle cx={x} cy={y} r="3" fill="none" stroke="var(--text-ghost)" strokeWidth="0.8"/>
            </g>
          ))}

          {/* Ground plane pour region */}
          <rect x="60" y="60" width="320" height="260" fill="rgba(0,102,153,0.03)" stroke="rgba(0,102,153,0.15)" strokeWidth="0.5" strokeDasharray="4 4"/>
ī
          {/* Central MCU IC */}
          <rect x="155" y="120" width="130" height="100" fill="var(--text-sec)" stroke="#C8960C" strokeWidth="1.5"/>
          {/* IC pins left */}
          {[0,1,2,3,4,5].map(i => (
            <g key={`ipl-${i}`}>
              <rect x="140" y={130 + i * 14} width="16" height="7" fill="#C8960C" rx="1"/>
              <line x1="140" y1={133.5 + i * 14} x2="155" y2={133.5 + i * 14} stroke="rgba(200,150,12,0.5)" strokeWidth="0.7"/>
            </g>
          ))}
          {/* IC pins right */}
          {[0,1,2,3,4,5].map(i => (
            <g key={`ipr-${i}`}>
              <rect x="284" y={130 + i * 14} width="16" height="7" fill="#C8960C" rx="1"/>
              <line x1="285" y1={133.5 + i * 14} x2="285" y2={133.5 + i * 14} stroke="rgba(200,150,12,0.5)" strokeWidth="0.7"/>
            </g>
          ))}
          {/* IC pins top */}
          {[0,1,2,3,4].map(i => (
            <g key={`ipt-${i}`}>
              <rect x={170 + i * 22} y="108" width="9" height="14" fill="#C8960C" rx="1"/>
            </g>
          ))}
          {/* IC pins bottom */}
          {[0,1,2,3,4].map(i => (
            <g key={`ipb-${i}`}>
              <rect x={170 + i * 22} y="220" width="9" height="14" fill="#C8960C" rx="1"/>
            </g>
          ))}
          {/* MCU Label */}
          <text x="220" y="168" textAnchor="middle" fill="var(--bg-master)" fontSize="7" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.1em">ADYPSOE</text>
          <text x="220" y="180" textAnchor="middle" fill="#C8960C" fontSize="6" fontFamily="'JetBrains Mono', monospace">MCU-IEEE-01A</text>
          {/* Orientation dot */}
          <circle cx="163" cy="126" r="3" fill="var(--bg-master)"/>

          {/* Resistors (8-pack top-left) */}
          {[0,1,2,3].map(i => (
            <g key={`r-${i}`}>
              <rect x={70 + i * 22} y="80" width="16" height="8" fill="var(--text-tert)" rx="2" stroke="#5A4D3E" strokeWidth="0.5"/>
              <line x1={70 + i * 22 - 4} y1="84" x2={70 + i * 22} y2="84" stroke="#C8960C" strokeWidth="0.8"/>
              <line x1={70 + i * 22 + 16} y1="84" x2={70 + i * 22 + 20} y2="84" stroke="#C8960C" strokeWidth="0.8"/>
            </g>
          ))}

          {/* Capacitors */}
          {[[80,290],[120,290],[80,320],[120,320]].map(([x,y],i) => (
            <g key={`c-${i}`}>
              <circle cx={x} cy={y} r="9" fill="var(--text-primary)" stroke="var(--text-ghost)" strokeWidth="0.8"/>
              <line x1={x-4} y1={y} x2={x+4} y2={y} stroke="var(--bg-master)" strokeWidth="0.6"/>
              <circle cx={x} cy={y} r="3" fill="#006699"/>
            </g>
          ))}

          {/* Crystal oscillator */}
          <rect x="320" y="275" width="24" height="40" fill="var(--bg-deep)" stroke="var(--text-tert)" strokeWidth="1" rx="3"/>
          <text x="332" y="299" textAnchor="middle" fill="var(--text-tert)" fontSize="6" fontFamily="'JetBrains Mono', monospace">XTAL</text>
          <line x1="332" y1="275" x2="332" y2="268" stroke="#C8960C" strokeWidth="0.8"/>
          <line x1="332" y1="315" x2="332" y2="322" stroke="#C8960C" strokeWidth="0.8"/>

          {/* Connector J1 */}
          <rect x="60" y="160" width="12" height="60" fill="var(--text-primary)" stroke="var(--text-ghost)" strokeWidth="0.8"/>
          {[0,1,2,3,4].map(i => (
            <circle key={`j-${i}`} cx="66" cy={170 + i * 10} r="2.5" fill="#C8960C"/>
          ))}

          {/* Connector J2 (right) */}
          <rect x="368" y="160" width="12" height="60" fill="var(--text-primary)" stroke="var(--text-ghost)" strokeWidth="0.8"/>
          {[0,1,2,3,4].map(i => (
            <circle key={`j2-${i}`} cx="374" cy={170 + i * 10} r="2.5" fill="#C8960C"/>
          ))}

          {/* Copper traces - animated */}
          <path d="M72 84 L72 140 L155 170" stroke="#C8960C" strokeWidth="2.5" fill="none" opacity="0.6"
            style={{ strokeDasharray: 300, animation: "draw-trace 2s 0.5s var(--ease-vault) both" }}/>
          <path d="M300 133 L340 133 L340 90 L300 90" stroke="#006699" strokeWidth="1.2" fill="none" opacity="0.7"
            style={{ strokeDasharray: 200, animation: "draw-trace 1.5s 0.8s var(--ease-vault) both" }}/>
          <path d="M300 147 L360 147 L360 60 L240 60 L240 120" stroke="#006699" strokeWidth="1" fill="none" opacity="0.6"
            style={{ strokeDasharray: 350, animation: "draw-trace 2s 1s var(--ease-vault) both" }}/>
          <path d="M300 161 L350 161 L350 290 L344 290" stroke="#006699" strokeWidth="1" fill="none" opacity="0.5"
            style={{ strokeDasharray: 300, animation: "draw-trace 1.8s 1.2s var(--ease-vault) both" }}/>
          <path d="M155 160 L120 160 L120 280 L129 280" stroke="#006699" strokeWidth="1" fill="none" opacity="0.5"
            style={{ strokeDasharray: 250, animation: "draw-trace 1.6s 1.4s var(--ease-vault) both" }}/>
          <path d="M78 220 L100 220 L100 300 L140 300" stroke="#006699" strokeWidth="1" fill="none" opacity="0.5"
            style={{ strokeDasharray: 220, animation: "draw-trace 1.5s 1.6s var(--ease-vault) both" }}/>

          {/* Via dots */}
          {[[240,60],[340,90],[360,147],[350,161],[120,160],[100,220]].map(([x,y],i) => (
            <g key={`via-${i}`}>
              <circle cx={x} cy={y} r="4" fill="var(--bg-deep)" stroke="#006699" strokeWidth="1"/>
              <circle cx={x} cy={y} r="1.5" fill="#006699"/>
            </g>
          ))}

          {/* Title block */}
          <rect x="240" y="300" width="170" height="50" fill="none" stroke="var(--border-std)" strokeWidth="1"/>
          <line x1="240" y1="310" x2="410" y2="310" stroke="var(--border-std)" strokeWidth="0.5"/>
          <text x="248" y="308" fill="var(--text-ghost)" fontSize="5.5" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.08em">TITLE: IEEE ADYPSOE PCB REV-A</text>
          <text x="248" y="320" fill="var(--text-ghost)" fontSize="5" fontFamily="'JetBrains Mono', monospace">DRAWN: IEEE-ADYPSOE · SCALE: 1:1</text>
          <text x="248" y="330" fill="var(--text-ghost)" fontSize="5" fontFamily="'JetBrains Mono', monospace">DATE: 2025 · SHEET: 1 OF 9</text>
          <text x="248" y="342" fill="#006699" fontSize="6" fontFamily="'JetBrains Mono', monospace" fontWeight="700">ADYPSOE MCU-IEEE-01A</text>

          {/* Dimension lines */}
          <line x1="20" y1="10" x2="420" y2="10" stroke="rgba(0,102,153,0.3)" strokeWidth="0.5"/>
          <line x1="430" y1="20" x2="430" y2="360" stroke="rgba(0,102,153,0.3)" strokeWidth="0.5"/>
          <text x="220" y="8" textAnchor="middle" fill="rgba(0,102,153,0.5)" fontSize="5" fontFamily="'JetBrains Mono', monospace">400.00mm</text>
          <text x="438" y="195" fill="rgba(0,102,153,0.5)" fontSize="5" fontFamily="'JetBrains Mono', monospace" transform="rotate(90, 438, 195)">340.00mm</text>
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { isDark } = useTheme();
  const [typedText, setTypedText] = useState("");
  const [typeIndex, setTypeIndex] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const currentLine = TYPE_LINES[lineIdx];
    if (typeIndex < currentLine.length) {
      const t = setTimeout(() => {
        setTypedText(currentLine.substring(0, typeIndex + 1));
        setTypeIndex(typeIndex + 1);
      }, 50);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setTypedText("");
        setTypeIndex(0);
        setLineIdx((lineIdx + 1) % TYPE_LINES.length);
      }, 2500);
      return () => clearTimeout(t);
    }
  }, [typeIndex, lineIdx]);

  useEffect(() => {
    const t = setInterval(() => setShowCursor((c) => !c), 600);
    return () => clearInterval(t);
  }, []);

  const headline1 = "ENGINEER";
  const headline2 = "THE SIGNAL";

  return (
    <section
      id="about"
      className="drafting-bg"
      style={{
        minHeight: "100vh",
        padding: "100px 80px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Scan line effect */}
      <div style={{
        position: "absolute",
        left: 0, right: 0,
        height: 100,
        background: "linear-gradient(to bottom, transparent, rgba(0,102,153,0.025), transparent)",
        animation: "scan-hero 5s linear infinite",
        pointerEvents: "none",
      }} />

      {/* Bottom fade */}
      <div style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        height: 80,
        background: `linear-gradient(to bottom, transparent, var(--bg-master))`,
        pointerEvents: "none",
        zIndex: 2,
      }} />

      {/* Radial warm gradient right */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 900px 700px at 75% 50%, rgba(200,150,12,0.04), transparent)",
        pointerEvents: "none",
      }} />

      <div
        className="hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: 40,
          alignItems: "center",
          maxWidth: 1200,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* LEFT content */}
        <div>
          {/* Status bar */}
          <div
            className="reveal visible"
            style={{
              display: "flex", alignItems: "center", gap: 10,
              marginBottom: 24, flexWrap: "wrap",
            }}
          >
            <div style={{ width: 32, height: 1, background: "#006699" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.22em", color: "#006699", textTransform: "uppercase" }}>
              IEEE ADYPSOE STUDENT BRANCH · EST. 2004
            </span>
            <div className="ping" style={{ width: 6, height: 6, borderRadius: "50%", background: "#2D7A4A" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: "#2D7A4A", letterSpacing: "0.1em" }}>ACTIVE</span>
          </div>

          {/* Main headline — spec: 164px, -0.02em */}
          <div style={{ marginBottom: 20 }}>
            <div
              className="hero-headline"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 600,
                fontSize: "clamp(48px, 7vw, 100px)",
                lineHeight: 0.88,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
            >
              {headline1.split("").map((l, i) => (
                <span
                  key={`h1-${i}`}
                  style={{
                    display: "inline-block",
                    animation: `letter-drop 700ms ${300 + i * 30}ms var(--ease-vault) both`,
                  }}
                >
                  {l}
                </span>
              ))}
            </div>
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 600,
                fontSize: "clamp(48px, 7vw, 100px)",
                lineHeight: 0.88,
                letterSpacing: "-0.02em",
                color: "#006699",
                position: "relative",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
            >
              {/* Ghost text behind */}
              <span style={{
                position: "absolute",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(80px, 20vw, 280px)",
                color: "rgba(0,102,153,0.03)",
                top: "50%",
                left: -20,
                transform: "translateY(-40%)",
                whiteSpace: "nowrap",
                pointerEvents: "none",
                lineHeight: 1,
              }}>
                SIGNAL
              </span>
              {headline2.split("").map((l, i) => (
                <span
                  key={`h2-${i}`}
                  style={{
                    display: "inline-block",
                    animation: `letter-drop 700ms ${300 + (headline1.length + i) * 30}ms var(--ease-vault) both`,
                  }}
                >
                  {l === " " ? "\u00A0" : l}
                </span>
              ))}
            </div>
          </div>

          {/* Typewriter — spec: color #006699 */}
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              color: "#006699",
              marginBottom: 36,
              minHeight: 24,
              display: "flex",
              alignItems: "center",
              animation: "letter-drop 700ms 500ms var(--ease-vault) both",
            }}
          >
            <span style={{ color: "#006699", marginRight: 8, fontWeight: 700 }}>&gt;</span>
            {typedText}
            <span style={{ 
              display: "inline-block", 
              width: 2, height: "1em", 
              background: "#006699",
              marginLeft: 2,
              opacity: showCursor ? 1 : 0,
            }} />
          </div>

          {/* CTA Buttons — stacks on mobile via .hero-cta-row */}
          <div className="hero-cta-row" style={{ display: "flex", gap: 14, marginBottom: 40, animation: "letter-drop 700ms 600ms var(--ease-vault) both" }}>
            <button className="cta-primary" style={{ position: "relative" }}>
              [ INITIALIZE SEQUENCE → ]
              <div className="bp-corner tl" style={{ "--c": "rgba(247,243,235,0.5)" } as any} />
              <div className="bp-corner br" />
            </button>
            <button className="cta-ghost" style={{ position: "relative" }}>
              [ VIEW SCHEMATICS ]
              <svg className="circuit-trace" viewBox="0 0 200 48" preserveAspectRatio="none">
                <rect x="1" y="1" width="198" height="46" rx="0"/>
              </svg>
            </button>
          </div>

          {/* Coordinates strip */}
          <div style={{
            display: "flex", gap: 20, flexWrap: "wrap",
            animation: "letter-drop 700ms 900ms var(--ease-vault) both",
          }}>
            {[
              { dot: "#006699", text: "SECTOR: PIMPRI-CHINCHWAD, MH" },
              { dot: "#C8960C", text: "IEEE REGION 10 / ASIA-PACIFIC" },
              { dot: "#2D7A4A", text: "LAT: 18°37′N · LNG: 73°50′E" },
            ].map((item) => (
              <span key={item.text} style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9,
                color: "var(--text-ghost)",
                letterSpacing: "0.1em",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: item.dot, display: "inline-block" }} />
                {item.text}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT: PCB Illustration */}
        <div style={{ position: "relative" }}>
          <PCBIllustration />
        </div>
      </div>

      {/* Revision stamp — hidden on mobile */}
      <div className="hero-revision" style={{
        position: "absolute",
        bottom: 48, right: 48,
        border: "1.5px solid var(--border-std)",
        padding: "12px 16px",
        animation: "stamp-in 600ms 1500ms var(--ease-vault) both",
        zIndex: 3,
      }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 7, letterSpacing: "0.1em", color: "#006699", textTransform: "uppercase", borderBottom: "1px solid var(--border-sub)", paddingBottom: 4, marginBottom: 5 }}>
          REVISION BLOCK
        </div>
        {[
          "DRAWN BY: IEEE ADYPSOE STUDENT BODY",
          "SCALE: 1:∞ · REV: 2025-A",
          "TITLE: FIRST PRINCIPLES",
          "SHEET: 1 OF 9",
        ].map((row) => (
          <div key={row} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: "0.1em", color: "var(--text-ghost)", textTransform: "uppercase", lineHeight: 1.9 }}>
            {row}
          </div>
        ))}
      </div>

      {/* Scroll indicator — hidden on mobile */}
      <div className="hero-scroll-indicator" style={{
        position: "absolute",
        bottom: 48, left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        zIndex: 3,
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: "0.2em", color: "var(--text-ghost)", animation: "scroll-indicator 2s ease-in-out infinite" }}>SCROLL</span>
        <div style={{ width: 1, height: 32, background: "linear-gradient(to bottom, #006699, transparent)", animation: "scroll-indicator 2s ease-in-out infinite" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", border: "1.5px solid #006699", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#006699" }} />
        </div>
      </div>
    </section>
  );
}