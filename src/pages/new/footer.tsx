import { useTheme } from "./new";

export default function Footer() {
  const { isDark } = useTheme();

  const titleBlockCells = [
    { label: "ORGANIZATION", value: "IEEE ADYPSOE Student Branch" },
    { label: "SECTION", value: "IEEE Bombay Section · Region 10" },
    { label: "DOCUMENT", value: "Branch Website — First Principles" },
    { label: "REVISION", value: "A · 2025" },
    { label: "DRAWN BY", value: "IEEE ADYPSOE Student Body" },
    { label: "CHECKED BY", value: "Chapter Faculty Advisor" },
    { label: "APPROVED BY", value: "IEEE Bombay Section" },
    { label: "SHEET", value: "9 OF 9" },
  ];

  const footerTextColor = isDark ? "rgba(247,243,235,0.6)" : "rgba(247,243,235,0.6)";
  const footerDimColor = isDark ? "rgba(247,243,235,0.25)" : "rgba(247,243,235,0.25)";
  const footerBorder = "rgba(247,243,235,0.08)";

  return (
    <footer style={{
      background: "#1A1410", borderTop: "2px solid rgba(0,102,153,0.4)",
      padding: "64px 80px 32px", color: footerTextColor,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Top grid */}
        <div
          className="footer-top-grid"
          style={{
            display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: 0,
            marginBottom: 48,
          }}
        >
          {/* Col 1 — Brand */}
          <div className="footer-col-border" style={{ paddingRight: 32, borderRight: `1px solid ${footerBorder}` }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 0, padding: "6px 12px",
              border: "1px solid rgba(0,102,153,0.3)", background: "rgba(0,102,153,0.08)", marginBottom: 16,
            }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 17, color: "#006699", paddingRight: 10 }}>IEEE</span>
              <div style={{ width: 1, height: 24, background: "rgba(247,243,235,0.12)", marginRight: 10 }} />
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, fontWeight: 500, letterSpacing: "0.15em", color: "rgba(247,243,235,0.6)" }}>ADYPSOE</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 7, color: "rgba(247,243,235,0.35)" }}>Student Branch</div>
              </div>
            </div>
            <p style={{ fontFamily: "'Sora', sans-serif", fontSize: 12, color: "rgba(247,243,235,0.45)", lineHeight: 1.65, marginBottom: 16 }}>
              IEEE ADYPSOE Student Branch — cultivating the next generation of engineers, researchers, and innovators at Ajeenkya DY Patil School of Engineering.
            </p>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.12em", color: footerDimColor }}>
              IEEE REGION 10 · BOMBAY SECTION · EST. 2004
            </div>
          </div>

          {/* Col 2 — Nav */}
          <div className="footer-col-border" style={{ paddingLeft: 32, paddingRight: 32, borderRight: `1px solid ${footerBorder}` }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.2em", color: "#006699", textTransform: "uppercase", marginBottom: 16 }}>NAVIGATION</div>
            {["About", "Events", "Domains", "Achievements", "Team", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="footer-link">{l}</a>
            ))}
          </div>

          {/* Col 3 — Resources */}
          <div className="footer-col-border" style={{ paddingLeft: 32, paddingRight: 32, borderRight: `1px solid ${footerBorder}` }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.2em", color: "#006699", textTransform: "uppercase", marginBottom: 16 }}>IEEE RESOURCES</div>
            {["Join IEEE", "Member Benefits", "IEEE Xplore", "IEEE Spectrum"].map((l) => (
              <a key={l} href="#" className="footer-link">{l}</a>
            ))}
          </div>

          {/* Col 4 — Connect */}
          <div style={{ paddingLeft: 32 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.2em", color: "#006699", textTransform: "uppercase", marginBottom: 16 }}>CHANNELS</div>
            {[
              { ref: "REF-LN-01", name: "LinkedIn" },
              { ref: "REF-IG-02", name: "Instagram" },
              { ref: "REF-GH-03", name: "GitHub" },
              { ref: "REF-EM-04", name: "Email" },
            ].map((s) => (
              <a key={s.ref} href="#" className="footer-link" style={{ display: "flex", gap: 8 }}>
                <span style={{ color: "rgba(0,102,153,0.6)" }}>{s.ref}</span>
                <span>· {s.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Engineering title block */}
        <div
          className="footer-title-block"
          style={{
            border: `1px solid rgba(247,243,235,0.12)`, marginBottom: 24,
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          }}
        >
          {titleBlockCells.map((cell) => (
            <div key={cell.label} style={{
              padding: "10px 14px", border: `1px solid ${footerBorder}`,
            }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 7, letterSpacing: "0.14em", color: footerDimColor, textTransform: "uppercase", marginBottom: 3 }}>{cell.label}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: footerTextColor }}>{cell.value}</div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: `1px solid ${footerBorder}`, paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
        }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.12em", color: "rgba(247,243,235,0.3)", textTransform: "uppercase" }}>
            © 2025 IEEE ADYPSOE STUDENT BRANCH. ALL RIGHTS RESERVED.
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: "rgba(247,243,235,0.2)", maxWidth: 400, textAlign: "right" as const }}>
            IEEE AND THE IEEE LOGO ARE REGISTERED TRADEMARKS OF THE INSTITUTE OF ELECTRICAL AND ELECTRONICS ENGINEERS, INC. USED WITH PERMISSION.
          </span>
        </div>
      </div>
    </footer>
  );
}