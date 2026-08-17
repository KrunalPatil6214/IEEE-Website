import { useState } from "react";
import { useTheme } from "./new";

// Hoisted outside parent component per React best practices
function SignalBars({ active }: { active: boolean }) {
  return (
    <div style={{ display: "flex", gap: 1.5, alignItems: "flex-end", height: 14, marginLeft: 8 }}>
      {[6, 9, 12, 9, 6].map((h, i) => (
        <div key={i} style={{
          width: 2, height: h,
          background: active ? "#006699" : "rgba(247,243,235,0.15)",
          transition: `background 300ms ${i * 60}ms, height 300ms ${i * 60}ms`,
          borderRadius: 1,
        }} />
      ))}
    </div>
  );
}

export default function ContactSection() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [txId] = useState(() => `IEEE-${Math.floor(10000 + Math.random() * 90000)}`);

  const filled = (v: string) => v.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filled(form.name) && filled(form.email) && filled(form.message)) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      style={{ background: "var(--bg-surface)", padding: "100px 80px" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div className="section-pill reveal visible">📡 SIGNAL TRANSMISSION</div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "var(--text-ghost)" }}>08 /</span>
        </div>
        <div className="reveal visible" style={{ marginBottom: 56, textAlign: "left" }}>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "var(--text-primary)" }}>TRANSMIT</div>
          <div className="section-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 90, fontWeight: 600, lineHeight: 0.9, color: "#006699" }}>YOUR SIGNAL</div>
        </div>

        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          {/* Terminal */}
          <div className="reveal" style={{
            background: "#1A1410", border: "1px solid rgba(26,20,16,0.3)",
            position: "relative", overflow: "hidden",
          }}>
            {/* Scan line */}
            <div style={{
              position: "absolute", left: 0, right: 0, height: 2,
              background: "linear-gradient(to right, transparent, rgba(0,102,153,0.4), transparent)",
              animation: "terminal-scan 4s linear infinite", pointerEvents: "none", zIndex: 2,
            }} />

            {/* Header bar */}
            <div style={{
              background: "rgba(0,0,0,0.3)", padding: "16px 20px",
              borderBottom: "1px solid rgba(247,243,235,0.08)",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div style={{ display: "flex", gap: 8 }}>
                {["#C4501A", "#C8960C", "#2D7A4A"].map((c) => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                ))}
              </div>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
                letterSpacing: "0.16em", color: "rgba(247,243,235,0.3)",
              }}>IEEE-ADYPSOE / SIGNAL-TX / v2025.A</span>
            </div>

            {/* Content */}
            <div style={{ padding: 32 }}>
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  {[
                    { key: "name", label: "IDENTIFIER", placeholder: "Enter your designation..." },
                    { key: "email", label: "FREQUENCY", placeholder: "Enter your transmission frequency..." },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key} style={{ marginBottom: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#2D7A4A" }}>$</span>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", color: "#006699", textTransform: "uppercase" }}>{label}</span>
                        <SignalBars active={filled((form as any)[key])} />
                      </div>
                      <input
                        type={key === "email" ? "email" : "text"}
                        value={(form as any)[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        placeholder={placeholder}
                        style={{
                          background: "transparent", border: "none",
                          borderBottom: "1px solid rgba(247,243,235,0.12)",
                          padding: "10px 0", width: "100%",
                          fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                          color: "#F7F3EB", outline: "none", cursor: "none",
                        }}
                      />
                    </div>
                  ))}

                  {/* Textarea */}
                  <div style={{ marginBottom: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "#2D7A4A" }}>$</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", color: "#006699", textTransform: "uppercase" }}>PAYLOAD</span>
                      <SignalBars active={filled(form.message)} />
                    </div>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Encode your message..."
                      style={{
                        background: "transparent", border: "none",
                        borderBottom: "1px solid rgba(247,243,235,0.12)",
                        padding: "10px 0", width: "100%", minHeight: 88, resize: "none",
                        fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                        color: "#F7F3EB", lineHeight: 1.6, outline: "none", cursor: "none",
                      }}
                    />
                  </div>

                  {/* TX Ready indicator */}
                  <div style={{
                    display: "flex", alignItems: "center", gap: 8,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 9,
                    letterSpacing: "0.12em", color: "rgba(247,243,235,0.35)",
                    textTransform: "uppercase", marginBottom: 20, textAlign: "left",
                  }}>
                    <span>▸ SIGNAL WILL BE ROUTED TO: ieee.adypsoe@adypsoe.edu</span>
                    {filled(form.name) && filled(form.email) && filled(form.message) && (
                      <span style={{ color: "#2D7A4A", fontWeight: 700, animation: "active-dev-pulse 1.5s ease-in-out infinite" }}>· TX READY</span>
                    )}
                  </div>

                  {/* Submit — spec: TRANSMIT ON FREQUENCY: 2.412GHz → */}
                  <button type="submit" style={{
                    width: "100%", fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase",
                    background: "#006699", color: "#F7F3EB", padding: 16,
                    border: "none", cursor: "none", position: "relative", overflow: "hidden",
                    transition: "background 300ms",
                  }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#003DA5")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#006699")}
                  >
                    [ TRANSMIT ON FREQUENCY: 2.412GHz → ]
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: 40, color: "#2D7A4A", marginBottom: 16 }}>◉</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#2D7A4A", marginBottom: 12 }}>
                    SIGNAL RECEIVED · ACK CONFIRMED
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(247,243,235,0.4)", marginBottom: 8 }}>
                    RESPONSE IN &lt;24H
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "rgba(247,243,235,0.3)", marginBottom: 20 }}>
                    TX_ID: {txId}
                  </div>
                  <div style={{
                    height: 1, width: "100%",
                    background: "linear-gradient(to right, transparent, #2D7A4A, transparent)",
                  }} />
                </div>
              )}
            </div>
          </div>

          {/* Info cards — stacks on mobile via .contact-info-cards */}
          <div className="contact-info-cards" style={{ display: "flex", gap: 16, marginTop: 24 }}>
            {[
              { label: "LOCATION", value: "Pimpri-Chinchwad, MH 411035" },
              { label: "SECTION", value: "IEEE Bombay Section" },
              { label: "CHAPTER", value: "ADYPSOE Student Branch" },
            ].map((c) => (
              <div key={c.label} className="reveal" style={{
                flex: 1, background: isDark ? "var(--bg-deep)" : "#F7F3EB",
                border: "1px solid var(--border-std)",
                padding: "14px 18px",
              }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: "0.16em", color: "var(--text-ghost)", textTransform: "uppercase", marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-primary)" }}>{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
