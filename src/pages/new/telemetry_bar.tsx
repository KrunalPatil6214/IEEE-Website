export default function TelemetryBar() {
  const items = [
    "▸ IEEE · REGION 10 · ASIA-PACIFIC",
    "▸ LAT: 18°37′N · LNG: 73°50′E",
    "▸ FREQ: 2.412GHz",
    "▸ SIGNAL: NOMINAL",
    "▸ CHAPTER ID: ADYPSOE-SB-01",
    "▸ MEMBERS: 320+ ENROLLED",
    "▸ EVENTS: 48+ EXECUTED",
    "▸ STATUS: OPERATIONAL",
    "▸ SUBSYS: ALL NOMINAL",
  ];
  const doubled = [...items, ...items];

  return (
    <div
      className="telemetry-bar"
      style={{
        background: "#1A1410",
        borderTop: "1px solid rgba(0,102,153,0.2)",
        borderBottom: "1px solid rgba(0,102,153,0.2)",
        overflow: "hidden",
        position: "relative",
        height: 28,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 60,
          whiteSpace: "nowrap",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          letterSpacing: "0.12em",
          color: "rgba(0,102,153,0.5)",
          animation: "ticker-scroll 30s linear infinite",
        }}
      >
        {doubled.map((item, i) => (
          <span key={`t-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
