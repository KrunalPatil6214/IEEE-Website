import { useState, useEffect } from "react";

type PreloaderProps = { onComplete: () => void };

// Hoisted outside component
const INIT_LINES = [
  "INITIALIZING...",
  "SYSTEM: IEEE-ADYPSOE-BRANCH",
  "CALIBRATING SUBSYSTEMS...",
  "OK · OK · OK · OK",
  "READY.",
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [state, setState] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [textLines, setTextLines] = useState<string[]>([]);

  useEffect(() => {
    const t0 = setTimeout(() => setState(1), 300);
    const t1 = setTimeout(() => setState(2), 900);
    const t2 = setTimeout(() => setState(3), 1600);

    // Reveal text lines — includes INITIALIZING per spec
    const t3 = setTimeout(() => setTextLines([INIT_LINES[0]]), 1900);
    const t4 = setTimeout(() => setTextLines([INIT_LINES[0], INIT_LINES[1]]), 2080);
    const t5 = setTimeout(() => setTextLines([INIT_LINES[0], INIT_LINES[1], INIT_LINES[2]]), 2260);
    const t6 = setTimeout(() => setTextLines([INIT_LINES[0], INIT_LINES[1], INIT_LINES[2], INIT_LINES[3]]), 2440);
    const t6b = setTimeout(() => setTextLines([...INIT_LINES]), 2620);

    const t7 = setTimeout(() => setState(4), 2800);

    // Progress
    let prog = 0;
    const progInterval = setInterval(() => {
      prog += Math.random() * 12 + 4;
      if (prog >= 100) {
        prog = 100;
        clearInterval(progInterval);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 700);
        }, 300);
      }
      setProgress(Math.min(prog, 100));
    }, 80);

    return () => {
      [t0, t1, t2, t3, t4, t5, t6, t6b, t7].forEach(clearTimeout);
      clearInterval(progInterval);
    };
  }, []);

  const lineAngles = [0, 45, 90, 135, 180, 225, 270, 315];
  const circleR = 100;

  // Circuit symbols at end of lines
  const circuitSymbols = [
    <path key="s0" d="M196 10 L196 16 L199 17.5 L193 20.5 L199 23.5 L193 26.5 L196 28 L196 34" stroke="#006699" strokeWidth="0.8" fill="none"/>,
    <g key="s1"><line x1="348" y1="52" x2="348" y2="58" stroke="#006699" strokeWidth="0.8"/><line x1="345" y1="58" x2="351" y2="58" stroke="#006699" strokeWidth="1.2"/><line x1="345" y1="61" x2="351" y2="61" stroke="#006699" strokeWidth="1.2"/><line x1="348" y1="61" x2="348" y2="67" stroke="#006699" strokeWidth="0.8"/></g>,
    <circle key="s2" cx="390" cy="200" r="4" stroke="#006699" strokeWidth="0.8" fill="none"/>,
    <path key="s3" d="M353 353 L355 350 L358 356 L362 344 L366 356 L370 350 L372 353" stroke="#006699" strokeWidth="0.8" fill="none"/>,
    <path key="s4" d="M193 388 Q196 383 200 388 Q204 393 207 388" stroke="#006699" strokeWidth="0.8" fill="none"/>,
    <path key="s5" d="M52 352 L55 349 L58 355 L62 343 L66 355 L69 349 L72 352" stroke="#006699" strokeWidth="0.8" fill="none"/>,
    <circle key="s6" cx="10" cy="200" r="4" stroke="#006699" strokeWidth="0.8" fill="none"/>,
    <path key="s7" d="M47 52 L47 62 L43 64 L51 66 L43 68 L51 70 L47 72 L47 82" stroke="#006699" strokeWidth="0.8" fill="none"/>,
  ];

  const progressCircumference = 2 * Math.PI * circleR;
  const progressOffset = progressCircumference * (1 - progress / 100);
  const progressColor = progress < 100 ? "#006699" : "#C8960C";

  // Line color per spec: INITIALIZING=#006699, SYSTEM=#006699, CALIBRATING=#7A6D5E, OK=#2D7A4A, READY=#1A1410
  const lineColors = ["#006699", "#006699", "#7A6D5E", "#2D7A4A", "#1A1410"];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#F7F4EE",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        transition: exiting ? "opacity 500ms ease, transform 300ms ease" : "none",
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? "none" : "all",
      }}
    >
      <div style={{ position: "relative", width: 400, height: 400, maxWidth: "90vw", maxHeight: "90vw" }}>
        <svg width="400" height="400" viewBox="0 0 400 400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {/* 8 radiating lines */}
          {state >= 1 && lineAngles.map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const ex = 200 + Math.cos(rad) * 195;
            const ey = 200 + Math.sin(rad) * 195;
            return (
              <line
                key={`line-${i}`}
                x1="200" y1="200" x2={ex} y2={ey}
                stroke="#006699" strokeWidth="0.5"
                strokeDasharray="200"
                strokeDashoffset="0"
                style={{
                  animation: `line-extend 800ms ${i * 60}ms var(--ease-vault) both`,
                }}
              />
            );
          })}

          {/* Circuit symbols */}
          {state >= 2 && circuitSymbols.map((sym, i) => (
            <g
              key={`sym-${i}`}
              style={{
                animation: `component-pop 120ms ${i * 80}ms var(--ease-vault) both`,
              }}
            >
              {sym}
            </g>
          ))}

          {/* Main circle (state 3) */}
          {state >= 3 && (
            <circle
              cx="200" cy="200" r={circleR}
              stroke="#006699" strokeWidth="1.5" fill="none"
              strokeDasharray={`${progressCircumference}`}
              style={{ animation: "circle-draw 800ms var(--ease-vault) both" }}
            />
          )}

          {/* Progress ring (state 4) */}
          {state >= 4 && (
            <circle
              cx="200" cy="200" r={circleR + 12}
              stroke={progressColor} strokeWidth="2" fill="none"
              strokeDasharray={`${progressCircumference}`}
              strokeDashoffset={progressOffset}
              strokeLinecap="round"
              style={{
                transition: `stroke-dashoffset 100ms ease, stroke 300ms ease`,
                transform: "rotate(-90deg)",
                transformOrigin: "200px 200px",
              }}
            />
          )}
        </svg>

        {/* Center dot */}
        {state >= 0 && (
          <div
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              width: 6, height: 6,
              borderRadius: "50%",
              background: "#006699",
              animation: "preloader-dot-pulse 1.5s ease-in-out infinite",
              zIndex: 10,
            }}
          />
        )}

        {/* Text inside circle */}
        {state >= 3 && (
          <div
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              width: 180,
              marginTop: 12,
            }}
          >
            {textLines.map((line, i) => (
              <div
                key={`tl-${i}`}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  lineHeight: 1.8,
                  color: lineColors[i] || "#7A6D5E",
                  fontWeight: i === INIT_LINES.length - 1 ? 700 : 400,
                  animation: `preloader-text-in 300ms ease both`,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status text below */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          letterSpacing: "0.2em",
          color: "#B0A394",
          marginTop: -20,
          textTransform: "uppercase",
        }}
      >
        {state === 0 ? "INITIALIZING SYSTEM..." : state <= 2 ? "EXPANDING SYSTEM MATRIX..." : `LOADING ${Math.round(progress)}%`}
      </div>

      {/* Bottom brand */}
      {state >= 4 && (
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18,
            color: "#3D3528",
            letterSpacing: "0.04em",
            animation: "preloader-text-in 400ms ease both",
          }}
        >
          ADYPSOE · IEEE STUDENT BRANCH
        </div>
      )}
    </div>
  );
}